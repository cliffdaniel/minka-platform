import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { isDraftPaymentProof, payerProofReading } from './payment-proof-drafts.js';
import type { StoredProofReading } from './payment-proof-drafts.js';

const stored = (overrides: Partial<StoredProofReading<string>>): StoredProofReading<string> => ({
    check: 'match',
    reasons: [],
    amount: 30,
    recipient: 'María L. Quispe H.',
    paidAt: '2026-12-22T15:00:00.000Z',
    readAt: '2026-12-22T15:01:00.000Z',
    operationNumber: '03456789',
    ...overrides,
});

describe('payment proof drafts', () => {
    it('is a draft only while the order waits for its payment with a screenshot', () => {
        assert.equal(isDraftPaymentProof({ status: 'pending_payment', hasProof: true }), true);
        assert.equal(isDraftPaymentProof({ status: 'pending_payment', hasProof: false }), false);
        assert.equal(isDraftPaymentProof({ status: 'in_review', hasProof: true }), false);
        assert.equal(isDraftPaymentProof({ status: 'rejected', hasProof: true }), false);
    });

    it('shows the payer every field checked when the reading matches', () => {
        assert.deepEqual(payerProofReading(stored({})), {
            readAt: '2026-12-22T15:01:00.000Z',
            check: 'match',
            amount: { value: 30, matches: true },
            recipient: { value: 'María L. Quispe H.', matches: true },
            paidAt: { value: '2026-12-22T15:00:00.000Z', recent: true },
            operationFound: true,
        });
    });

    it('marks what does not agree and what could not be checked', () => {
        const reading = payerProofReading(
            stored({
                check: 'review',
                reasons: ['amount_mismatch', 'recipient_unread', 'date_out_of_range'],
                amount: 25,
                operationNumber: null,
            }),
        );

        assert.deepEqual(reading.amount, { value: 25, matches: false });
        // The organizer has no Yape holder: the recipient was read but cannot be checked.
        assert.deepEqual(reading.recipient, { value: 'María L. Quispe H.', matches: null });
        assert.equal(reading.paidAt.recent, false);
        assert.equal(reading.operationFound, false);
    });

    it('never tells the payer why the screenshot looks repeated', () => {
        const reading = payerProofReading(
            stored({ check: 'review', reasons: ['image_reused', 'operation_reused'] }),
        );

        assert.equal(reading.amount.matches, true);
        assert.equal(JSON.stringify(reading).includes('reused'), false);
        assert.equal('securityCode' in reading, false);
    });

    it('leaves every field unchecked while the reading runs or when nothing was read', () => {
        const reading = payerProofReading(
            stored({
                check: null,
                amount: null,
                recipient: null,
                paidAt: null,
                readAt: null,
                operationNumber: null,
            }),
        );

        assert.equal(reading.readAt, null);
        assert.equal(reading.amount.matches, null);
        assert.equal(reading.recipient.matches, null);
        assert.equal(reading.paidAt.recent, null);
    });
});
