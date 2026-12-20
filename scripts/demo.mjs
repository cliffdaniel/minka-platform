#!/usr/bin/env node
/**
 * Demo del deportista con un solo comando, desde la raíz de runkay-platform:
 *
 *   npm run demo                 levanta todo sobre la base `minka_demo` (la crea si falta)
 *   npm run demo -- --reset      recrea la base y los archivos de la demo y vuelve a sembrar
 *   npm run demo -- --prod       web compilada (`next build` + `next start`) en vez de `next dev`
 *
 * Pasos: PostgreSQL con Docker Compose → compila @runkay/rules y el backend → migraciones → seed de
 * demo → backend (4000) y web (3000) escuchando en 0.0.0.0 → imprime las cuentas y la dirección
 * para abrirla desde un celular en la misma red Wi-Fi. Ctrl+C detiene backend y web (PostgreSQL
 * sigue corriendo; nunca se borra su volumen).
 *
 * Secretos: solo por variables de entorno. Si no están en el entorno ni en `.env.minka-demo`, se
 * generan una vez y se guardan en `.demo/secrets.json` (fuera de Git) para que la contraseña de
 * las cuentas demo sea la misma en cada ensayo. Por qué `next dev` por defecto: la web compilada
 * marca la cookie de sesión como `Secure`, y un celular que entra por http://<IP> no la guarda.
 *
 * Variables opcionales: MINKA_DEMO_HOST (IP a anunciar), MINKA_DEMO_API_PORT, MINKA_DEMO_WEB_PORT,
 * MINKA_DEMO_DB, MINKA_SEED_PASSWORD, MINKA_ADMIN_PASSWORD, MINKA_PROXY_KEY, POSTGRES_USER,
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

// ── Configuración ─────────────────────────────────────────────────────────────────────────────

/** Variables de `.env.minka-demo` (KEY=VALUE por línea), si existe. No se imprime ninguna. */
const fileEnv = () => {
    const path = join(root, '.env.minka-demo');
    if (!existsSync(path)) return {};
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

/** Secretos de la demo: entorno → .env.minka-demo → .demo/secrets.json (se generan una vez). */
const secrets = () => {
    mkdirSync(stateDir, { recursive: true });
    const path = join(stateDir, 'secrets.json');
    const saved = existsSync(path) ? JSON.parse(readFileSync(path, 'utf8')) : {};
    const file = fileEnv();
    // Solo se guarda lo que se generó aquí; lo que viene del entorno o del archivo no se copia.
    const generated = { ...saved };
    const pick = (key, generate) => {
        const given = process.env[key] || file[key] || saved[key];
        if (given) return given;
        generated[key] = generate();
        return generated[key];
    };
    const words = () => `Demo-${randomBytes(3).toString('hex')}-${randomBytes(3).toString('hex')}`;
    const values = {
        MINKA_SEED_PASSWORD: pick('MINKA_SEED_PASSWORD', words),
        MINKA_ADMIN_PASSWORD: pick('MINKA_ADMIN_PASSWORD', words),
        MINKA_PROXY_KEY: pick('MINKA_PROXY_KEY', () => randomBytes(32).toString('hex')),
    };
    writeFileSync(path, `${JSON.stringify(generated, null, 2)}\n`, { mode: 0o600 });
    return values;
};

/** La IP del computador en la red local (Wi-Fi o cable), sin interfaces de Docker ni VPN. */
const lanAddress = () => {
    if (process.env.MINKA_DEMO_HOST) return process.env.MINKA_DEMO_HOST;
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

const pg = {
    user: process.env.POSTGRES_USER || 'minka',
    password: process.env.POSTGRES_PASSWORD || 'minka_secret',
    port: process.env.POSTGRES_PORT || '5432',
};
const database = process.env.MINKA_DEMO_DB || 'minka_demo';
if (!/^minka_demo[a-z0-9_]*$/.test(database)) {
    // Todavía no hay procesos que detener: se sale directo.
    console.error('\n✖ MINKA_DEMO_DB debe empezar con «minka_demo»: la demo nunca toca otra base.');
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
    const apiPort = Number(process.env.MINKA_DEMO_API_PORT || 4000);
    const webPort = Number(process.env.MINKA_DEMO_WEB_PORT || 3000);
    const busy = (await Promise.all([apiPort, webPort].map(portBusy)))
        .map((isBusy, index) => (isBusy ? [apiPort, webPort][index] : null))
        .filter(Boolean);
    if (busy.length) {
        fail(
            `El puerto ${busy.join(' y ')} ya está en uso. Cierra lo que lo usa (o define MINKA_DEMO_API_PORT / MINKA_DEMO_WEB_PORT).`,
        );
    }

    const host = lanAddress();
    const { MINKA_SEED_PASSWORD, MINKA_ADMIN_PASSWORD, MINKA_PROXY_KEY } = secrets();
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
        MINKA_SEED_PASSWORD,
        MINKA_ADMIN_PASSWORD,
        MINKA_PROXY_KEY,
        MINKA_STORAGE_PROVIDER: 'disk',
        MINKA_STORAGE_DIR: storage,
        MINKA_SITE_URL: site,
        MINKA_MAIL_PROVIDER: 'log',
        MINKA_PAYMENT_PROVIDER: 'simulated',
        MINKA_BIB_READER: 'filename',
        MINKA_FACE_SEARCH: 'filename',
        // Los recordatorios de evento salen al confirmar un pago en vivo, sin esperar 10 minutos.
        MINKA_REMINDER_WORKER_INTERVAL_MS: process.env.MINKA_REMINDER_WORKER_INTERVAL_MS ?? '10000',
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
        MINKA_PROXY_KEY,
        // Con la web compilada, localhost es un «ensayo local»: solo avisa por las variables de producción.
        MINKA_SITE_URL: prod ? `http://localhost:${webPort}` : site,
        NEXT_TELEMETRY_DISABLED: '1',
        // `next dev` bloquea sus recursos (y la página no responde a los toques) si se abre desde otra
        // dirección que no sea localhost: se permiten la IP de la red y 127.0.0.1.
        MINKA_DEV_ORIGINS: [host, '127.0.0.1', 'localhost'].join(','),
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
    say(`   ${MINKA_SEED_PASSWORD}`);
    accounts.forEach(([label, email]) => say(`   ${email.padEnd(30)} ${label}`));
    say(`\n Super administrador: ${process.env.MINKA_ADMIN_EMAIL || 'admin@runkay.test'}   contraseña: ${MINKA_ADMIN_PASSWORD}`);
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
