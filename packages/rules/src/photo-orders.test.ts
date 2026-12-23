import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
    BIBS_PER_PHOTO_MAX,
    canReviewPhotoPayment,
    canUploadPhotoPaymentProof,
    cartTotal,
    checkPhotoBuyer,
    DEFAULT_PHOTO_COMMISSION_PERCENT,
    normalizeBib,
    packageSaves,
    parseBibs,
    PHOTO_ORDER_STATUSES,
    PHOTO_PURCHASE_TERMS_VERSION,
    photoCommissionNotice,
    photoCommissionPercent,
    photoCommissionProblem,
    photoOrderAmounts,
    photoOrderCode,
    photoOrderCommissionPercent,
    photoOrderStatusLabels,
    photoPurchaseConsentProblem,
} from './photo-orders.js';

describe('bibs', () => {
    it('normalizes case, spaces, hash signs and leading zeros', () => {
        assert.equal(normalizeBib(' #0123 '), '123');
        assert.equal(normalizeBib('a 12'), 'A12');
        assert.equal(normalizeBib('0'), '0');
    });

    it('rejects text without digits, symbols and long values', () => {
        assert.equal(normalizeBib('ABC'), null);
        assert.equal(normalizeBib('12-3'), null);
        assert.equal(normalizeBib('123456789'), null);
        assert.equal(normalizeBib(''), null);
    });

    it('reads a typed list without repeats', () => {
        assert.deepEqual(parseBibs('123, 456 789;123'), { bibs: ['123', '456', '789'] });
        assert.deepEqual(parseBibs('  '), { bibs: [] });
        assert.ok('error' in parseBibs('123, hola'));
    });

    it('limits how many bibs a photo can have', () => {
        const many = Array.from({ length: BIBS_PER_PHOTO_MAX + 1 }, (_, index) =>
            String(index + 1),
        ).join(' ');

        assert.ok('error' in parseBibs(many));
    });
});

describe('commission and amounts', () => {
    it('charges no commission unless the environment sets a valid percentage', () => {
        assert.equal(DEFAULT_PHOTO_COMMISSION_PERCENT, 0);
        assert.equal(photoCommissionPercent({}), 0);
        assert.equal(photoCommissionPercent({ RUNKAY_PHOTO_COMMISSION_PERCENT: '12.5' }), 12.5);
        assert.equal(photoCommissionPercent({ RUNKAY_PHOTO_COMMISSION_PERCENT: '0' }), 0);
        assert.equal(photoCommissionPercent({ RUNKAY_PHOTO_COMMISSION_PERCENT: '150' }), 0);
        assert.equal(photoCommissionPercent({ RUNKAY_PHOTO_COMMISSION_PERCENT: 'diez' }), 0);

        assert.equal(
            photoCommissionProblem('diez')?.includes('RUNKAY_PHOTO_COMMISSION_PERCENT'),
            true,
        );

        assert.equal(photoCommissionProblem(undefined), null);
    });

    it('tells the photographer what Runkay keeps', () => {
        assert.equal(
            photoCommissionNotice(0),
            'Runkay no cobra comisión: recibes el 100 % de cada venta.',
        );

        assert.equal(
            photoCommissionNotice(12.5),
            'Runkay cobra una comisión del 12,5 % de cada venta; recibes el resto.',
        );
    });

    it('splits the total to the cent and both parts add up', () => {
        assert.deepEqual(photoOrderAmounts(45, 10), {
            total: 45,
            commission: 4.5,
            photographer: 40.5,
        });

        assert.deepEqual(photoOrderAmounts(15.55, 10), {
            total: 15.55,
            commission: 1.56,
            photographer: 13.99,
        });

        assert.deepEqual(photoOrderAmounts(33.33, 12.5), {
            total: 33.33,
            commission: 4.17,
            photographer: 29.16,
        });

        assert.deepEqual(photoOrderAmounts(20, 0), { total: 20, commission: 0, photographer: 20 });
    });

    it('adds single photos or takes the package price', () => {
        assert.equal(cartTotal({ kind: 'photos', count: 3, pricePerPhoto: 15.1 }), 45.3);
        assert.equal(cartTotal({ kind: 'package', packagePrice: 60 }), 60);
    });

    it('offers the package only when it is cheaper', () => {
        assert.equal(packageSaves({ pricePerPhoto: 15, packagePrice: 60 }, 5), true);
        assert.equal(packageSaves({ pricePerPhoto: 15, packagePrice: 60 }, 4), false);
        assert.equal(packageSaves({ pricePerPhoto: 15, packagePrice: null }, 10), false);
    });
});

describe('orders and buyers', () => {
    it('shows a short order code', () => {
        assert.equal(photoOrderCode('3f2a9c1e-0000-4000-8000-000000000000'), 'F-3F2A9C1E');
    });

    it('checks the buyer name and email', () => {
        assert.deepEqual(checkPhotoBuyer({ name: '  Ana  Pérez ', email: ' Ana@Example.com ' }), {
            errors: {},
            values: { name: 'Ana Pérez', email: 'ana@example.com' },
        });

        assert.deepEqual(Object.keys(checkPhotoBuyer({ name: 'A', email: 'ana@' }).errors), [
            'name',
            'email',
        ]);
    });

    it('requires the current purchase terms', () => {
        assert.equal(photoPurchaseConsentProblem(undefined), 'missing');
        assert.equal(photoPurchaseConsentProblem('2020-01-01'), 'outdated');
        assert.equal(photoPurchaseConsentProblem(PHOTO_PURCHASE_TERMS_VERSION), null);
    });
});

describe('paying a photographer by Yape', () => {
    it('takes a capture while pending or after a rejection, and reviews it only once uploaded', () => {
        assert.deepEqual(PHOTO_ORDER_STATUSES.filter(canUploadPhotoPaymentProof), [
            'pending',
            'rejected',
        ]);

        assert.deepEqual(PHOTO_ORDER_STATUSES.filter(canReviewPhotoPayment), ['in_review']);
    });

    it('labels every status', () => {
        assert.equal(photoOrderStatusLabels.in_review, 'Pago en revisión');
        assert.equal(photoOrderStatusLabels.rejected, 'Pago rechazado');
        assert.equal(Object.keys(photoOrderStatusLabels).length, PHOTO_ORDER_STATUSES.length);
    });

    it('charges no commission when the money goes straight to the photographer', () => {
        assert.equal(photoOrderCommissionPercent('yape-direct', 10), 0);
        assert.equal(photoOrderCommissionPercent('simulated', 10), 10);
        assert.equal(photoOrderCommissionPercent('none', 0), 0);
    });
});
