/**
 * Venta de fotos de eventos: dorsales etiquetados en cada foto, el carrito, el pedido con su comisión
 * y las descargas de la original. Las aplican la API (que decide y guarda) y la web (que muestra el
 * total antes de pedir y avisa los errores).
 */
import { BRAND_NAME } from './beta';
import { isEmailAddress } from './email-address';
import { readEnv } from './env';
import type { FormCheck } from './form-check';
import { fromCents, toCents } from './metrics';
import { PERCENT } from './units';

/** A commission is kept in basis points: hundredths of a percent. */
const BASIS_POINTS_PER_PERCENT = 100;
const BASIS_POINTS_PER_WHOLE = PERCENT * BASIS_POINTS_PER_PERCENT;

/** Letters of the order id that make its short code. */
const PHOTO_ORDER_CODE_LENGTH = 8;

/** Shortest and longest buyer name, in characters. */
const PHOTO_BUYER_NAME_MIN_LENGTH = 2;
const PHOTO_BUYER_NAME_MAX_LENGTH = 120;

// ── Dorsales ───────────────────────────────────────────────────────────────────────────────────

/** Largo máximo de un dorsal: números y, a veces, letras (por ejemplo «A123»). */
export const BIB_MAX_LENGTH = 8;

/** Cuántos dorsales puede tener una foto. */
export const BIBS_PER_PHOTO_MAX = 20;

/** `suggested`: lo leyó la plataforma y espera revisión; `confirmed`: lo puso o confirmó el fotógrafo. */
export type BibSource = 'suggested' | 'confirmed';

export const bibSourceLabels: Record<BibSource, string> = {
    suggested: 'Sugerido',
    confirmed: 'Confirmado',
};

