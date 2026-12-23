import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
    canReviewPayment,
    canUploadPaymentProof,
    initialOrderStatus,
    normalizeOperationNumber,
    normalizeRejectionReason,
    orderTotal,
    registrationDisplayStatus,
    sniffPaymentProofType,
} from './registration-orders.js';

describe('registration orders', () => {
    it('starts free orders as paid and the rest pending', () => {
        assert.equal(initialOrderStatus(0), 'confirmed');
        assert.equal(initialOrderStatus(80), 'pending_payment');
    });

    it('accepts a proof only while the payment is pending or rejected', () => {
        assert.equal(canUploadPaymentProof('pending_payment'), true);
        assert.equal(canUploadPaymentProof('rejected'), true);
        assert.equal(canUploadPaymentProof('in_review'), false);
        assert.equal(canUploadPaymentProof('confirmed'), false);
        assert.equal(canReviewPayment('in_review'), true);
        assert.equal(canReviewPayment('pending_payment'), false);
    });

    it('sniffs the real image type', () => {
        assert.equal(
            sniffPaymentProofType(Uint8Array.from([0xff, 0xd8, 0xff, 0xe0])),
            'image/jpeg',
        );

        assert.equal(
            sniffPaymentProofType(
                Uint8Array.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
            ),
            'image/png',
        );

        assert.equal(
            sniffPaymentProofType(
                Uint8Array.from([0x52, 0x49, 0x46, 0x46, 0, 0, 0, 0, 0x57, 0x45, 0x42, 0x50]),
            ),
            'image/webp',
        );

        assert.equal(sniffPaymentProofType(Uint8Array.from([0x47, 0x49, 0x46, 0x38])), null);
    });

    it('normalizes the operation number and the rejection reason', () => {
        assert.equal(normalizeOperationNumber(' 123 456 '), '123456');
        assert.equal(normalizeOperationNumber(''), null);
        assert.equal(normalizeOperationNumber('12'), false);
        assert.equal(normalizeRejectionReason('  El monto no coincide  '), 'El monto no coincide');
        assert.equal(normalizeRejectionReason('no'), null);
    });

    it('adds totals in cents', () => {
        assert.equal(orderTotal([19.99, 4.35, 0.29]), 24.63);
        assert.equal(orderTotal([]), 0);
    });

    it('shows the payment review over a pending registration', () => {
        assert.equal(registrationDisplayStatus('pending', 'in_review'), 'in_review');
        assert.equal(registrationDisplayStatus('pending', 'rejected'), 'rejected');
        assert.equal(registrationDisplayStatus('pending', null), 'pending_payment');
        assert.equal(registrationDisplayStatus('confirmed', 'in_review'), 'confirmed');
        assert.equal(registrationDisplayStatus('cancelled', 'in_review'), 'cancelled');
    });
});
