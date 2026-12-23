#!/usr/bin/env node
/**
 * Athlete demo with a single command, from the root of runkay-platform:
 *
 *   npm run demo                 starts everything on the `runkay_demo` database (creates it if missing)
 *   npm run demo -- --reset      recreates the demo database and files and seeds again
 *   npm run demo -- --prod       compiled web (`next build` + `next start`) instead of `next dev`
 *   npm run demo -- --photographer  also creates the photographer demo (docs/demos/photographer-demo.md)
 *
 * Steps: the demo's own PostgreSQL (docker-compose.demo.yml) → builds @runkay/rules and the backend → migrations → demo
 * seed → backend (4100) and web (3100) listening on 0.0.0.0 → prints the accounts and the address
 * to open it from a phone on the same Wi-Fi network. Ctrl+C stops backend and web (PostgreSQL
 * keeps running; its volume is never deleted).
 *
 * Secrets: only through environment variables. If they are neither in the environment nor in `.env.runkay-demo`, they are
 * generated once and saved in `.demo/secrets.json` (outside Git) so the password of
 * the demo accounts is the same on every rehearsal. Why `next dev` by default: the compiled web
 * marks the session cookie as `Secure`, and a phone that enters through http://<IP> does not keep it.
 *
 * Optional variables: RUNKAY_DEMO_HOST (IP to announce), RUNKAY_DEMO_API_PORT, RUNKAY_DEMO_WEB_PORT,
 * RUNKAY_DEMO_DB_PORT, RUNKAY_DEMO_DB, RUNKAY_SEED_PASSWORD, RUNKAY_ADMIN_PASSWORD, RUNKAY_PROXY_KEY.
 *
 * The demo never touches the development database: it has its own Compose project, container, volume
 * and ports.
 */
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import {
    compose,
    database,
    envOf,
    lanAddress,
    pg,
    photographer,
    ports,
    prod,
    reset,
    root,
    secrets,
    stateDir,
} from './demo/config.mjs';
import {
    capture,
    fail,
    httpOk,
    launch,
    portBusy,
    run,
    say,
    stop,
    waitFor,
} from './demo/processes.mjs';

// ── Steps ─────────────────────────────────────────────────────────────────────────────────────

const psql = (sql) =>
    capture(
        'docker',
        compose('exec', '-T', 'postgres', 'psql', '-U', pg.user, '-d', 'postgres', '-tAc', sql),
    );

const startPostgres = async () => {
    say(`▸ PostgreSQL of the demo (its own container and volume, port ${pg.port})`);
    run('docker', compose('up', '-d', 'postgres'));

    await waitFor(
        'PostgreSQL',
        async () =>
            capture('docker', compose('exec', '-T', 'postgres', 'pg_isready', '-U', pg.user))
                .status === 0,
        60,
    );

    if (reset) {
        say(`▸ --reset: recreating database ${database} and the demo files`);
        const dropped = psql(`DROP DATABASE IF EXISTS ${database} WITH (FORCE)`);

        if (dropped.status !== 0) {
            fail(`Could not drop ${database}: ${dropped.stderr}`);
        }

        rmSync(join(stateDir, 'storage'), { recursive: true, force: true });
    }

    const exists = psql(`SELECT 1 FROM pg_database WHERE datname = '${database}'`);

    if (exists.stdout.trim() !== '1') {
        const created = psql(`CREATE DATABASE ${database}`);

        if (created.status !== 0) {
            fail(`Could not create ${database}: ${created.stderr}`);
        }

        say(`  database ${database} created`);
    }
};

/** Fails if the API or web port is already taken. */
const checkPorts = async (apiPort, webPort) => {
    const busy = (await Promise.all([apiPort, webPort].map(portBusy)))
        .map((isBusy, index) => (isBusy ? [apiPort, webPort][index] : null))
        .filter(Boolean);

    if (busy.length) {
        fail(
            `Port ${busy.join(' and ')} is already in use. Close whatever is using it (or set RUNKAY_DEMO_API_PORT / RUNKAY_DEMO_WEB_PORT).`,
        );
    }
};

