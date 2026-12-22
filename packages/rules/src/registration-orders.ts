/**
 * Orden de inscripción: una o varias inscripciones (yo, mis hijos) que paga una cuenta, con un
 * total. En la demo se paga por Yape directo al organizador: quien paga sube la captura y el
 * organizador la confirma o la rechaza con un motivo.
 */

export type RegistrationOrderStatus =
    'pending_payment' | 'in_review' | 'confirmed' | 'rejected' | 'cancelled';

export const registrationOrderStatusLabels: Record<RegistrationOrderStatus, string> = {
    pending_payment: 'Pendiente de pago',
    in_review: 'Pago en revisión',
    confirmed: 'Confirmada',
    rejected: 'Pago rechazado',
    cancelled: 'Cancelada',
};

/** Una orden gratis queda pagada al instante; con total, espera la captura del pago. */
export const initialOrderStatus = (total: number): RegistrationOrderStatus =>
    total === 0 ? 'confirmed' : 'pending_payment';

/** ¿Se puede subir (o volver a subir) la captura? */
export const canUploadPaymentProof = (status: RegistrationOrderStatus) =>
    status === 'pending_payment' || status === 'rejected';

/** ¿El organizador puede revisar la orden? Solo con la captura subida. */
export const canReviewPayment = (status: RegistrationOrderStatus) => status === 'in_review';

export const PAYMENT_PROOF_MAX_BYTES = 5 * 1024 * 1024;
export const PAYMENT_PROOF_TYPES = ['image/jpeg', 'image/png', 'image/webp'] as const;
export type PaymentProofType = (typeof PAYMENT_PROOF_TYPES)[number];

export const isPaymentProofType = (value: unknown): value is PaymentProofType =>
    typeof value === 'string' && (PAYMENT_PROOF_TYPES as readonly string[]).includes(value);

/** Tipo real por los primeros bytes (no por la extensión ni por lo que diga el navegador). */
export const sniffPaymentProofType = (bytes: Uint8Array): PaymentProofType | null => {
    if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff)
        return 'image/jpeg';
    if (
        bytes.length >= 8 &&
        bytes[0] === 0x89 &&
        bytes[1] === 0x50 &&
        bytes[2] === 0x4e &&
        bytes[3] === 0x47
    )
        return 'image/png';
    if (
        bytes.length >= 12 &&
        bytes[0] === 0x52 &&
        bytes[1] === 0x49 &&
        bytes[2] === 0x46 &&
        bytes[3] === 0x46 &&
        bytes[8] === 0x57 &&
        bytes[9] === 0x45 &&
        bytes[10] === 0x42 &&
        bytes[11] === 0x50
    ) {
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

/** Número de operación opcional del Yape: sin espacios; `null` si está vacío; `false` si no es válido. */
export const normalizeOperationNumber = (
    value: string | null | undefined,
): string | null | false => {
    const text = (value ?? '').replace(/\s+/g, '');
    if (!text) return null;
    return /^[A-Za-z0-9-]{4,20}$/.test(text) ? text.toUpperCase() : false;
};

/** Motivo del rechazo: texto de 5 a 300 caracteres; `null` si no es válido. */
export const normalizeRejectionReason = (value: string | null | undefined) => {
    const text = (value ?? '').trim().replace(/\s+/g, ' ');
    return text.length >= 5 && text.length <= 300 ? text : null;
};

/** Total de la orden en soles, sumado en céntimos para no arrastrar decimales. */
export const orderTotal = (amounts: readonly number[]) =>
    amounts.reduce((total, amount) => total + Math.round(amount * 100), 0) / 100;

/** Lo que se muestra de una inscripción según el estado de su orden: «Pago en revisión» manda sobre «Pendiente». */
export const registrationDisplayStatus = (
    registrationStatus: 'pending' | 'confirmed' | 'cancelled' | string,
    orderStatus: RegistrationOrderStatus | null | undefined,
): RegistrationOrderStatus | 'cancelled' => {
    if (registrationStatus === 'cancelled') return 'cancelled';
    if (registrationStatus === 'confirmed') return 'confirmed';
    return orderStatus && orderStatus !== 'confirmed' && orderStatus !== 'cancelled'
        ? orderStatus
        : 'pending_payment';
};
