import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { describe, it } from 'node:test';

import { diskTarget, folderTarget, s3Target, storageTargetFromEnv } from './storage.mjs';

const file = { bytes: Buffer.from('avif'), contentType: 'image/avif', cacheControl: 'public' };

describe('site photo storage targets', () => {
    it('a dry run writes next to the manifest, and the disk storage keeps the key', async () => {
        const directory = await mkdtemp(path.join(tmpdir(), 'site-photos-'));

        try {
            await folderTarget(directory).put('site-photos/a-0123456789-320.avif', file);
            await diskTarget(directory).put('site-photos/a-0123456789-320.avif', file);

            assert.equal(
                await readFile(path.join(directory, 'a-0123456789-320.avif'), 'utf8'),
                'avif',
            );

            assert.equal(
                await readFile(path.join(directory, 'site-photos/a-0123456789-320.avif'), 'utf8'),
                'avif',
            );

            await assert.rejects(diskTarget(directory).put('../outside.avif', file), /outside/);
        } finally {
            await rm(directory, { recursive: true, force: true });
        }
    });

    it('uploads to S3 with the content type and the cache policy, and names no secret', async () => {
        const sent = [];

        const target = s3Target({
            settings: {
                bucket: 'runkay-files',
                region: 'auto',
                accessKeyId: 'key',
                secretAccessKey: 'secret',
                endpoint: 'https://account.r2.cloudflarestorage.com',
            },
            client: { send: (command) => Promise.resolve(sent.push(command.input)) },
        });

        await target.put('site-photos/manifest.json', file);

        assert.equal(target.description, 'bucket runkay-files at account.r2.cloudflarestorage.com');
        assert.equal(sent[0].Key, 'site-photos/manifest.json');
        assert.equal(sent[0].ContentType, 'image/avif');
        assert.equal(sent[0].CacheControl, 'public');
    });

    it('reads the storage like the API does, and never guesses a folder', () => {
        assert.match(storageTargetFromEnv({}).problem, /RUNKAY_STORAGE_DIR/);
        assert.match(storageTargetFromEnv({ RUNKAY_STORAGE_PROVIDER: 'ftp' }).problem, /ftp/);

        assert.match(
            storageTargetFromEnv({ RUNKAY_STORAGE_PROVIDER: 's3', S3_BUCKET: 'b' }).problem,
            /S3_REGION, S3_ACCESS_KEY_ID, S3_SECRET_ACCESS_KEY/,
        );

        assert.match(
            storageTargetFromEnv({ RUNKAY_STORAGE_DIR: '/srv/files' }).target.description,
            /disk storage \/srv\/files/,
        );
    });
});