/** The backend's environment for the demo: local disk, logged mail and simulated payments. */
const backendEnvironment = ({ apiPort, site, storage, keys }) => ({
    ...process.env,
    NODE_ENV: 'development',
    HOST: '0.0.0.0',
    PORT: String(apiPort),
    DATABASE_URL: `postgresql://${pg.user}:${pg.password}@localhost:${pg.port}/${database}`,
    DB_SYNC: 'false',
    DB_MIGRATIONS_RUN: 'true',
    ...keys,
    RUNKAY_STORAGE_PROVIDER: 'disk',
    RUNKAY_STORAGE_DIR: storage,
    RUNKAY_SITE_URL: site,
    RUNKAY_MAIL_PROVIDER: 'log',
    RUNKAY_PAYMENT_PROVIDER: 'simulated',
    RUNKAY_BIB_READER: 'filename',
    RUNKAY_FACE_SEARCH: 'filename',
    // Event reminders go out when a payment is confirmed live, without waiting 10 minutes.
    RUNKAY_REMINDER_WORKER_INTERVAL_MS: envOf('RUNKAY_REMINDER_WORKER_INTERVAL_MS') ?? '10000',
});

/** Runs the migrations and the demo seed, and prints what the seed created. */
const seedBackend = (backendDir, backendEnv) => {
    say('▸ Migrations');
    run('node', ['dist/scripts/migrate.js'], { cwd: backendDir, env: backendEnv });
    say('▸ Demo seed (catalog + athlete demo)');

    const seeded = capture('node', ['dist/scripts/seed-demo.js'], {
        cwd: backendDir,
        env: backendEnv,
    });

    writeFileSync(join(stateDir, 'seed.log'), `${seeded.stdout}\n${seeded.stderr}`);

    if (seeded.status !== 0) {
        fail(`The seed failed. Check .demo/seed.log\n${seeded.stderr}`);
    }

    for (const line of seeded.stdout
        .split('\n')
        .filter(
            (line) => line.startsWith('Datos demo') || line.startsWith('Demo del deportista'),
        )) {
        say(`  ${line}`);
    }
};

/** Creates the photographer demo and prints its accounts; what it did stays in its own log. */
const seedPhotographer = (backendDir, backendEnv) => {
    say('▸ Photographer demo (finished events, albums, athletes and photos)');

    const seeded = capture('node', ['dist/scripts/demo-photographer.js', '--apply'], {
        cwd: backendDir,
        env: backendEnv,
    });

    writeFileSync(join(stateDir, 'photographer.log'), `${seeded.stdout}\n${seeded.stderr}`);

    if (seeded.status !== 0) {
        fail(`The photographer demo failed. Check .demo/photographer.log\n${seeded.stderr}`);
    }

    for (const line of seeded.stdout
        .split('\n')
        .filter((line) => line.includes('@') || line.includes('link: '))) {
        say(`  ${line.trim()}`);
    }
};

/** Builds, migrates, seeds and starts the backend; returns its log path. */
const startBackend = async ({ apiPort, site, storage, keys }) => {
    say('▸ Building @runkay/rules and the backend (turbo, with cache)');
    run('npx', ['turbo', 'run', 'build', '--filter=runkay-backend', '--output-logs=errors-only']);

    const backendDir = join(root, 'runkay-backend');
    const backendEnv = backendEnvironment({ apiPort, site, storage, keys });

    seedBackend(backendDir, backendEnv);

    if (photographer) {
        seedPhotographer(backendDir, backendEnv);
    }

    say(`▸ Backend on 0.0.0.0:${apiPort}`);

    const backendLog = launch('backend', ['node', 'dist/main.js'], {
        cwd: backendDir,
        env: backendEnv,
    });

    await waitFor('The backend', httpOk(`http://127.0.0.1:${apiPort}/api/health`), 90);

    return backendLog;
};

/** The pages the script visits: in `next dev`, the first visit compiles each one. */
const SCRIPT_PAGES = [
    '/',
    '/eventos',
    '/login',
    '/dashboard',
    '/dashboard/perfil',
    '/dashboard/eventos',
];

