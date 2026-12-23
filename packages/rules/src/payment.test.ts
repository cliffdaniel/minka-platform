import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
    normalizeYape,
    PAYMENT_NOTE_MAX_LENGTH,
    paymentErrorMessages,
    paymentFieldError,
} from './payment.js';

describe('payment details', () => {
    it('takes the Yape number with the same rule as WhatsApp', () => {
        assert.equal(normalizeYape('987 654 321'), '+51987654321');
        assert.equal(normalizeYape('+51 987-654-321'), '+51987654321');
        assert.equal(normalizeYape('887654321'), null);
        assert.equal(paymentFieldError('yape', '12345'), paymentErrorMessages.yape);
        assert.equal(paymentFieldError('yape', ''), '');
    });

    it('limits the holder and the payment note', () => {
        assert.equal(paymentFieldError('yapeHolder', 'Ana Quispe'), '');

        assert.equal(
            paymentFieldError('yapeHolder', 'a'.repeat(121)),
            paymentErrorMessages.yapeHolder,
        );

        assert.equal(paymentFieldError('paymentNote', 'a'.repeat(PAYMENT_NOTE_MAX_LENGTH)), '');

        assert.equal(
            paymentFieldError('paymentNote', 'a'.repeat(PAYMENT_NOTE_MAX_LENGTH + 1)),
            paymentErrorMessages.paymentNote,
        );
    });
});
