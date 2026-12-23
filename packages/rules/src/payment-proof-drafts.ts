/**
 * The payment screenshot in two phases (web redesign, block G): the payer uploads it as a draft,
 * sees what was read from it (a reduced reading: each field checked or not) and then sends it to
 * the organizer. A draft is an order still `pending_payment` with a stored screenshot: the
 * organizer does not see it, and the one-step upload of older clients keeps working.
 */
import type { PaymentProofCheck } from './payment-proof-checks.js';
import type { PaymentProofReason } from './payment-proofs.js';
import type { RegistrationOrderStatus } from './registration-orders.js';

/**
 * Whether the order holds a draft screenshot: uploaded and read, not sent to the organizer yet.
 * `hasProof` is what the API answers the payer.
 */
export const isDraftPaymentProof = (order: {
    status: RegistrationOrderStatus;
    hasProof: boolean;
}): boolean => order.status === 'pending_payment' && order.hasProof;

/** Why a draft screenshot cannot be sent. */
export const paymentProofDraftMessages = {
    missing: 'Sube la captura antes de enviarla.',
} as const;

/**
 * What the payer sees of the reading of their own screenshot. `value` is what was read (`null`:
 * not read); `matches` and `recent` say whether it agrees with the order (`null`: it could not be
 * checked, for example because it was not read or the organizer has no Yape holder in their
 * profile). It never carries the security code, nor whether the image or the operation number was
 * used in another order: those stay with the organizer's reading.
 */
export interface PayerProofReading<Time = string> {
    /** When the reading finished; `null` while it runs. The other fields mean nothing until then. */
    readAt: Time | null;
    /** `match`, `review` or `unreadable`; `null` without a reading (the organizer reviews it). */
    check: PaymentProofCheck | null;
    /** The amount in soles, compared with the order's total. */
    amount: { value: number | null; matches: boolean | null };
    /** The recipient as Yape shows it, compared with the organizer's Yape holder. */
    recipient: { value: string | null; matches: boolean | null };
    /** The payment's date and time, after the order and within 72 hours of it. */
    paidAt: { value: Time | null; recent: boolean | null };
    /** An operation number is known (read from the screenshot or typed by the payer). */
    operationFound: boolean;
}

/** The stored reading of a screenshot, as the API keeps it. */
export interface StoredProofReading<Time> {
    check: PaymentProofCheck | null;
    reasons: readonly PaymentProofReason[];
    amount: number | null;
    recipient: string | null;
    paidAt: Time | null;
    readAt: Time | null;
    operationNumber: string | null;
}

/** The reasons that say a read field does not agree, or that it could not be checked. */
interface FieldReasons {
    failing: PaymentProofReason;
    unchecked?: PaymentProofReason;
}

/** `null` when nothing was read (or it could not be checked), else whether it agrees. */
const agrees = (
    value: unknown,
    reasons: readonly PaymentProofReason[],
    { failing, unchecked }: FieldReasons,
): boolean | null => {
    if (value === null || (unchecked && reasons.includes(unchecked))) {
        return null;
    }

    return !reasons.includes(failing);
};

/** The payer's reduced view of a stored reading. */
export const payerProofReading = <Time>(
    stored: StoredProofReading<Time>,
): PayerProofReading<Time> => {
    const { reasons } = stored;

    return {
        readAt: stored.readAt,
        check: stored.check,
        amount: {
            value: stored.amount,
            matches: agrees(stored.amount, reasons, { failing: 'amount_mismatch' }),
        },
        recipient: {
            value: stored.recipient,
            matches: agrees(stored.recipient, reasons, {
                failing: 'recipient_mismatch',
                unchecked: 'recipient_unread',
            }),
        },
        paidAt: {
            value: stored.paidAt,
            recent: agrees(stored.paidAt, reasons, { failing: 'date_out_of_range' }),
        },
        operationFound: stored.operationNumber !== null,
    };
};
