/** Configuration of the athlete demo: paths, flags, secrets, the network address and PostgreSQL. */
import { randomBytes } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { networkInterfaces } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
export const stateDir = join(root, '.demo');

const args = new Set(process.argv.slice(2));

export const reset = args.has('--reset');
export const prod = args.has('--prod');
/** Also creates the photographer demo, from the ignored folder `imports/photographer-demo`. */
export const photographer = args.has('--photographer');

/** An environment variable, or `undefined` if it is empty. */
export const envOf = (key) => process.env[key] || undefined;

/** KEY=VALUE per line of an `.env*` file (empty if it does not exist). None is printed. */
export const readEnvFile = (path) => {
    if (!path || !existsSync(path)) {
        return {};
    }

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
                        .replaceAll(/^["']|["']$/g, ''),
                ];
            }),
    );
};

/** Variables of `.env.runkay-demo`. */
const fileEnv = () => readEnvFile(join(root, '.env.runkay-demo'));

/** Demo secrets: environment → .env.runkay-demo → .demo/secrets.json (generated once). */
export const secrets = () => {
    mkdirSync(stateDir, { recursive: true });
    const path = join(stateDir, 'secrets.json');
    const saved = existsSync(path) ? JSON.parse(readFileSync(path, 'utf8')) : {};
    const file = fileEnv();
    // Only what was generated here is saved; what comes from the environment or the file is not copied.
    const generated = { ...saved };

    const pick = (key, generate) => {
        const given = envOf(key) || file[key] || saved[key];

        if (given) {
            return given;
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

/** The computer's IP on the local network (Wi-Fi or cable), without Docker or VPN interfaces. */
export const lanAddress = () => {
    if (envOf('RUNKAY_DEMO_HOST')) {
        return envOf('RUNKAY_DEMO_HOST');
    }

    const skip = /^(docker|br-|veth|virbr|lo|tun|tap|wg|utun|vmnet|vboxnet|zt)/i;

    const candidates = Object.entries(networkInterfaces())
        .filter(([name]) => !skip.test(name))
        .flatMap(([, addresses]) => addresses ?? [])
        .filter((address) => address.family === 'IPv4' && !address.internal)
        .map((address) => address.address);

    const privateRange = (ip) => /^(192\.168\.|10\.|172\.(1[6-9]|2\d|3[01])\.)/.test(ip);

    return candidates.find(privateRange) ?? candidates[0] ?? '127.0.0.1';
};

/** Ports of the demo, apart from the development ones (5432, 4000 and 3000) so both can run. */
export const ports = {
    database: Number(envOf('RUNKAY_DEMO_DB_PORT') || 5433),
    api: Number(envOf('RUNKAY_DEMO_API_PORT') || 4100),
    web: Number(envOf('RUNKAY_DEMO_WEB_PORT') || 3100),
};

/**
 * The demo's own PostgreSQL (`docker-compose.demo.yml`). It never reads POSTGRES_* nor the root
 * `.env`: sharing the development volume between two containers would corrupt it.
 */
export const pg = { user: 'runkay_demo', password: 'runkay_demo_local', port: ports.database };

/** `docker` arguments for the demo's Compose project; `-p` wins over COMPOSE_PROJECT_NAME. */
export const compose = (...commandArgs) => [
    'compose',
    '-p',
    'runkay-demo',
    '-f',
    join(root, 'docker-compose.demo.yml'),
    ...commandArgs,
];

export const database = envOf('RUNKAY_DEMO_DB') || 'runkay_demo';

if (!/^runkay_demo[a-z0-9_]*$/.test(database)) {
    // There are no processes to stop yet: exit right away.
    console.error(
        '\n✖ RUNKAY_DEMO_DB must start with «runkay_demo»: the demo never touches another database.',
    );

    process.exit(1);
}
