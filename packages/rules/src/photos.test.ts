import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
    albumPricesProblem,
    albumPublishProblem,
    albumState,
    isAlbumPublic,
    PHOTO_BATCH_LIMIT,
    PHOTO_MAX_BYTES,
    PHOTO_MAX_PARTS,
    PHOTO_PART_BYTES,
    photoBatchProblem,
    photoFileProblem,
    photoFormatOf,
    photoPartCount,
    readAlbumPrices,
    watermarkLabel,
    watermarkTextProblem,
} from './photos.js';

const bytes = (...values: number[]) => Uint8Array.from(values);
const text = (value: string) => Array.from(value, (char) => char.charCodeAt(0));

describe('photo files', () => {
    it('detects JPEG, PNG and WebP by their first bytes', () => {
        assert.equal(photoFormatOf(bytes(0xff, 0xd8, 0xff, 0xe0)), 'jpeg');

        assert.equal(
            photoFormatOf(bytes(0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0)),
            'png',
        );

        assert.equal(photoFormatOf(bytes(...text('RIFF'), 0, 0, 0, 0, ...text('WEBP'))), 'webp');
    });

    it('rejects other files, including a renamed GIF and a short file', () => {
        assert.equal(photoFormatOf(bytes(...text('GIF89a'))), null);
        assert.equal(photoFormatOf(bytes(...text('RIFF'), 0, 0, 0, 0, ...text('WAVE'))), null);
        assert.equal(photoFormatOf(bytes(0xff, 0xd8)), null);
    });

    it('checks the declared type and the size before uploading', () => {
        assert.equal(photoFileProblem({ type: 'image/jpeg', size: 1000 }), null);
        assert.equal(photoFileProblem({ type: 'image/webp', size: PHOTO_MAX_BYTES }), null);
        assert.equal(photoFileProblem({ type: 'image/heic', size: 1000 }), 'format');
        assert.equal(photoFileProblem({ type: 'image/png', size: PHOTO_MAX_BYTES + 1 }), 'size');
        assert.equal(photoFileProblem({ type: 'image/png', size: 0 }), 'empty');
    });

    it('splits a photo in parts of at most 4 MB', () => {
        assert.equal(photoPartCount(1000), 1);
        assert.equal(photoPartCount(PHOTO_PART_BYTES), 1);
        assert.equal(photoPartCount(PHOTO_PART_BYTES + 1), 2);
        assert.equal(photoPartCount(PHOTO_MAX_BYTES), PHOTO_MAX_PARTS);
        assert.equal(PHOTO_MAX_PARTS, 7);
    });

    it('limits a batch to 2000 photos', () => {
        assert.equal(photoBatchProblem(PHOTO_BATCH_LIMIT), null);
        assert.match(photoBatchProblem(PHOTO_BATCH_LIMIT + 1) ?? '', /hasta 2000 fotos/);
    });
});

describe('albums', () => {
    it('shows a hidden album as hidden whatever its photographer did', () => {
        assert.equal(albumState({ status: 'draft' }), 'draft');
        assert.equal(albumState({ status: 'published', hiddenAt: null }), 'published');

        assert.equal(
            albumState({ status: 'published', hiddenAt: '2026-12-07T10:00:00Z' }),
            'hidden',
        );

        assert.equal(isAlbumPublic({ status: 'published', hiddenAt: new Date() }), false);
        assert.equal(isAlbumPublic({ status: 'published' }), true);
    });

    it('publishes only with a ready photo', () => {
        assert.match(albumPublishProblem(0) ?? '', /al menos una foto lista/);
        assert.equal(albumPublishProblem(1), null);
    });

    it('reads the prices with a decimal comma and an optional package', () => {
        assert.deepEqual(readAlbumPrices({ pricePerPhoto: '15,50', packagePrice: '' }), {
            pricePerPhoto: 15.5,
            packagePrice: null,
        });

        assert.deepEqual(readAlbumPrices({ pricePerPhoto: '19.99', packagePrice: '60' }), {
            pricePerPhoto: 19.99,
            packagePrice: 60,
        });
    });

    it('asks for a price per photo above zero with two decimals at most', () => {
        assert.deepEqual(readAlbumPrices({ pricePerPhoto: '', packagePrice: '' }), {
            error: 'Escribe el precio por foto.',
        });

        assert.match(
            (readAlbumPrices({ pricePerPhoto: '0', packagePrice: '' }) as { error: string }).error,
            /mayor que S\/ 0/,
        );

        assert.match(
            (readAlbumPrices({ pricePerPhoto: '1.999', packagePrice: '' }) as { error: string })
                .error,
            /en soles/,
        );

        assert.match(
            (readAlbumPrices({ pricePerPhoto: '10', packagePrice: 'diez' }) as { error: string })
                .error,
            /paquete/,
        );

        assert.match(
            albumPricesProblem({ pricePerPhoto: 10, packagePrice: 0 }) ?? '',
            /paquete debe ser mayor/,
        );

        assert.match(
            albumPricesProblem({ pricePerPhoto: 10.001, packagePrice: null }) ?? '',
            /dos decimales/,
        );
    });

    it('signs the watermark with the organizer and the photographer by default', () => {
        assert.equal(
            watermarkLabel({ organizerName: 'Perú Trail Series', photographerName: 'Foto Andina' }),
            'Perú Trail Series · Foto: Foto Andina',
        );

        assert.equal(
            watermarkLabel({ organizerName: null, photographerName: 'Foto Andina' }),
            'Foto: Foto Andina',
        );

        assert.equal(watermarkLabel({ organizerName: ' ', photographerName: '  ' }), 'Runkay');
    });

    it("uses the album's own watermark text when it has one", () => {
        assert.equal(
            watermarkLabel({
                watermarkText: '  Gran Final   2026 ',
                organizerName: 'Org',
                photographerName: 'Ana',
            }),
            'Gran Final 2026',
        );

        assert.equal(
            watermarkLabel({ watermarkText: '   ', organizerName: 'Org', photographerName: 'Ana' }),
            'Org · Foto: Ana',
        );

        assert.equal(watermarkTextProblem(null), null);
        assert.equal(watermarkTextProblem('Perú Trail Series · Foto: ProFocus'), null);
        assert.match(watermarkTextProblem('x'.repeat(81)) ?? '', /80 caracteres/);
        assert.match(watermarkTextProblem('dos\nlíneas') ?? '', /saltos de línea/);
    });

    it('draws nothing on photos that already carry their own mark', () => {
        assert.equal(
            watermarkLabel({ ownWatermark: true, watermarkText: 'Texto', photographerName: 'Ana' }),
            '',
        );
    });

    it('never mentions a domain the product does not own', () => {
        assert.doesNotMatch(
            watermarkLabel({ organizerName: 'Org', photographerName: 'Ana' }),
            /runkay\.pe/,
        );
    });
});
