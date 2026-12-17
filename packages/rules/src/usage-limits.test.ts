import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { phoneSignInMessages } from './phone-sign-in';
import {
    costLabel,
    DEFAULT_PHONE_CODE_COST_PEN,
    DEFAULT_PHONE_CODE_DAILY_LIMIT,
    estimatedCost,
    phoneCodeCostPen,
    phoneCodeDailyLimit,
    phoneCodeLimitAlert,
    phoneCodeQuotaLeft,
    positiveIntegerProblem,
    unitCostProblem,
    usageDay,
    usageMonth,
} from './usage-limits';

describe('phone code daily limit', () => {
    it('allows 300 codes a day for all of Minka unless the environment says otherwise', () => {
        assert.equal(DEFAULT_PHONE_CODE_DAILY_LIMIT, 300);
        assert.equal(phoneCodeDailyLimit({}), 300);
        assert.equal(phoneCodeDailyLimit({ MINKA_PHONE_CODE_DAILY_LIMIT: '50' }), 50);
        assert.equal(phoneCodeDailyLimit({ MINKA_PHONE_CODE_DAILY_LIMIT: '0' }), 300);
        assert.equal(phoneCodeDailyLimit({ MINKA_PHONE_CODE_DAILY_LIMIT: 'mil' }), 300);
        assert.equal(positiveIntegerProblem('MINKA_PHONE_CODE_DAILY_LIMIT', '-3')?.includes('entero'), true);
        assert.equal(positiveIntegerProblem('MINKA_PHONE_CODE_DAILY_LIMIT', undefined), null);
    });

    it('stops at the limit, not one code later', () => {
        assert.equal(phoneCodeQuotaLeft(299, 300), true);
        assert.equal(phoneCodeQuotaLeft(300, 300), false);
        assert.equal(phoneCodeQuotaLeft(301, 300), false);
    });

    it('tells the person to use their email or Google and warns the admin', () => {
        assert.equal(phoneSignInMessages.daily_limit, 'Por hoy no podemos enviar más códigos; entra con tu correo o con Google.');
        const alert = phoneCodeLimitAlert(300, '2026-12-17');
        assert.match(alert.body, /300 códigos/);
        assert.match(alert.body, /MINKA_PHONE_CODE_DAILY_LIMIT/);
    });

    it('counts the day and the month in Lima time', () => {
        // 03:00 UTC del 18 es todavía el 17 en Lima.
        assert.equal(usageDay(new Date('2026-12-18T03:00:00Z')), '2026-12-17');
        assert.equal(usageMonth(new Date('2027-01-01T04:59:00Z')), '2026-12');
    });
});

describe('estimated cost', () => {
    it('uses S/ 0.10 per code unless the environment says otherwise', () => {
        assert.equal(DEFAULT_PHONE_CODE_COST_PEN, 0.1);
        assert.equal(phoneCodeCostPen({}), 0.1);
        assert.equal(phoneCodeCostPen({ MINKA_PHONE_CODE_COST_PEN: '0.12' }), 0.12);
        assert.equal(phoneCodeCostPen({ MINKA_PHONE_CODE_COST_PEN: '0,08' }), 0.08);
        assert.equal(phoneCodeCostPen({ MINKA_PHONE_CODE_COST_PEN: 'diez' }), 0.1);
        assert.equal(unitCostProblem('MINKA_PHONE_CODE_COST_PEN', 'diez')?.includes('MINKA_PHONE_CODE_COST_PEN'), true);
    });

    it('rounds to the cent and writes it the Peruvian way', () => {
        assert.equal(estimatedCost(123, 0.1), 12.3);
        assert.equal(estimatedCost(5000, 0.001), 5);
        assert.equal(estimatedCost(7, 0.0015), 0.01);
        assert.equal(costLabel(12.3, 'PEN'), 'S/ 12,30');
        assert.equal(costLabel(5, 'USD'), 'US$ 5,00');
    });
});