/** El dorsal en mayúsculas, sin espacios, «#» ni ceros a la izquierda; `null` si no es un dorsal. */
export const normalizeBib = (value: string): string | null => {
    const bib = value.trim().toUpperCase().replace(/^#/, '').replaceAll(/\s+/g, '');

    if (!/^[0-9A-Z]+$/.test(bib) || !/\d/.test(bib)) {
        return null;
    }

    const trimmed = /^\d+$/.test(bib) ? bib.replace(/^0+(?=\d)/, '') : bib;

    return trimmed.length <= BIB_MAX_LENGTH ? trimmed : null;
};

export const bibMessages = {
    invalid: `Escribe dorsales de hasta ${BIB_MAX_LENGTH} números o letras, separados por comas o espacios.`,
    tooMany: `Una foto puede tener hasta ${BIBS_PER_PHOTO_MAX} dorsales.`,
    search: 'Escribe un número de dorsal, por ejemplo 1234.',
};

/**
 * Lee la lista de dorsales que escribe el fotógrafo («123, 456 789»): sin repetidos y en el orden en
 * que se escribieron. `error` si alguno no es un dorsal o son demasiados.
 */
export const parseBibs = (text: string): { bibs: string[] } | { error: string } => {
    const parts = text.split(/[\s,;]+/).filter(Boolean);
    const bibs: string[] = [];

    for (const part of parts) {
        const bib = normalizeBib(part);

        if (!bib) {
            return { error: bibMessages.invalid };
        }

        if (!bibs.includes(bib)) {
            bibs.push(bib);
        }
    }

    return bibs.length > BIBS_PER_PHOTO_MAX ? { error: bibMessages.tooMany } : { bibs };
};

// ── Comisión y montos ──────────────────────────────────────────────────────────────────────────

/**
 * Comisión de Runkay por defecto, en porcentaje. El dueño decidió el 17 de diciembre de 2026 que
 * Runkay no cobra comisión por ahora; la variable de entorno la cambia en el futuro. Cada pedido
 * guarda el porcentaje del día en que se hizo.
 */
export const DEFAULT_PHOTO_COMMISSION_PERCENT = 0;

/** Variable de entorno que cambia la comisión (de 0 a 100, hasta dos decimales). */
export const PHOTO_COMMISSION_ENV = 'RUNKAY_PHOTO_COMMISSION_PERCENT';

/** La comisión del entorno, o la de por defecto si falta o no es un porcentaje válido. */
export const photoCommissionPercent = (env: Record<string, string | undefined>): number => {
    const text = readEnv(env, PHOTO_COMMISSION_ENV)?.trim();

    if (!text || !/^\d{1,3}(\.\d{1,2})?$/.test(text)) {
        return DEFAULT_PHOTO_COMMISSION_PERCENT;
    }

    const percent = Number(text);

    return percent <= PERCENT ? percent : DEFAULT_PHOTO_COMMISSION_PERCENT;
};

/** ¿El valor del entorno es una comisión válida? Para avisar al arrancar en producción. */
export const photoCommissionProblem = (value: string | undefined): string | null => {
    const text = value?.trim();

    if (!text) {
        return null;
    }

    return /^\d{1,3}(\.\d{1,2})?$/.test(text) && Number(text) <= PERCENT
        ? null
        : `${PHOTO_COMMISSION_ENV}: debe ser un porcentaje de 0 a 100 con hasta dos decimales.`;
};

/**
 * Lo que se le dice al fotógrafo sobre la comisión vigente. Con 0 %, que recibe todo; con otro
 * porcentaje, cuánto se descuenta.
 */
export const photoCommissionNotice = (percent: number): string =>
    percent === 0
        ? `${BRAND_NAME} no cobra comisión: recibes el 100 % de cada venta.`
        : `${BRAND_NAME} cobra una comisión del ${String(percent).replace('.', ',')} % de cada venta; recibes el resto.`;

/**
 * Lo que paga el comprador, lo que retiene Runkay y lo que queda para el fotógrafo. La comisión se
 * redondea al céntimo (medio céntimo hacia arriba) y el fotógrafo recibe el resto: las dos partes
 * siempre suman el total.
 */
export const photoOrderAmounts = (
    total: number,
    commissionPercent: number,
): { total: number; commission: number; photographer: number } => {
    const totalCents = toCents(total);
    const commissionBasisPoints = Math.round(commissionPercent * BASIS_POINTS_PER_PERCENT);

    const commissionCents = Math.round(
        (totalCents * commissionBasisPoints) / BASIS_POINTS_PER_WHOLE,
    );

    return {
        total: fromCents(totalCents),
        commission: fromCents(commissionCents),
        photographer: fromCents(totalCents - commissionCents),
    };
};

/** `photos`: fotos sueltas elegidas; `package`: «todas mis fotos» de un dorsal en el álbum. */
export type PhotoOrderKind = 'photos' | 'package';

/** Total del carrito en soles: la suma de las fotos sueltas o el precio del paquete. */
export const cartTotal = (
    cart:
        | { kind: 'photos'; count: number; pricePerPhoto: number }
        | { kind: 'package'; packagePrice: number },
): number =>
    cart.kind === 'package'
        ? fromCents(toCents(cart.packagePrice))
        : fromCents(cart.count * toCents(cart.pricePerPhoto));

/** ¿Conviene el paquete? Cuando cuesta menos que comprar esas fotos sueltas. */
export const packageSaves = (
    album: { pricePerPhoto: number; packagePrice: number | null },
    photos: number,
): boolean =>
    album.packagePrice !== null &&
    photos > 0 &&
    toCents(album.packagePrice) < photos * toCents(album.pricePerPhoto);

/** Cuántas fotos sueltas caben en un pedido. */
export const PHOTO_ORDER_MAX_PHOTOS = 200;

// ── Pedido ─────────────────────────────────────────────────────────────────────────────────────

/**
 * `pending`: espera el pago. Con Yape directo, `in_review` cuando el comprador sube la captura y
 * `rejected` si el fotógrafo no la confirma (se puede subir otra). `paid` habilita las descargas.
 */
export type PhotoOrderStatus = 'pending' | 'in_review' | 'rejected' | 'paid' | 'cancelled';

export const PHOTO_ORDER_STATUSES: readonly PhotoOrderStatus[] = [
    'pending',
    'in_review',
    'rejected',
    'paid',
    'cancelled',
];

export const photoOrderStatusLabels: Record<PhotoOrderStatus, string> = {
    pending: 'Pendiente',
    in_review: 'Pago en revisión',
    rejected: 'Pago rechazado',
    paid: 'Pagado',
    cancelled: 'Cancelado',
};

/**
 * Cobro de un pedido. `yape-direct`: el comprador paga al Yape del fotógrafo y el fotógrafo confirma
 * (Runkay no recibe el dinero, así que no hay comisión). `simulated`: solo fuera de producción, el
 * super administrador lo marca pagado. `none`: pedidos anteriores, sin cobro.
 */
export type PhotoPaymentProvider = 'yape-direct' | 'simulated' | 'none';

/** Lo que ve el comprador cuando el fotógrafo todavía no puede recibir pagos (no tiene Yape). */
export const PHOTO_SALES_SOON = 'Pronto podrás comprar estas fotos';

/** ¿El comprador puede subir (o volver a subir) la captura del Yape? */
export const canUploadPhotoPaymentProof = (status: PhotoOrderStatus): boolean =>
    status === 'pending' || status === 'rejected';

/** ¿El fotógrafo puede confirmar o rechazar el pago? Solo con la captura subida. */
export const canReviewPhotoPayment = (status: PhotoOrderStatus): boolean => status === 'in_review';

/** Comisión de Runkay de un pedido: con Yape directo el dinero no pasa por Runkay, así que es 0. */
export const photoOrderCommissionPercent = (
    provider: PhotoPaymentProvider,
    configured: number,
): number => (provider === 'yape-direct' ? 0 : configured);

/** Código corto para mostrar y buscar un pedido: las primeras letras de su id. */
export const photoOrderCode = (orderId: string): string =>
    `F-${orderId.replaceAll('-', '').slice(0, PHOTO_ORDER_CODE_LENGTH).toUpperCase()}`;

export interface PhotoBuyerInput {
    name: string;
    email: string;
}

export const photoBuyerMessages = {
    name: 'Escribe tu nombre (de 2 a 120 caracteres).',
    email: 'Escribe un correo válido: ahí te enviamos las fotos.',
};

/** Nombre y correo del comprador normalizados, o los errores por campo. */
export const checkPhotoBuyer = (
    input: PhotoBuyerInput,
): FormCheck<PhotoBuyerInput, { name: string; email: string }> => {
    const name = input.name.trim().replaceAll(/\s+/g, ' ');
    const email = input.email.trim().toLowerCase();
    const errors: Partial<Record<keyof PhotoBuyerInput, string>> = {};

    if (name.length < PHOTO_BUYER_NAME_MIN_LENGTH || name.length > PHOTO_BUYER_NAME_MAX_LENGTH) {
        errors.name = photoBuyerMessages.name;
    }

    if (!isEmailAddress(email)) {
        errors.email = photoBuyerMessages.email;
    }

    return { errors, values: { name, email } };
};

// ── Términos de compra ─────────────────────────────────────────────────────────────────────────

/** Versión de los términos de compra de fotos. Cambia con la fecha cada vez que cambia el texto. */
export const PHOTO_PURCHASE_TERMS_VERSION = '2026-12-08';

export const photoPurchaseTermsPath = '/terminos-de-compra-de-fotos';

export const photoPurchaseConsentLabel =
    'Acepto los términos de compra de fotos: las descargas son para mi uso personal.';

export const photoPurchaseConsentMessages = {
    missing: 'Para comprar, acepta los términos de compra de fotos.',
    outdated: 'Los términos de compra cambiaron. Vuelve a cargar la página y acéptalos de nuevo.',
} as const;

export const photoPurchaseConsentProblem = (
    version: unknown,
): keyof typeof photoPurchaseConsentMessages | null => {
    if (version === undefined || version === null || version === '') {
        return 'missing';
    }

    return version === PHOTO_PURCHASE_TERMS_VERSION ? null : 'outdated';
};

// ── Descargas ──────────────────────────────────────────────────────────────────────────────────

/** Días que vencen los enlaces de descarga, contados desde el pago. */
export const PHOTO_DOWNLOAD_DAYS = 7;

/** Descargas permitidas de cada foto de un pedido. */
export const PHOTO_DOWNLOAD_LIMIT = 10;

/** Resultado de cada intento de descarga; todos quedan registrados. */
export type PhotoDownloadOutcome = 'ok' | 'invalid' | 'expired' | 'limit' | 'unpaid' | 'removed';

export const photoDownloadMessages: Record<Exclude<PhotoDownloadOutcome, 'ok'>, string> = {
    invalid: 'El enlace de descarga no es válido.',
    expired: `El enlace de descarga venció: duran ${PHOTO_DOWNLOAD_DAYS} días desde el pago.`,
    limit: `Ya descargaste esta foto ${PHOTO_DOWNLOAD_LIMIT} veces, el máximo permitido.`,
    unpaid: 'El pedido todavía no está pagado.',
    removed: 'Esta foto se retiró a pedido de una persona y ya no se puede descargar.',
};
