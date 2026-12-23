import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
    checkPayout,
    ledgerBalance,
    parseSolesAmount,
    payoutMessages,
    payoutOccurredAt,
    photoOrderAmounts,
    solesAmount,
    subtractSoles,
} from './index.js';

describe('photo earnings', () => {
    it('adds the nets of the ledger without rounding errors', () => {
        const sale = photoOrderAmounts(10.1, 10);

        assert.equal(
            ledgerBalance([{ net: sale.photographer }, { net: '0.2' }, { net: -0.3 }]),
            8.99,
        );

        assert.equal(ledgerBalance([]), 0);
        assert.equal(subtractSoles(0.3, 0.1), 0.2);
    });

    it('always shows the cents, also for zero and negative amounts', () => {
        assert.equal(solesAmount(0), 'S/ 0.00');
        assert.equal(solesAmount('1234.5'), 'S/ 1234.50');
        assert.equal(solesAmount(-12.5), '-S/ 12.50');
    });

    it('reads amounts with dot or comma and up to two decimals', () => {
        assert.equal(parseSolesAmount('150'), 150);
        assert.equal(parseSolesAmount(' 150,5 '), 150.5);
        assert.equal(parseSolesAmount(0.01), 0.01);
        assert.equal(parseSolesAmount('0'), null);
        assert.equal(parseSolesAmount('-5'), null);
        assert.equal(parseSolesAmount('1.234'), null);
        assert.equal(parseSolesAmount('abc'), null);
        assert.equal(parseSolesAmount('99999999'), null);
    });
});

describe('payouts', () => {
    // December 9, 2026, 23:30 in Lima (already the 10th in UTC).
    const now = new Date('2026-12-10T04:30:00Z');

    const valid = {
        amount: '100.50',
        paidOn: '2026-12-09',
        reference: '  Transferencia   BCP 123 ',
    };

    it('accepts a payout up to the balance and normalizes its values', () => {
        const result = checkPayout(valid, { balance: 100.5, now });

        assert.deepEqual(result.errors, {});

        assert.deepEqual(result.values, {
            amount: 100.5,
            paidOn: '2026-12-09',
            reference: 'Transferencia BCP 123',
        });
    });

    it('refuses more than the balance, an empty balance and invalid amounts', () => {
        assert.equal(
            checkPayout(valid, { balance: 100.49, now }).errors.amount,
            payoutMessages.overBalance(100.49),
        );

        assert.equal(
            checkPayout(valid, { balance: 0, now }).errors.amount,
            payoutMessages.noBalance,
        );

        assert.equal(
            checkPayout({ ...valid, amount: '0' }, { balance: 50, now }).errors.amount,
            payoutMessages.amount,
        );
    });

    it('refuses a future day in Peru time, an impossible date and a short reference', () => {
        assert.equal(
            checkPayout({ ...valid, paidOn: '2026-12-10' }, { balance: 200, now }).errors.paidOn,
            payoutMessages.paidOn,
        );

        assert.equal(
            checkPayout({ ...valid, paidOn: '2026-02-30' }, { balance: 200, now }).errors.paidOn,
            payoutMessages.paidOn,
        );

        assert.equal(
            checkPayout({ ...valid, reference: ' x ' }, { balance: 200, now }).errors.reference,
            payoutMessages.reference,
        );
    });

    it('stores the payout at noon in Peru, inside its day and month', () => {
        assert.equal(payoutOccurredAt('2026-11-30').toISOString(), '2026-11-30T17:00:00.000Z');
    });
});
