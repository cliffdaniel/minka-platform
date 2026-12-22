/**
 * Datos de cobro del organizador: cómo le pagan los deportistas mientras Runkay no cobra en línea.
 * Todos son opcionales. Los usan la API (validación y normalización) y los formularios de web y
 * mobile.
 */
import { contactErrorMessages, normalizeWhatsapp } from './contact';

export type PaymentField = 'yape' | 'yapeHolder' | 'paymentNote';

export const paymentFields: readonly PaymentField[] = ['yape', 'yapeHolder', 'paymentNote'];

/** Largo máximo del titular y de la nota de instrucciones. */
export const PAYMENT_HOLDER_MAX_LENGTH = 120;
export const PAYMENT_NOTE_MAX_LENGTH = 500;

/** Número de Yape: la misma regla que WhatsApp (celular peruano). Se guarda como `+519XXXXXXXX`. */
export const normalizeYape = normalizeWhatsapp;

/** Mensajes de error por campo. Los mismos en la API y en los formularios. */
export const paymentErrorMessages: Record<PaymentField, string> = {
    yape: contactErrorMessages.whatsapp,
    yapeHolder: `Escribe el titular en ${PAYMENT_HOLDER_MAX_LENGTH} caracteres o menos.`,
    paymentNote: `Escribe las instrucciones en ${PAYMENT_NOTE_MAX_LENGTH} caracteres o menos.`,
};

const maxLength: Record<Exclude<PaymentField, 'yape'>, number> = {
    yapeHolder: PAYMENT_HOLDER_MAX_LENGTH,
    paymentNote: PAYMENT_NOTE_MAX_LENGTH,
};

/** Mensaje de error del campo, o cadena vacía si está bien o vacío. */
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

/** Etiquetas de los campos, como se muestran en los formularios y en el historial. */
export const paymentFieldLabels: Record<PaymentField, string> = {
    yape: 'Número de Yape',
    yapeHolder: 'Titular de la cuenta',
    paymentNote: 'Instrucciones de pago',
};
