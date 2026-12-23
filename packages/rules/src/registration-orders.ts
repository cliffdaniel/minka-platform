/**
 * Registration order: one or more registrations (me, my children) paid by one account, with a
 * total. In the demo, payment goes by Yape directly to the organizer: the payer uploads the Yape
 * screenshot (payment proof) and the organizer confirms it or rejects it with a reason.
 */
import { BYTES_PER_MEGABYTE } from './file-sizes.js';
import { isJpeg, isWebp, looksLikePng } from './image-signatures.js';
import { sumSoles } from './metrics.js';

/** Heaviest payment capture, in megabytes. */
const PAYMENT_PROOF_MAX_MEGABYTES = 5;

/** Shortest and longest rejection reason, in characters. */
const REJECTION_REASON_MIN_LENGTH = 5;
const REJECTION_REASON_MAX_LENGTH = 300;

export type RegistrationOrderStatus =
    'pending_payment' | 'in_review' | 'confirmed' | 'rejected' | 'cancelled';

export const registrationOrderStatusLabels: Record<RegistrationOrderStatus, string> = {
    pending_payment: 'Pendiente de pago',
    in_review: 'Pago en revisión',
    confirmed: 'Confirmada',
    rejected: 'Pago rechazado',
    cancelled: 'Cancelada',
};

/** A free order is paid at once; with a total, it waits for the payment screenshot. */
export const initialOrderStatus = (total: number): RegistrationOrderStatus =>
    total === 0 ? 'confirmed' : 'pending_payment';

/** Can the screenshot be uploaded (or uploaded again)? */
export const canUploadPaymentProof = (status: RegistrationOrderStatus): boolean =>
    status === 'pending_payment' || status === 'rejected';

/** Can the organizer review the order? Only once the screenshot is uploaded. */
export const canReviewPayment = (status: RegistrationOrderStatus): boolean =>
    status === 'in_review';

export const PAYMENT_PROOF_MAX_BYTES = PAYMENT_PROOF_MAX_MEGABYTES * BYTES_PER_MEGABYTE;
export const PAYMENT_PROOF_TYPES = ['image/jpeg', 'image/png', 'image/webp'] as const;
export type PaymentProofType = (typeof PAYMENT_PROOF_TYPES)[number];

export const isPaymentProofType = (value: unknown): value is PaymentProofType =>
    typeof value === 'string' && (PAYMENT_PROOF_TYPES as readonly string[]).includes(value);

/** The real type from the first bytes (not from the extension or from what the browser says). */
export const sniffPaymentProofType = (bytes: Uint8Array): PaymentProofType | null => {
    if (isJpeg(bytes)) {
        return 'image/jpeg';
    }

    if (looksLikePng(bytes)) {
        return 'image/png';
    }

    if (isWebp(bytes)) {
        return 'image/webp';
    }

    return null;
};

export const paymentProofMessages = {
    missing: 'Sube la captura del pago.',
    type: 'La captura debe ser una imagen JPEG, PNG o WebP.',
    size: 'La captura pesa más de 5 MB. Recórtala o envía una de menor tamaño.',
    operation: 'El número de operación tiene de 4 a 20 letras o dígitos.',
    status: 'Esta orden ya no espera una captura de pago.',
    reason: 'Escribe el motivo del rechazo (de 5 a 300 caracteres) para que la persona sepa qué corregir.',
    review: 'Solo se revisa una orden con la captura subida.',
} as const;

/** Optional Yape operation number: without spaces; `null` if empty; `false` if it is not valid. */
export const normalizeOperationNumber = (
    value: string | null | undefined,
): string | null | false => {
    const text = (value ?? '').replaceAll(/\s+/g, '');

    if (!text) {
        return null;
    }

    return /^[A-Za-z0-9-]{4,20}$/.test(text) ? text.toUpperCase() : false;
};

/** Rejection reason: text of 5 to 300 characters; `null` if it is not valid. */
export const normalizeRejectionReason = (value: string | null | undefined): string | null => {
    const text = (value ?? '').trim().replaceAll(/\s+/g, ' ');

    return text.length >= REJECTION_REASON_MIN_LENGTH && text.length <= REJECTION_REASON_MAX_LENGTH
        ? text
        : null;
};

/** The order total in soles, added in céntimos so no decimal errors carry over. */
export const orderTotal = (amounts: readonly number[]): number => sumSoles(amounts);

/**
 * What is shown for a registration based on its order's status: «Pago en revisión» takes
 * precedence over «Pendiente». `registrationStatus` is the registration's `RegistrationStatus`
 * (`pending`, `confirmed` or `cancelled`); any other text counts as pending.
 */
export const registrationDisplayStatus = (
    registrationStatus: string,
    orderStatus: RegistrationOrderStatus | null | undefined,
): RegistrationOrderStatus | 'cancelled' => {
    if (registrationStatus === 'cancelled') {
        return 'cancelled';
    }

    if (registrationStatus === 'confirmed') {
        return 'confirmed';
    }

    return orderStatus && orderStatus !== 'confirmed' && orderStatus !== 'cancelled'
        ? orderStatus
        : 'pending_payment';
};
