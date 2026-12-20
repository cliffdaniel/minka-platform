#!/usr/bin/env node
/**
 * Demo del deportista con un solo comando, desde la raíz de runkay-platform:
 *
 *   npm run demo                 levanta todo sobre la base `runkay_demo` (la crea si falta)
 *   npm run demo -- --reset      recrea la base y los archivos de la demo y vuelve a sembrar
 *   npm run demo -- --prod       web compilada (`next build` + `next start`) en vez de `next dev`
 *
 * Pasos: PostgreSQL con Docker Compose → compila @runkay/rules y el backend → migraciones → seed de
 * demo → backend (4000) y web (3000) escuchando en 0.0.0.0 → imprime las cuentas y la dirección
 * para abrirla desde un celular en la misma red Wi-Fi. Ctrl+C detiene backend y web (PostgreSQL
 * sigue corriendo; nunca se borra su volumen).
 *
 * Secretos: solo por variables de entorno. Si no están en el entorno ni en `.env.runkay-demo`, se
 * generan una vez y se guardan en `.demo/secrets.json` (fuera de Git) para que la contraseña de
 * las cuentas demo sea la misma en cada ensayo. Por qué `next dev` por defecto: la web compilada
 * marca la cookie de sesión como `Secure`, y un celular que entra por http://<IP> no la guarda.
 *
 * Variables opcionales: RUNKAY_DEMO_HOST (IP a anunciar), RUNKAY_DEMO_API_PORT, RUNKAY_DEMO_WEB_PORT,
 * RUNKAY_DEMO_DB, RUNKAY_SEED_PASSWORD, RUNKAY_ADMIN_PASSWORD, RUNKAY_PROXY_KEY, POSTGRES_USER,
 * POSTGRES_PASSWORD, POSTGRES_PORT. Por una versión acepta también los nombres de antes del cambio de
 * nombre interno (MINKA_*, `.env.minka-demo`), como `readEnv` de @runkay/rules.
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

// ── Configuración ─────────────────────────────────────────────────────────────────────────────

/** El nombre de antes del cambio de nombre interno (RUNKAY_X → MINKA_X), que se acepta por una versión. */
const legacyKey = (key) => key.replace(/^RUNKAY_/, 'MINKA_');
/** Una variable del entorno con el nombre nuevo o, si falta, con el anterior. */
const envOf = (key) => process.env[key] || process.env[legacyKey(key)] || undefined;

