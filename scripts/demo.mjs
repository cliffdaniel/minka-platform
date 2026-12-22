#!/usr/bin/env node
/**
 * Athlete demo with a single command, from the root of runkay-platform:
 *
 *   npm run demo                 starts everything on the `runkay_demo` database (creates it if missing)
 *   npm run demo -- --reset      recreates the demo database and files and seeds again
 *   npm run demo -- --prod       compiled web (`next build` + `next start`) instead of `next dev`
 *
 * Steps: PostgreSQL with Docker Compose → builds @runkay/rules and the backend → migrations → demo
 * seed → backend (4000) and web (3000) listening on 0.0.0.0 → prints the accounts and the address
 * to open it from a phone on the same Wi-Fi network. Ctrl+C stops backend and web (PostgreSQL
 * keeps running; its volume is never deleted).
 *
 * Secrets: only through environment variables. If they are neither in the environment nor in `.env.runkay-demo`, they are
 * generated once and saved in `.demo/secrets.json` (outside Git) so the password of
 * the demo accounts is the same on every rehearsal. Why `next dev` by default: the compiled web
 * marks the session cookie as `Secure`, and a phone that enters through http://<IP> does not keep it.
 *
 * Optional variables: RUNKAY_DEMO_HOST (IP to announce), RUNKAY_DEMO_API_PORT, RUNKAY_DEMO_WEB_PORT,
 * RUNKAY_DEMO_DB, RUNKAY_SEED_PASSWORD, RUNKAY_ADMIN_PASSWORD, RUNKAY_PROXY_KEY, POSTGRES_USER,
 * POSTGRES_PASSWORD, POSTGRES_PORT.
 */
