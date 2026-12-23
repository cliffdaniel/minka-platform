import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
    sniffYapeQrType,
    YAPE_QR_HELP,
    yapePaymentSteps,
    yapeQrMessages,
    yapeSamePhoneHint,
} from './yape-qr.js';

describe('yape QR', () => {
    it('accepts only PNG and JPEG by their bytes', () => {
        assert.equal(
            sniffYapeQrType(new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])),
            'image/png',
        );

        assert.equal(sniffYapeQrType(new Uint8Array([0xff, 0xd8, 0xff, 0xe0])), 'image/jpeg');
        assert.equal(sniffYapeQrType(new TextEncoder().encode('RIFF....WEBP')), null);
        assert.equal(sniffYapeQrType(new Uint8Array()), null);
    });

    it('tells how to download the QR when the image has none', () => {
        assert.ok(yapeQrMessages.unreadable.endsWith(YAPE_QR_HELP));
    });

    it('gives three short steps with the exact amount', () => {
        assert.deepEqual(yapePaymentSteps(80, { qr: true, number: true }), [
            'Escanea el QR o yapea al número.',
            'Paga exactamente S/ 80.00.',
            'Sube la captura.',
        ]);

        assert.equal(yapePaymentSteps(80, { qr: false, number: true })[0], 'Yapea al número.');
        assert.equal(yapePaymentSteps(80, { qr: true, number: false })[0], 'Escanea el QR.');
    });

    it('tells how to pay from the same phone, with or without the number', () => {
        assert.match(yapeSamePhoneHint(true), /descarga el QR o yapea al número/);
        assert.doesNotMatch(yapeSamePhoneHint(false), /número/);
    });
});