/** KEY=VALUE por línea de un archivo `.env*` (vacío si no existe). No se imprime ninguna. */
const readEnvFile = (path) => {
    if (!path || !existsSync(path)) return {};
    return Object.fromEntries(
        readFileSync(path, 'utf8')
            .split('\n')
            .map((line) => line.trim())
            .filter((line) => line && !line.startsWith('#') && line.includes('='))
            .map((line) => {
                const index = line.indexOf('=');
                return [line.slice(0, index).trim(), line.slice(index + 1).trim().replace(/^["']|["']$/g, '')];
            }),
    );
};

/** Variables de `.env.runkay-demo` (o del `.env.minka-demo` de antes). */
const fileEnv = () =>
    readEnvFile([join(root, '.env.runkay-demo'), join(root, '.env.minka-demo')].find((file) => existsSync(file)));

/** Secretos de la demo: entorno → .env.runkay-demo → .demo/secrets.json (se generan una vez). */
const secrets = () => {
    mkdirSync(stateDir, { recursive: true });
    const path = join(stateDir, 'secrets.json');
    const saved = existsSync(path) ? JSON.parse(readFileSync(path, 'utf8')) : {};
    const file = fileEnv();
    // Solo se guarda lo que se generó aquí; lo que viene del entorno o del archivo no se copia.
    const generated = { ...saved };
    const pick = (key, generate) => {
        const given = envOf(key) || file[key] || file[legacyKey(key)] || saved[key];
        if (given) return given;
        // Lo generado antes del cambio de nombre interno se guarda con el nombre nuevo.
        if (saved[legacyKey(key)]) {
            generated[key] = saved[legacyKey(key)];
            delete generated[legacyKey(key)];
            return generated[key];
        }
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

/** La IP del computador en la red local (Wi-Fi o cable), sin interfaces de Docker ni VPN. */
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
    if (result.status !== 0) fail(`Falló: ${command} ${commandArgs.join(' ')}`);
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
    fail(`${label} no respondió en ${seconds} s. Revisa los logs en .demo/.`);
};

const httpOk = (url) => async () => {
    try {
        const response = await fetch(url, { redirect: 'manual' });
        return response.status < 500;
    } catch {
        return false;
    }
};

// ── Pasos ─────────────────────────────────────────────────────────────────────────────────────

// Como Docker Compose: entorno → `.env` de la raíz → valor por defecto. Una base creada antes del
// cambio de nombre interno conserva su contraseña (la de su `.env`), aunque el valor por defecto cambió.
const composeEnv = readEnvFile(join(root, '.env'));
const pg = {
    user: process.env.POSTGRES_USER || composeEnv.POSTGRES_USER || 'runkay',
    password: process.env.POSTGRES_PASSWORD || composeEnv.POSTGRES_PASSWORD || 'runkay_secret',
    port: process.env.POSTGRES_PORT || composeEnv.POSTGRES_PORT || '5432',
};
const database = envOf('RUNKAY_DEMO_DB') || 'runkay_demo';
if (!/^runkay_demo[a-z0-9_]*$/.test(database)) {
    // Todavía no hay procesos que detener: se sale directo.
    console.error('\n✖ RUNKAY_DEMO_DB debe empezar con «runkay_demo»: la demo nunca toca otra base.');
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
            capture('docker', ['compose', 'exec', '-T', 'postgres', 'pg_isready', '-U', pg.user]).status === 0,
        60,
    );
    if (reset) {
        say(`▸ --reset: recreo la base ${database} y los archivos de la demo`);
        const dropped = psql(`DROP DATABASE IF EXISTS ${database} WITH (FORCE)`);
        if (dropped.status !== 0) fail(`No se pudo borrar ${database}: ${dropped.stderr}`);
        rmSync(join(stateDir, 'storage'), { recursive: true, force: true });
    }
    const exists = psql(`SELECT 1 FROM pg_database WHERE datname = '${database}'`);
    if (exists.stdout.trim() !== '1') {
        const created = psql(`CREATE DATABASE ${database}`);
        if (created.status !== 0) fail(`No se pudo crear ${database}: ${created.stderr}`);
        say(`  base ${database} creada`);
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
            process.stderr.write(`\n✖ ${label} se detuvo (código ${code}). Revisa ${log}\n`);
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
            // Ya terminó.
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
            `El puerto ${busy.join(' y ')} ya está en uso. Cierra lo que lo usa (o define RUNKAY_DEMO_API_PORT / RUNKAY_DEMO_WEB_PORT).`,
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

    say('▸ Compilo @runkay/rules y el backend (turbo, con caché)');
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
        // Los recordatorios de evento salen al confirmar un pago en vivo, sin esperar 10 minutos.
        RUNKAY_REMINDER_WORKER_INTERVAL_MS: envOf('RUNKAY_REMINDER_WORKER_INTERVAL_MS') ?? '10000',
    };
    say('▸ Migraciones');
    run('node', ['dist/scripts/migrate.js'], { cwd: backendDir, env: backendEnv });
    say('▸ Seed de demo (catálogo + demo del deportista)');
    const seeded = capture('node', ['dist/scripts/seed-demo.js'], { cwd: backendDir, env: backendEnv });
    writeFileSync(join(stateDir, 'seed.log'), `${seeded.stdout}\n${seeded.stderr}`);
    if (seeded.status !== 0) fail(`El seed falló. Revisa .demo/seed.log\n${seeded.stderr}`);
    seeded.stdout
        .split('\n')
        .filter((line) => line.startsWith('Datos demo') || line.startsWith('Demo del deportista'))
        .forEach((line) => say(`  ${line}`));

    say(`▸ Backend en 0.0.0.0:${apiPort}`);
    const backendLog = launch('backend', 'node', ['dist/main.js'], { cwd: backendDir, env: backendEnv });
    await waitFor('El backend', httpOk(`http://127.0.0.1:${apiPort}/api/health`), 90);

    const webDir = join(root, 'runkay-web');
    const webEnv = {
        ...process.env,
        NEXT_PUBLIC_API_URL: publicApi,
        API_URL: `http://127.0.0.1:${apiPort}`,
        RUNKAY_PROXY_KEY,
        // Con la web compilada, localhost es un «ensayo local»: solo avisa por las variables de producción.
        RUNKAY_SITE_URL: prod ? `http://localhost:${webPort}` : site,
        NEXT_TELEMETRY_DISABLED: '1',
        // `next dev` bloquea sus recursos (y la página no responde a los toques) si se abre desde otra
        // dirección que no sea localhost: se permiten la IP de la red y 127.0.0.1.
        RUNKAY_DEV_ORIGINS: [host, '127.0.0.1', 'localhost'].join(','),
    };
    if (prod) {
        say('▸ Compilo la web con la dirección de la API de esta red (next build)');
        run('npm', ['run', 'build', '-w', 'runkay-web'], { env: { ...webEnv, NODE_ENV: 'production' } });
    }
    say(`▸ Web en 0.0.0.0:${webPort} (${prod ? 'next start' : 'next dev'})`);
    const nextArgs = prod
        ? ['next', 'start', '-H', '0.0.0.0', '-p', String(webPort)]
        : ['next', 'dev', '-H', '0.0.0.0', '-p', String(webPort)];
    const webLog = launch('web', 'npx', nextArgs, { cwd: webDir, env: webEnv });
    await waitFor('La web', httpOk(`http://127.0.0.1:${webPort}/`), 180);
    if (!prod) {
        say('  precalentando las páginas del guion (la primera visita compila cada una)…');
        const pages = ['/', '/eventos', '/login', '/dashboard', '/dashboard/perfil', '/dashboard/eventos'];
        await Promise.all(pages.map((page) => httpOk(`http://127.0.0.1:${webPort}${page}`)()));
    }

    const accounts = [
        ['Deportista (perfil completo, pasaporte público)', 'lucia.quispe@runkay.test'],
        ['Apoderado de Mateo (9) y Valeria (15)', 'carlos.mendoza@runkay.test'],
        ['Deportista con perfil a medias', 'rosa.huaman@runkay.test'],
        ['Organizador demo (Corre Perú Eventos, Yape)', 'organizador.demo@runkay.test'],
    ];
    say('\n────────────────────────────────────────────────────────────────────');
    say(' Demo del deportista lista');
    say('────────────────────────────────────────────────────────────────────');
    say(` En este computador:  http://localhost:${webPort}`);
    say(` En el celular:       ${site}   (misma red Wi-Fi)`);
    if (host === '127.0.0.1') say(' ⚠ No encontré la IP de la red local: el celular no podrá entrar.');
    say('\n Cuentas demo (contraseña de todas):');
    say(`   ${RUNKAY_SEED_PASSWORD}`);
    accounts.forEach(([label, email]) => say(`   ${email.padEnd(30)} ${label}`));
    say(`\n Super administrador: ${envOf('RUNKAY_ADMIN_EMAIL') || 'admin@runkay.test'}   contraseña: ${RUNKAY_ADMIN_PASSWORD}`);
    say(`\n Correos (invitaciones, avisos de pago): se escriben en ${backendLog}`);
    say(` Logs: ${backendLog} y ${webLog}`);
    say(' Volver a empezar de cero: npm run demo -- --reset');
    say(' Ctrl+C detiene backend y web.');
    say('────────────────────────────────────────────────────────────────────\n');
};

process.on('SIGINT', () => stop(0));
process.on('SIGTERM', () => stop(0));
main().catch((error) => {
    process.stderr.write(`${error?.stack ?? error}\n`);
    stop(1);
});
