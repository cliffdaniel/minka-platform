/**
 * The result of the automatic reading of a Yape screenshot (`checkPaymentProof` in
 * `payment-proofs.ts`), its labels and the extra step it asks for before a payment is confirmed.
 */

/**
 * The result of a reading: `match` when everything was checked with no reasons, `review` when
 * something needs a look, `unreadable` when nothing useful was read.
 */
export type PaymentProofCheck = 'match' | 'review' | 'unreadable';

/**
 * A result stored and sent before block N of the web redesign (December 2026). Rows are migrated,
 * but readers accept it until January 21, 2027, for rows written by an API that was still running
 * during a deploy and for old clients.
 */
export type LegacyPaymentProofCheck = 'coincide' | 'revisar' | 'ilegible';

/** The English result of each legacy one. */
export const LEGACY_PAYMENT_PROOF_CHECKS: Readonly<
    Record<LegacyPaymentProofCheck, PaymentProofCheck>
> = {
    coincide: 'match',
    revisar: 'review',
    ilegible: 'unreadable',
};

export const paymentProofCheckLabels: Record<PaymentProofCheck, string> = {
    match: 'Coincide',
    review: 'Revisar',
    unreadable: 'No se pudo leer',
};

const paymentProofChecks = Object.keys(paymentProofCheckLabels) as PaymentProofCheck[];

export const isPaymentProofCheck = (value: unknown): value is PaymentProofCheck =>
    typeof value === 'string' && (paymentProofChecks as string[]).includes(value);

export const isLegacyPaymentProofCheck = (value: unknown): value is LegacyPaymentProofCheck =>
    typeof value === 'string' && Object.hasOwn(LEGACY_PAYMENT_PROOF_CHECKS, value);

/** The result of a stored row or an API answer, in English; `null` if it is none of them. */
export const parsePaymentProofCheck = (value: unknown): PaymentProofCheck | null => {
    if (isPaymentProofCheck(value)) {
        return value;
    }

    return isLegacyPaymentProofCheck(value) ? LEGACY_PAYMENT_PROOF_CHECKS[value] : null;
};

/** No reading (the reader is off or failed): it is left for manual review. */
export const PAYMENT_PROOF_MANUAL_LABEL = 'Revisar a mano';

/** The screenshot was uploaded and the reading has not finished yet. */
export const PAYMENT_PROOF_READING_LABEL = 'Leyendo la captura…';

/**
 * The label of an order with a screenshot, according to its reading (a legacy result reads as its
 * English one).
 */
export const paymentProofCheckLabel = (
    check: PaymentProofCheck | LegacyPaymentProofCheck | null,
    readAt: string | Date | null,
): string => {
    const known = parsePaymentProofCheck(check);

    if (known) {
        return paymentProofCheckLabels[known];
    }

    return readAt ? PAYMENT_PROOF_MANUAL_LABEL : PAYMENT_PROOF_READING_LABEL;
};

/**
 * Does confirming ask for the extra step? Yes if it does not match, if it was not read or if the
 * reading has not finished.
 */
export const needsDoubleCheck = (
    check: PaymentProofCheck | LegacyPaymentProofCheck | null | undefined,
): boolean => parsePaymentProofCheck(check) !== 'match';