import { spawn, spawnSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { existsSync, mkdirSync, openSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createConnection } from 'node:net';
import { networkInterfaces } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const stateDir = join(root, '.demo');
const args = new Set(process.argv.slice(2));
const reset = args.has('--reset');
const prod = args.has('--prod');

const say = (line = '') => process.stdout.write(`${line}\n`);
const fail = (message) => {
    process.stderr.write(`\n✖ ${message}\n`);
    stop(1);
};

// ── Configuration ─────────────────────────────────────────────────────────────────────────────

/** An environment variable, or `undefined` if it is empty. */
const envOf = (key) => process.env[key] || undefined;

/** KEY=VALUE per line of an `.env*` file (empty if it does not exist). None is printed. */
const readEnvFile = (path) => {
    if (!path || !existsSync(path)) return {};
    return Object.fromEntries(
        readFileSync(path, 'utf8')
            .split('\n')
            .map((line) => line.trim())
            .filter((line) => line && !line.startsWith('#') && line.includes('='))
            .map((line) => {
                const index = line.indexOf('=');
                return [
                    line.slice(0, index).trim(),
                    line
                        .slice(index + 1)
                        .trim()
                        .replace(/^["']|["']$/g, ''),
                ];
            }),
    );
};

/** Variables of `.env.runkay-demo`. */
const fileEnv = () => readEnvFile(join(root, '.env.runkay-demo'));

/** Demo secrets: environment → .env.runkay-demo → .demo/secrets.json (generated once). */
const secrets = () => {
    mkdirSync(stateDir, { recursive: true });
    const path = join(stateDir, 'secrets.json');
    const saved = existsSync(path) ? JSON.parse(readFileSync(path, 'utf8')) : {};
    const file = fileEnv();
    // Only what was generated here is saved; what comes from the environment or the file is not copied.
    const generated = { ...saved };
    const pick = (key, generate) => {
        const given = envOf(key) || file[key] || saved[key];
        if (given) return given;
        generated[key] = generate();
        return generated[key];
    };
    const words = () => `Demo-${randomBytes(3).toString('hex')}-${randomBytes(3).toString('hex')}`;
    const values = {
        RUNKAY_SEED_PASSWORD: pick('RUNKAY_SEED_PASSWORD', words),
        RUNKAY_ADMIN_PASSWORD: pick('RUNKAY_ADMIN_PASSWORD', words),
        RUNKAY_PROXY_KEY: pick('RUNKAY_PROXY_KEY', () => randomBytes(32).toString('hex')),
    };
    writeFileSync(path, `${JSON.stringify(generated, null, 2)}\n`, { mode: 0o600 });
    return values;
};

/** The computer's IP on the local network (Wi-Fi or cable), without Docker or VPN interfaces. */
const lanAddress = () => {
    if (envOf('RUNKAY_DEMO_HOST')) return envOf('RUNKAY_DEMO_HOST');
    const skip = /^(docker|br-|veth|virbr|lo|tun|tap|wg|utun|vmnet|vboxnet|zt)/i;
    const candidates = Object.entries(networkInterfaces())
        .filter(([name]) => !skip.test(name))
        .flatMap(([, addresses]) => addresses ?? [])
        .filter((address) => address.family === 'IPv4' && !address.internal)
        .map((address) => address.address);
    const privateRange = (ip) => /^(192\.168\.|10\.|172\.(1[6-9]|2\d|3[01])\.)/.test(ip);
    return candidates.find(privateRange) ?? candidates[0] ?? '127.0.0.1';
};

const portBusy = (port) =>
    new Promise((resolve) => {
        const socket = createConnection({ port, host: '127.0.0.1' });
        socket.once('connect', () => {
            socket.destroy();
            resolve(true);
        });
        socket.once('error', () => resolve(false));
    });

const run = (command, commandArgs, options = {}) => {
    const result = spawnSync(command, commandArgs, { cwd: root, stdio: 'inherit', ...options });
    if (result.status !== 0) fail(`Failed: ${command} ${commandArgs.join(' ')}`);
    return result;
};

const capture = (command, commandArgs, options = {}) =>
    spawnSync(command, commandArgs, { cwd: root, encoding: 'utf8', ...options });

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const waitFor = async (label, check, seconds) => {
    const deadline = Date.now() + seconds * 1000;
    while (Date.now() < deadline) {
        if (await check()) return;
        await sleep(1000);
    }
    fail(`${label} did not respond within ${seconds} s. Check the logs in .demo/.`);
};

const httpOk = (url) => async () => {
    try {
        const response = await fetch(url, { redirect: 'manual' });
        return response.status < 500;
    } catch {
        return false;
    }
};

// ── Steps ─────────────────────────────────────────────────────────────────────────────────────

// Like Docker Compose: environment → the root `.env` → default value. A database created before the
// internal rename keeps its password (the one in its `.env`), even though the default value changed.
const composeEnv = readEnvFile(join(root, '.env'));
const pg = {
    user: process.env.POSTGRES_USER || composeEnv.POSTGRES_USER || 'runkay',
    password: process.env.POSTGRES_PASSWORD || composeEnv.POSTGRES_PASSWORD || 'runkay_secret',
    port: process.env.POSTGRES_PORT || composeEnv.POSTGRES_PORT || '5432',
};
const database = envOf('RUNKAY_DEMO_DB') || 'runkay_demo';
if (!/^runkay_demo[a-z0-9_]*$/.test(database)) {
    // There are no processes to stop yet: exit right away.
    console.error(
        '\n✖ RUNKAY_DEMO_DB must start with «runkay_demo»: the demo never touches another database.',
    );
    process.exit(1);
}
const psql = (sql) =>
    capture('docker', [
        'compose',
        'exec',
        '-T',
        'postgres',
        'psql',
        '-U',
        pg.user,
        '-d',
        'postgres',
        '-tAc',
        sql,
    ]);

const startPostgres = async () => {
    say('▸ PostgreSQL (docker compose up -d postgres)');
    run('docker', ['compose', 'up', '-d', 'postgres']);
    await waitFor(
        'PostgreSQL',
        async () =>
            capture('docker', ['compose', 'exec', '-T', 'postgres', 'pg_isready', '-U', pg.user])
                .status === 0,
        60,
    );
    if (reset) {
        say(`▸ --reset: recreating database ${database} and the demo files`);
        const dropped = psql(`DROP DATABASE IF EXISTS ${database} WITH (FORCE)`);
        if (dropped.status !== 0) fail(`Could not drop ${database}: ${dropped.stderr}`);
        rmSync(join(stateDir, 'storage'), { recursive: true, force: true });
    }
    const exists = psql(`SELECT 1 FROM pg_database WHERE datname = '${database}'`);
    if (exists.stdout.trim() !== '1') {
        const created = psql(`CREATE DATABASE ${database}`);
        if (created.status !== 0) fail(`Could not create ${database}: ${created.stderr}`);
        say(`  database ${database} created`);
    }
};

const children = [];
const launch = (label, command, commandArgs, options) => {
    const log = join(stateDir, `${label}.log`);
    const out = openSync(log, 'a');
    const child = spawn(command, commandArgs, {
        ...options,
        stdio: ['ignore', out, out],
        detached: process.platform !== 'win32',
    });
    child.on('exit', (code) => {
        if (!stopping) {
            process.stderr.write(`\n✖ ${label} stopped (code ${code}). Check ${log}\n`);
            stop(1);
        }
    });
    children.push(child);
    return log;
};

let stopping = false;
const stop = (code = 0) => {
    stopping = true;
    children.forEach((child) => {
        try {
            if (process.platform === 'win32') child.kill();
            else process.kill(-child.pid, 'SIGTERM');
        } catch {
            // It already finished.
        }
    });
    process.exit(code);
};

const main = async () => {
    const apiPort = Number(envOf('RUNKAY_DEMO_API_PORT') || 4000);
    const webPort = Number(envOf('RUNKAY_DEMO_WEB_PORT') || 3000);
    const busy = (await Promise.all([apiPort, webPort].map(portBusy)))
        .map((isBusy, index) => (isBusy ? [apiPort, webPort][index] : null))
        .filter(Boolean);
    if (busy.length) {
        fail(
            `Port ${busy.join(' and ')} is already in use. Close whatever is using it (or set RUNKAY_DEMO_API_PORT / RUNKAY_DEMO_WEB_PORT).`,
        );
    }

    const host = lanAddress();
    const { RUNKAY_SEED_PASSWORD, RUNKAY_ADMIN_PASSWORD, RUNKAY_PROXY_KEY } = secrets();
    const storage = join(stateDir, 'storage');
    mkdirSync(storage, { recursive: true });
    const databaseUrl = `postgresql://${pg.user}:${pg.password}@localhost:${pg.port}/${database}`;
    const publicApi = `http://${host}:${apiPort}`;
    const site = `http://${host}:${webPort}`;

    await startPostgres();

    say('▸ Building @runkay/rules and the backend (turbo, with cache)');
    run('npx', ['turbo', 'run', 'build', '--filter=runkay-backend', '--output-logs=errors-only']);

    const backendDir = join(root, 'runkay-backend');
    const backendEnv = {
        ...process.env,
        NODE_ENV: 'development',
        HOST: '0.0.0.0',
        PORT: String(apiPort),
        DATABASE_URL: databaseUrl,
        DB_SYNC: 'false',
        DB_MIGRATIONS_RUN: 'true',
        RUNKAY_SEED_PASSWORD,
        RUNKAY_ADMIN_PASSWORD,
        RUNKAY_PROXY_KEY,
        RUNKAY_STORAGE_PROVIDER: 'disk',
        RUNKAY_STORAGE_DIR: storage,
        RUNKAY_SITE_URL: site,
        RUNKAY_MAIL_PROVIDER: 'log',
        RUNKAY_PAYMENT_PROVIDER: 'simulated',
        RUNKAY_BIB_READER: 'filename',
        RUNKAY_FACE_SEARCH: 'filename',
        // Event reminders go out when a payment is confirmed live, without waiting 10 minutes.
        RUNKAY_REMINDER_WORKER_INTERVAL_MS: envOf('RUNKAY_REMINDER_WORKER_INTERVAL_MS') ?? '10000',
    };
    say('▸ Migrations');
    run('node', ['dist/scripts/migrate.js'], { cwd: backendDir, env: backendEnv });
    say('▸ Demo seed (catalog + athlete demo)');
    const seeded = capture('node', ['dist/scripts/seed-demo.js'], {
        cwd: backendDir,
        env: backendEnv,
    });
    writeFileSync(join(stateDir, 'seed.log'), `${seeded.stdout}\n${seeded.stderr}`);
    if (seeded.status !== 0) fail(`The seed failed. Check .demo/seed.log\n${seeded.stderr}`);
    seeded.stdout
        .split('\n')
        .filter((line) => line.startsWith('Datos demo') || line.startsWith('Demo del deportista'))
        .forEach((line) => say(`  ${line}`));

    say(`▸ Backend on 0.0.0.0:${apiPort}`);
    const backendLog = launch('backend', 'node', ['dist/main.js'], {
        cwd: backendDir,
        env: backendEnv,
    });
    await waitFor('The backend', httpOk(`http://127.0.0.1:${apiPort}/api/health`), 90);

    const webDir = join(root, 'runkay-web');
    const webEnv = {
        ...process.env,
        NEXT_PUBLIC_API_URL: publicApi,
        API_URL: `http://127.0.0.1:${apiPort}`,
        RUNKAY_PROXY_KEY,
        // With the compiled web, localhost is a «local rehearsal»: it only warns about the production variables.
        RUNKAY_SITE_URL: prod ? `http://localhost:${webPort}` : site,
        NEXT_TELEMETRY_DISABLED: '1',
        // `next dev` blocks its resources (and the page does not respond to taps) if opened from an
        // address other than localhost: the network IP and 127.0.0.1 are allowed.
        RUNKAY_DEV_ORIGINS: [host, '127.0.0.1', 'localhost'].join(','),
    };
    if (prod) {
        say('▸ Building the web with the API address of this network (next build)');
        run('npm', ['run', 'build', '-w', 'runkay-web'], {
            env: { ...webEnv, NODE_ENV: 'production' },
        });
    }
    say(`▸ Web on 0.0.0.0:${webPort} (${prod ? 'next start' : 'next dev'})`);
    const nextArgs = prod
        ? ['next', 'start', '-H', '0.0.0.0', '-p', String(webPort)]
        : ['next', 'dev', '-H', '0.0.0.0', '-p', String(webPort)];
    const webLog = launch('web', 'npx', nextArgs, { cwd: webDir, env: webEnv });
    await waitFor('The web', httpOk(`http://127.0.0.1:${webPort}/`), 180);
    if (!prod) {
        say('  warming up the pages of the script (the first visit compiles each one)…');
        const pages = [
            '/',
            '/eventos',
            '/login',
            '/dashboard',
            '/dashboard/perfil',
            '/dashboard/eventos',
        ];
        await Promise.all(pages.map((page) => httpOk(`http://127.0.0.1:${webPort}${page}`)()));
    }

    const accounts = [
        ['Athlete (complete profile, public passport)', 'lucia.quispe@runkay.test'],
        ['Guardian of Mateo (9) and Valeria (15)', 'carlos.mendoza@runkay.test'],
        ['Athlete with a half-complete profile', 'rosa.huaman@runkay.test'],
        ['Demo organizer (Corre Perú Eventos, Yape)', 'organizador.demo@runkay.test'],
    ];
    say('\n────────────────────────────────────────────────────────────────────');
    say(' Athlete demo ready');
    say('────────────────────────────────────────────────────────────────────');
    say(` On this computer:    http://localhost:${webPort}`);
    say(` On the phone:        ${site}   (same Wi-Fi network)`);
    if (host === '127.0.0.1')
        say(' ⚠ Could not find the local network IP: the phone will not be able to connect.');
    say('\n Demo accounts (same password for all):');
    say(`   ${RUNKAY_SEED_PASSWORD}`);
    accounts.forEach(([label, email]) => say(`   ${email.padEnd(30)} ${label}`));
    say(
        `\n Super administrator: ${envOf('RUNKAY_ADMIN_EMAIL') || 'admin@runkay.test'}   password: ${RUNKAY_ADMIN_PASSWORD}`,
    );
    say(`\n E-mails (invitations, payment notices): written to ${backendLog}`);
    say(` Logs: ${backendLog} and ${webLog}`);
    say(' Start over from scratch: npm run demo -- --reset');
    say(' Ctrl+C stops backend and web.');
    say('────────────────────────────────────────────────────────────────────\n');
};

process.on('SIGINT', () => stop(0));
process.on('SIGTERM', () => stop(0));
main().catch((error) => {
    process.stderr.write(`${error?.stack ?? error}\n`);
    stop(1);
});