/** Starts the web (and builds it with `--prod`); returns its log path. */
const startWeb = async ({ apiPort, webPort, host, site, proxyKey }) => {
    const webEnv = {
        ...process.env,
        NEXT_PUBLIC_API_URL: `http://${host}:${apiPort}`,
        API_URL: `http://127.0.0.1:${apiPort}`,
        RUNKAY_PROXY_KEY: proxyKey,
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

    const webLog = launch(
        'web',
        ['npx', 'next', prod ? 'start' : 'dev', '-H', '0.0.0.0', '-p', String(webPort)],
        {
            cwd: join(root, 'runkay-web'),
            env: webEnv,
        },
    );

    await waitFor('The web', httpOk(`http://127.0.0.1:${webPort}/`), 180);

    if (!prod) {
        say('  warming up the pages of the script (the first visit compiles each one)…');

        await Promise.all(
            SCRIPT_PAGES.map((page) => httpOk(`http://127.0.0.1:${webPort}${page}`)()),
        );
    }

    return webLog;
};

const ACCOUNTS = [
    ['Athlete (complete profile, public passport)', 'lucia.quispe@runkay.test'],
    ['Guardian of Mateo (9) and Valeria (15)', 'carlos.mendoza@runkay.test'],
    ['Athlete with a half-complete profile', 'rosa.huaman@runkay.test'],
    ['Demo organizer (Corre Perú Eventos, Yape)', 'organizador.demo@runkay.test'],
];

/** Prints the addresses, the demo accounts and where the logs are. */
const printSummary = ({ webPort, host, site, passwords, logs }) => {
    say('\n────────────────────────────────────────────────────────────────────');
    say(' Athlete demo ready');
    say('────────────────────────────────────────────────────────────────────');
    say(` On this computer:    http://localhost:${webPort}`);
    say(` On the phone:        ${site}   (same Wi-Fi network)`);

    if (host === '127.0.0.1') {
        say(' ⚠ Could not find the local network IP: the phone will not be able to connect.');
    }

    say('\n Demo accounts (same password for all):');
    say(`   ${passwords.seed}`);

    for (const [label, email] of ACCOUNTS) {
        say(`   ${email.padEnd(30)} ${label}`);
    }

    say(
        `\n Super administrator: ${envOf('RUNKAY_ADMIN_EMAIL') || 'admin@runkay.test'}   password: ${passwords.admin}`,
    );

    say(`\n E-mails (invitations, payment notices): written to ${logs.backend}`);
    say(` Logs: ${logs.backend} and ${logs.web}`);
    say(' Start over from scratch: npm run demo -- --reset');
    say(' Ctrl+C stops backend and web.');
    say('────────────────────────────────────────────────────────────────────\n');
};

const main = async () => {
    const { api: apiPort, web: webPort } = ports;

    await checkPorts(apiPort, webPort);

    const host = lanAddress();
    const { RUNKAY_SEED_PASSWORD, RUNKAY_ADMIN_PASSWORD, RUNKAY_PROXY_KEY } = secrets();
    const storage = join(stateDir, 'storage');
    const site = `http://${host}:${webPort}`;

    mkdirSync(storage, { recursive: true });
    await startPostgres();

    const keys = { RUNKAY_SEED_PASSWORD, RUNKAY_ADMIN_PASSWORD, RUNKAY_PROXY_KEY };
    const backend = await startBackend({ apiPort, site, storage, keys });
    const web = await startWeb({ apiPort, webPort, host, site, proxyKey: RUNKAY_PROXY_KEY });

    printSummary({
        webPort,
        host,
        site,
        passwords: { seed: RUNKAY_SEED_PASSWORD, admin: RUNKAY_ADMIN_PASSWORD },
        logs: { backend, web },
    });
};

process.on('SIGINT', () => stop(0));
process.on('SIGTERM', () => stop(0));

main().catch((error) => {
    process.stderr.write(`${error?.stack ?? error}\n`);
    stop(1);
});
