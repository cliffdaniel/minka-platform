import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
    isPaymentProofCheck,
    needsDoubleCheck,
    parsePaymentProofCheck,
    paymentProofCheckLabel,
} from './payment-proof-checks.js';

describe('payment proof checks', () => {
    it('asks for the extra tap unless it matches', () => {
        assert.equal(needsDoubleCheck('match'), false);
        assert.equal(needsDoubleCheck('review'), true);
        assert.equal(needsDoubleCheck('unreadable'), true);
        assert.equal(needsDoubleCheck(null), true);
    });

    it('reads the results from before block N as their English ones', () => {
        assert.equal(needsDoubleCheck('coincide'), false);
        assert.equal(needsDoubleCheck('revisar'), true);
        assert.equal(parsePaymentProofCheck('coincide'), 'match');
        assert.equal(parsePaymentProofCheck('revisar'), 'review');
        assert.equal(parsePaymentProofCheck('ilegible'), 'unreadable');
        assert.equal(parsePaymentProofCheck('match'), 'match');
        assert.equal(parsePaymentProofCheck('otra'), null);
        assert.equal(parsePaymentProofCheck('toString'), null);
        assert.equal(parsePaymentProofCheck(null), null);
        assert.equal(isPaymentProofCheck('coincide'), false);
        assert.equal(isPaymentProofCheck('unreadable'), true);
    });
});

describe('paymentProofCheckLabel', () => {
    it('labels the reading, the manual review and the reading in progress', () => {
        assert.equal(paymentProofCheckLabel('match', '2026-12-17T15:00:00Z'), 'Coincide');
        assert.equal(paymentProofCheckLabel('unreadable', new Date()), 'No se pudo leer');
        assert.equal(paymentProofCheckLabel('revisar', new Date()), 'Revisar');
        assert.equal(paymentProofCheckLabel(null, '2026-12-17T15:00:00Z'), 'Revisar a mano');
        assert.equal(paymentProofCheckLabel(null, null), 'Leyendo la captura…');
    });
});
