/**
 * Where the site photos go: the media storage the API reads (`RUNKAY_STORAGE_PROVIDER`: `disk`
 * with `RUNKAY_STORAGE_DIR`, or `s3` with the `S3_*` variables, exactly as the backend reads them),
 * or, in a dry run, a local folder outside Git. Credentials come only from the environment.
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';

import { STORAGE_PREFIX } from './manifest.mjs';

/** Variants never change under the same name: browsers and CDNs may keep them for a year. */
export const IMMUTABLE_CACHE = 'public, max-age=31536000, immutable';

/** The manifest changes when the pack changes: caches check it again within minutes. */
export const MANIFEST_CACHE = 'public, max-age=300';

const S3_KEYS = ['S3_BUCKET', 'S3_REGION', 'S3_ACCESS_KEY_ID', 'S3_SECRET_ACCESS_KEY'];

const envValue = (env, key) => {
    const value = env[key]?.trim();

    return value || undefined;
};

/** Writes each key under `root`, refusing any key that would leave it. */
const folderWriter = (root, keyToPath) => async (key, file) => {
    const target = path.resolve(root, keyToPath(key));

    if (!target.startsWith(`${path.resolve(root)}${path.sep}`)) {
        throw new Error(`Refusing to write outside ${root}: ${key}`);
    }

    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, file.bytes);
};

/** Dry run: the folder stands for `site-photos/`, so the files sit next to `manifest.json`. */
export const folderTarget = (directory) => ({
    description: `local folder ${directory} (dry run, nothing uploaded)`,
    put: folderWriter(directory, (key) => key.slice(STORAGE_PREFIX.length)),
});

/** The API's disk storage (`RUNKAY_STORAGE_DIR`), keys as they are. */
export const diskTarget = (directory) => ({
    description: `disk storage ${directory}`,
    put: folderWriter(directory, (key) => key),
});

/** An S3-compatible bucket (Cloudflare R2 in the beta). `send` is replaceable for tests. */
export const s3Target = ({ settings, client }) => {
    const { PutObjectCommand, S3Client } = createRequire(import.meta.url)('@aws-sdk/client-s3');

    const sender =
        client ??
        new S3Client({
            region: settings.region,
            endpoint: settings.endpoint,
            forcePathStyle: settings.forcePathStyle,
            credentials: {
                accessKeyId: settings.accessKeyId,
                secretAccessKey: settings.secretAccessKey,
            },
        });

    const host = settings.endpoint ? ` at ${new URL(settings.endpoint).host}` : '';

    return {
        description: `bucket ${settings.bucket}${host}`,
        put: (key, file) =>
            sender.send(
                new PutObjectCommand({
                    Bucket: settings.bucket,
                    Key: key,
                    Body: file.bytes,
                    ContentType: file.contentType,
                    CacheControl: file.cacheControl,
                }),
            ),
    };
};

/**
 * The media storage of the environment, or the reason it cannot be used. Never guesses a folder:
 * with `disk`, `RUNKAY_STORAGE_DIR` must be set.
 */
export const storageTargetFromEnv = (env) => {
    const provider = envValue(env, 'RUNKAY_STORAGE_PROVIDER') ?? 'disk';

    if (provider === 'disk') {
        const directory = envValue(env, 'RUNKAY_STORAGE_DIR');

        return directory
            ? { target: diskTarget(path.resolve(directory)) }
            : { problem: 'RUNKAY_STORAGE_DIR is not set (the folder the API stores files in).' };
    }

    if (provider !== 's3') {
        return { problem: `RUNKAY_STORAGE_PROVIDER «${provider}» does not exist: use disk or s3.` };
    }

    const missing = S3_KEYS.filter((key) => !envValue(env, key));

    if (missing.length) {
        return { problem: `Missing ${missing.join(', ')} for the S3 storage.` };
    }

    return {
        target: s3Target({
            settings: {
                bucket: envValue(env, 'S3_BUCKET'),
                region: envValue(env, 'S3_REGION'),
                accessKeyId: envValue(env, 'S3_ACCESS_KEY_ID'),
                secretAccessKey: envValue(env, 'S3_SECRET_ACCESS_KEY'),
                endpoint: envValue(env, 'S3_ENDPOINT'),
                forcePathStyle: envValue(env, 'S3_FORCE_PATH_STYLE') === 'true',
            },
        }),
    };
};
