/**
 * The organizer's payment details: how athletes pay them while Runkay does not take payments
 * online. All of them are optional. The API (validation and normalization) and the web and mobile
 * forms use them.
 */
import { contactErrorMessages, normalizeWhatsapp } from './contact.js';

export type PaymentField = 'yape' | 'yapeHolder' | 'paymentNote';

export const paymentFields: readonly PaymentField[] = ['yape', 'yapeHolder', 'paymentNote'];

/** Maximum length of the account holder and of the instructions note. */
export const PAYMENT_HOLDER_MAX_LENGTH = 120;
export const PAYMENT_NOTE_MAX_LENGTH = 500;

/** Yape number: the same rule as WhatsApp (Peruvian mobile). Stored as `+519XXXXXXXX`. */
export const normalizeYape = normalizeWhatsapp;

/** Error messages per field. The same in the API and in the forms. */
export const paymentErrorMessages: Record<PaymentField, string> = {
    yape: contactErrorMessages.whatsapp,
    yapeHolder: `Escribe el titular en ${PAYMENT_HOLDER_MAX_LENGTH} caracteres o menos.`,
    paymentNote: `Escribe las instrucciones en ${PAYMENT_NOTE_MAX_LENGTH} caracteres o menos.`,
};

const maxLength: Record<Exclude<PaymentField, 'yape'>, number> = {
    yapeHolder: PAYMENT_HOLDER_MAX_LENGTH,
    paymentNote: PAYMENT_NOTE_MAX_LENGTH,
};

/** The field's error message, or an empty string if it is valid or empty. */
export const paymentFieldError = (field: PaymentField, value: string): string => {
    const text = value.trim();

    if (!text) {
        return '';
    }

    if (field === 'yape') {
        return normalizeYape(text) ? '' : paymentErrorMessages.yape;
    }

    return text.length > maxLength[field] ? paymentErrorMessages[field] : '';
};

/** Field labels, as shown in the forms and in the history. */
export const paymentFieldLabels: Record<PaymentField, string> = {
    yape: 'Número de Yape',
    yapeHolder: 'Titular de la cuenta',
    paymentNote: 'Instrucciones de pago',
};
