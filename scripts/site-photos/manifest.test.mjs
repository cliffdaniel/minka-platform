import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
    buildManifest,
    contentHash,
    creditOf,
    MANIFEST_KEY,
    manifestEntry,
    manifestFiles,
    variantFile,
    variantWidths,
} from './manifest.mjs';

const photo = {
    id: 'hero-trail',
    alt: 'Corredor de trail en un sendero de montaña',
    author: 'Brian Metzler',
    source: 'Unsplash',
    license: 'Unsplash License',
    licenseUrl: 'https://unsplash.com/license',
    focalPoint: { x: 0.32, y: 0.5 },
    disciplines: ['trail'],
    cities: [],
    sections: ['hero'],
    minors: false,
};

describe('site photo manifest', () => {
    it('never upscales: widths stop at the original, and at 3840 for larger ones', () => {
        assert.deepEqual(variantWidths(1568), [320, 640, 960, 1280, 1568]);
        assert.deepEqual(variantWidths(600), [320, 600]);
        assert.deepEqual(variantWidths(5000), [320, 640, 960, 1280, 1600, 1920, 2560, 3840]);
    });

    it('names each variant after the photo, a hash of its bytes and its width', () => {
        const hash = contentHash(Buffer.from('photo'));

        assert.match(hash, /^[0-9a-f]{10}$/);
        assert.notEqual(hash, contentHash(Buffer.from('another photo')));

        assert.equal(
            variantFile({ id: 'hero-trail', hash, width: 640, format: 'avif' }),
            `hero-trail-${hash}-640.avif`,
        );
    });

    it('writes the visible credit and keeps every field the web needs', () => {
        const variants = {
            avif: [{ width: 320, height: 149, file: 'hero-trail-0123456789-320.avif' }],
            webp: [{ width: 320, height: 149, file: 'hero-trail-0123456789-320.webp' }],
        };

        const entry = manifestEntry(photo, {
            width: 1568,
            height: 731,
            lqip: 'data:image/webp;base64,AAAA',
            variants,
        });

        assert.equal(creditOf(photo), 'Foto: Brian Metzler · Unsplash');
        assert.equal(entry.credit, 'Foto: Brian Metzler · Unsplash');
        assert.deepEqual(entry.focalPoint, { x: 0.32, y: 0.5 });

        const manifest = buildManifest([entry], new Date('2026-12-22T12:00:00Z'));

        assert.equal(manifest.version, 1);
        assert.equal(manifest.generatedAt, '2026-12-22T12:00:00.000Z');

        assert.deepEqual(manifestFiles(manifest), [
            'hero-trail-0123456789-320.avif',
            'hero-trail-0123456789-320.webp',
        ]);

        assert.equal(MANIFEST_KEY, 'site-photos/manifest.json');
    });
});
