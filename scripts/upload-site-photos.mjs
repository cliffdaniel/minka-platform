#!/usr/bin/env node
/**
 * Publishes the site photo pack (web redesign, block F): for each photo in the pack's
 * `site-photos.json`, AVIF and WebP versions at several widths and a tiny LQIP, then the manifest
 * the web reads (`site-photos/manifest.json`: file, sizes, LQIP, width and height, focal point,
 * Spanish alt, author, source, license, credit and where it fits). The manifest goes last, so it
 * never names a file that is not stored yet.
 *
 * Usage, from the platform root:
 *   node scripts/upload-site-photos.mjs                 dry run: writes everything to a local
 *                                                       folder outside Git (the web's development
 *                                                       photos folder) and uploads nothing
 *   node scripts/upload-site-photos.mjs --apply         uploads to the media storage of the
 *                                                       environment (RUNKAY_STORAGE_PROVIDER, with
 *                                                       RUNKAY_STORAGE_DIR or the S3_* variables)
 *   --source <folder>   the pack (default .agents/tasks/archive/web-redesign/reference/photos)
 *   --out <folder>      the dry run's folder (default runkay-web/public/photos-dev/site-photos)
 *
 * Production (the owner, with the beta's variables): see OWNER_TODO in the web redesign.
 */
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

import {
    buildManifest,
    MANIFEST_KEY,
    manifestEntry,
    STORAGE_PREFIX,
} from './site-photos/manifest.mjs';
import { DEFAULT_SOURCE_DIR, readSource } from './site-photos/source.mjs';
import {
    folderTarget,
    IMMUTABLE_CACHE,
    MANIFEST_CACHE,
    storageTargetFromEnv,
} from './site-photos/storage.mjs';
import { renderPhoto } from './site-photos/variants.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/** Outside Git: `runkay-web/.gitignore` ignores the whole development photos folder. */
const DEFAULT_OUT_DIR = 'runkay-web/public/photos-dev/site-photos';

const BYTES_PER_KILOBYTE = 1024;

const fail = (message) => {
    console.error(`upload-site-photos: ${message}`);
    process.exit(1);
};

const options = () => {
    const { values } = parseArgs({
        options: {
            apply: { type: 'boolean', default: false },
            source: { type: 'string', default: DEFAULT_SOURCE_DIR },
            out: { type: 'string', default: DEFAULT_OUT_DIR },
            help: { type: 'boolean', default: false },
        },
    });

    return {
        apply: values.apply,
        help: values.help,
        source: path.resolve(root, values.source),
        out: path.resolve(root, values.out),
    };
};

const targetFor = ({ apply, out }) => {
    if (!apply) {
        return folderTarget(out);
    }

    const { target, problem } = storageTargetFromEnv(process.env);

    if (!target) {
        fail(problem);
    }

    return target;
};

/** Renders one photo, stores its variants and returns its manifest entry and stored bytes. */
const publishPhoto = async ({ photo, source, target }) => {
    const rendered = await renderPhoto({ id: photo.id, path: path.join(source, photo.file) });

    await Promise.all(
        rendered.files.map((file) =>
            target.put(`${STORAGE_PREFIX}${file.file}`, { ...file, cacheControl: IMMUTABLE_CACHE }),
        ),
    );

    const bytes = rendered.files.reduce((sum, file) => sum + file.bytes.length, 0);

    console.log(
        `  ${photo.id}: ${rendered.files.length} files, ${Math.round(bytes / BYTES_PER_KILOBYTE)} KB`,
    );

    return { entry: manifestEntry(photo, rendered), files: rendered.files.length, bytes };
};

const main = async () => {
    const settings = options();

    if (settings.help) {
        console.log(
            'Usage: node scripts/upload-site-photos.mjs [--apply] [--source <folder>] [--out <folder>]',
        );

        return;
    }

    const { photos, problems } = await readSource(settings.source);

    if (problems.length) {
        fail(
            `the pack description has problems; nothing was published.\n  - ${problems.join('\n  - ')}`,
        );
    }

    const missing = photos.filter((photo) => !existsSync(path.join(settings.source, photo.file)));

    if (missing.length) {
        fail(
            `missing files in ${settings.source}: ${missing.map((photo) => photo.file).join(', ')}`,
        );
    }

    const target = targetFor(settings);

    console.log(`Publishing ${photos.length} site photos to ${target.description}`);

    const published = [];

    for (const photo of photos) {
        published.push(await publishPhoto({ photo, source: settings.source, target }));
    }

    const manifest = buildManifest(published.map(({ entry }) => entry));

    await target.put(MANIFEST_KEY, {
        bytes: Buffer.from(`${JSON.stringify(manifest, null, 4)}\n`),
        contentType: 'application/json',
        cacheControl: MANIFEST_CACHE,
    });

    const files = published.reduce((sum, item) => sum + item.files, 0);
    const bytes = published.reduce((sum, item) => sum + item.bytes, 0);

    console.log(
        `Done: ${photos.length} photos, ${files} image files (${Math.round(bytes / BYTES_PER_KILOBYTE)} KB) and ${MANIFEST_KEY}.`,
    );
};

await main();
