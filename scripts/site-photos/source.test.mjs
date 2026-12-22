import assert from 'node:assert/strict';
import path from 'node:path';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';

import { DEFAULT_SOURCE_DIR, parseSource, photoId, readSource } from './source.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

const valid = {
    file: 'hero-trail.jpg',
    alt: 'Corredor de trail en un sendero de montaña',
    author: 'Brian Metzler',
    source: 'Unsplash',
    license: 'Unsplash License',
    licenseUrl: 'https://unsplash.com/license',
    focalPoint: { x: 0.32, y: 0.5 },
    disciplines: ['trail'],
    cities: [],
    sections: ['hero', 'event-fallback'],
    minors: false,
};

describe('site photo pack description', () => {
    it('accepts a complete photo and names it after its file', () => {
        const { photos, problems } = parseSource({ photos: [valid] });

        assert.deepEqual(problems, []);
        assert.equal(photos[0].id, 'hero-trail');
        assert.deepEqual(photos[0].focalPoint, { x: 0.32, y: 0.5 });
        assert.equal(photoId('lima-costa.webp'), 'lima-costa');
    });

    it('refuses a photo without its credit, alt text or focal point, and publishes nothing', () => {
        const { photos, problems } = parseSource({
            photos: [
                valid,
                { ...valid, file: 'no-credit.jpg', author: ' ' },
                { ...valid, file: 'no-alt.jpg', alt: '' },
                { ...valid, file: 'no-focus.jpg', focalPoint: { x: 1.2, y: 0.5 } },
            ],
        });

        assert.deepEqual(photos, []);
        assert.equal(problems.length, 3);
        assert.match(problems[0], /^no-credit\.jpg: author is missing/);
        assert.match(problems[1], /^no-alt\.jpg: alt must describe/);
        assert.match(problems[2], /^no-focus\.jpg: focalPoint/);
    });

    it('refuses unknown disciplines or sections, bad file names and repeated files', () => {
        const { problems } = parseSource({
            photos: [
                { ...valid, disciplines: ['correr'] },
                { ...valid, file: 'Foto Perú.JPG', sections: ['banner'] },
                valid,
            ],
        });

        assert.ok(
            problems.some((problem) => /disciplines has unknown values: correr/.test(problem)),
        );

        assert.ok(problems.some((problem) => /file must be a plain/.test(problem)));
        assert.ok(problems.some((problem) => /sections has unknown values: banner/.test(problem)));
        assert.ok(problems.some((problem) => /Repeated files: hero-trail\.jpg/.test(problem)));
    });

    it('refuses a description without photos', () => {
        assert.deepEqual(parseSource({}).problems, ['The description has no "photos" list.']);
    });

    it('the approved pack is complete: every photo has its credit, alt text and focal point', async () => {
        const { photos, problems } = await readSource(path.join(root, DEFAULT_SOURCE_DIR));

        assert.deepEqual(problems, []);
        assert.equal(photos.length, 12);
        assert.ok(photos.every((photo) => photo.licenseUrl.startsWith('https://')));
    });
});
