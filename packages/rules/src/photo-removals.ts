/**
 * «Pedir que quiten esta foto» (Block E3): anyone can ask for a public photo to be removed. The
 * super administrator or the album's photographer hides it; only the super administrator dismisses
 * the request. A hidden photo can no longer be seen, sold, searched or downloaded, also in orders
 * that were already paid.
 */

import { BRAND_NAME } from './beta.js';
import { isEmailAddress } from './email-address.js';
import type { FormCheck } from './form-check.js';

/** Shortest reason a removal request can give, in characters. */
export const PHOTO_REMOVAL_REASON_MIN = 10;
export const PHOTO_REMOVAL_REASON_MAX = 1000;

export type PhotoRemovalStatus = 'pending' | 'hidden' | 'dismissed';

export const photoRemovalStatusLabels: Record<PhotoRemovalStatus, string> = {
    pending: 'Pendiente',
    hidden: 'Foto oculta',
    dismissed: 'Descartado',
};

/** Who reads a removal request's status: the super administrator or the album's photographer. */
export type PhotoRemovalAudience = 'photographer' | 'admin';

const removalStatusLabelsByAudience: Record<
    PhotoRemovalAudience,
    Record<PhotoRemovalStatus, string>
> = {
    admin: {
        pending: 'Esperando al fotógrafo',
        hidden: 'Foto retirada',
        dismissed: 'Descartado',
    },
    photographer: {
        pending: 'Por responder',
        hidden: 'Foto retirada',
        dismissed: 'Descartado',
    },
};

/**
 * The status labels each audience reads: a pending request waits for the photographer, so the
 * super administrator sees «Esperando al fotógrafo» and the photographer «Por responder».
 */
export const photoRemovalStatusLabelsFor = (
    audience: PhotoRemovalAudience,
): Record<PhotoRemovalStatus, string> => removalStatusLabelsByAudience[audience];

/** Hex characters of the id that make a request's visible code. */
const PHOTO_REMOVAL_CODE_LENGTH = 6;

/** The short visible code of a removal request, from its id: `R-1A2B3C`. */
export const photoRemovalCode = (requestId: string): string =>
    `R-${requestId.replaceAll('-', '').slice(0, PHOTO_REMOVAL_CODE_LENGTH).toUpperCase()}`;

export const photoRemovalMessages = {
    email: 'Escribe un correo válido: ahí te avisamos qué pasó con tu pedido.',
    reason: `Cuéntanos por qué quieres que la quitemos (de 10 a ${PHOTO_REMOVAL_REASON_MAX} caracteres).`,
    sent: `Recibimos tu pedido. Un administrador de ${BRAND_NAME} lo revisará y te escribirá a tu correo.`,
    notFound: 'Esta foto ya no está publicada.',
    notPending: 'Este pedido ya fue atendido.',
};

export interface PhotoRemovalInput {
    email: string;
    reason: string;
}

export const checkPhotoRemoval = (
    input: PhotoRemovalInput,
): FormCheck<PhotoRemovalInput, { email: string; reason: string }> => {
    const email = input.email.trim().toLowerCase();
    const reason = input.reason.trim().replaceAll(/[ \t]+/g, ' ');
    const errors: Partial<Record<keyof PhotoRemovalInput, string>> = {};

    if (!isEmailAddress(email)) {
        errors.email = photoRemovalMessages.email;
    }

    if (reason.length < PHOTO_REMOVAL_REASON_MIN || reason.length > PHOTO_REMOVAL_REASON_MAX) {
        errors.reason = photoRemovalMessages.reason;
    }

    return { errors, values: { email, reason } };
};

/** What the buyer sees for a photo that was removed after their order. */
export const removedPhotoLabel =
    'Esta foto se retiró a pedido de una persona y ya no se puede descargar.';
