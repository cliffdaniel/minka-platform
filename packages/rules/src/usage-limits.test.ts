import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { phoneSignInMessages } from './phone-sign-in.js';
import {
    costLabel,
    DEFAULT_FACE_IMAGE_COST_USD,
    DEFAULT_FACE_IMAGE_MONTHLY_LIMIT,
    DEFAULT_PHONE_CODE_COST_PEN,
    DEFAULT_PHONE_CODE_DAILY_LIMIT,
    estimatedCost,
    faceImageAlertsCrossed,
    faceImageCostUsd,
    faceImageLimitAlert,
    faceImageMonthlyLimit,
    faceImagesLeft,
    phoneCodeCostPen,
    phoneCodeDailyLimit,
    phoneCodeLimitAlert,
    phoneCodeQuotaLeft,
    positiveIntegerProblem,
    unitCostProblem,
    usageDay,
    usageMonth,
} from './usage-limits.js';

describe('phone code daily limit', () => {
    it('allows 300 codes a day for all of Runkay unless the environment says otherwise', () => {
        assert.equal(DEFAULT_PHONE_CODE_DAILY_LIMIT, 300);
        assert.equal(phoneCodeDailyLimit({}), 300);
        assert.equal(phoneCodeDailyLimit({ RUNKAY_PHONE_CODE_DAILY_LIMIT: '50' }), 50);
        assert.equal(phoneCodeDailyLimit({ RUNKAY_PHONE_CODE_DAILY_LIMIT: '0' }), 300);
        assert.equal(phoneCodeDailyLimit({ RUNKAY_PHONE_CODE_DAILY_LIMIT: 'mil' }), 300);

        assert.equal(
            positiveIntegerProblem('RUNKAY_PHONE_CODE_DAILY_LIMIT', '-3')?.includes('entero'),
            true,
        );

        assert.equal(positiveIntegerProblem('RUNKAY_PHONE_CODE_DAILY_LIMIT', undefined), null);
    });

    it('stops at the limit, not one code later', () => {
        assert.equal(phoneCodeQuotaLeft(299, 300), true);
        assert.equal(phoneCodeQuotaLeft(300, 300), false);
        assert.equal(phoneCodeQuotaLeft(301, 300), false);
    });

    it('tells the person to use their email or Google and warns the admin', () => {
        assert.equal(
            phoneSignInMessages.daily_limit,
            'Por hoy no podemos enviar más códigos; entra con tu correo o con Google.',
        );

        const alert = phoneCodeLimitAlert(300, '2026-12-17');

        assert.match(alert.body, /300 códigos/);
        assert.match(alert.body, /RUNKAY_PHONE_CODE_DAILY_LIMIT/);
    });

    it('counts the day and the month in Lima time', () => {
        // 03:00 UTC on the 18th is still the 17th in Lima.
        assert.equal(usageDay(new Date('2026-12-18T03:00:00Z')), '2026-12-17');
        assert.equal(usageMonth(new Date('2027-01-01T04:59:00Z')), '2026-12');
    });
});

describe('estimated cost', () => {
    it('uses S/ 0.10 per code unless the environment says otherwise', () => {
        assert.equal(DEFAULT_PHONE_CODE_COST_PEN, 0.1);
        assert.equal(phoneCodeCostPen({}), 0.1);
        assert.equal(phoneCodeCostPen({ RUNKAY_PHONE_CODE_COST_PEN: '0.12' }), 0.12);
        assert.equal(phoneCodeCostPen({ RUNKAY_PHONE_CODE_COST_PEN: '0,08' }), 0.08);
        assert.equal(phoneCodeCostPen({ RUNKAY_PHONE_CODE_COST_PEN: 'diez' }), 0.1);

        assert.equal(
            unitCostProblem('RUNKAY_PHONE_CODE_COST_PEN', 'diez')?.includes(
                'RUNKAY_PHONE_CODE_COST_PEN',
            ),
            true,
        );
    });

    it('rounds to the cent and writes it the Peruvian way', () => {
        assert.equal(estimatedCost(123, 0.1), 12.3);
        assert.equal(estimatedCost(5000, 0.001), 5);
        assert.equal(estimatedCost(7, 0.0015), 0.01);
        assert.equal(costLabel(12.3, 'PEN'), 'S/ 12,30');
        assert.equal(costLabel(5, 'USD'), 'US$ 5,00');
    });
});

describe('selfie search monthly image limit', () => {
    it('allows 5000 images a calendar month (photos analyzed plus searches) unless the environment says otherwise', () => {
        assert.equal(DEFAULT_FACE_IMAGE_MONTHLY_LIMIT, 5000);
        assert.equal(faceImageMonthlyLimit({}), 5000);
        assert.equal(faceImageMonthlyLimit({ RUNKAY_FACE_MONTHLY_IMAGE_LIMIT: '20000' }), 20000);
        assert.equal(faceImageMonthlyLimit({ RUNKAY_FACE_MONTHLY_IMAGE_LIMIT: '0' }), 5000);
        assert.equal(faceImageMonthlyLimit({ RUNKAY_FACE_MONTHLY_IMAGE_LIMIT: 'mucho' }), 5000);

        assert.equal(
            positiveIntegerProblem('RUNKAY_FACE_MONTHLY_IMAGE_LIMIT', '-1'),
            'RUNKAY_FACE_MONTHLY_IMAGE_LIMIT: debe ser un número entero mayor que cero.',
        );
    });

    it('estimates 0.001 US dollars per image', () => {
        assert.equal(DEFAULT_FACE_IMAGE_COST_USD, 0.001);
        assert.equal(faceImageCostUsd({}), 0.001);
        assert.equal(faceImageCostUsd({ RUNKAY_FACE_COST_USD: '0.0008' }), 0.0008);
        assert.equal(estimatedCost(5000, faceImageCostUsd({})), 5);
        assert.equal(costLabel(estimatedCost(1234, 0.001), 'USD'), 'US$ 1,23');
    });

    it('counts the images left and never below zero', () => {
        assert.equal(faceImagesLeft(4990, 5000), 10);
        assert.equal(faceImagesLeft(5000, 5000), 0);
        assert.equal(faceImagesLeft(5003, 5000), 0);
    });

    it('warns at 80 % and at the limit, only when the usage crosses them', () => {
        assert.deepEqual(faceImageAlertsCrossed(3999, 4000, 5000), [80]);
        assert.deepEqual(faceImageAlertsCrossed(4000, 4001, 5000), []);
        assert.deepEqual(faceImageAlertsCrossed(4999, 5000, 5000), [100]);
        assert.deepEqual(faceImageAlertsCrossed(3990, 5000, 5000), [80, 100]);
        assert.deepEqual(faceImageAlertsCrossed(2, 4, 5), [80]);
        assert.deepEqual(faceImageAlertsCrossed(0, 3, 4), []);
    });

    it('keys each warning by month so it goes out once a month', () => {
        const warning = faceImageLimitAlert(80, 5000, '2026-12');

        assert.equal(warning.key, 'face-images-80:2026-12');
        assert.match(warning.body, /4000 de las 5000 imágenes/);
        const limit = faceImageLimitAlert(100, 5000, '2027-01');

        assert.equal(limit.key, 'face-images-limit:2027-01');
        assert.match(limit.body, /búsqueda por dorsal siguen igual/);
    });
});
