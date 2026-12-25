/**
 * Event photo sales: the bibs tagged in each photo, the cart, the order with its commission and the
 * downloads of the original. The API (which decides and stores) and the web (which shows the total
 * before ordering and reports the errors) apply them.
 */
import { BRAND_NAME } from './beta.js';
import { isEmailAddress } from './email-address.js';
import { readEnv } from './env.js';
import type { FormCheck } from './form-check.js';
import { fromCents, toCents } from './metrics.js';
import { PERCENT } from './units.js';

/** A commission is kept in basis points: hundredths of a percent. */
const BASIS_POINTS_PER_PERCENT = 100;
const BASIS_POINTS_PER_WHOLE = PERCENT * BASIS_POINTS_PER_PERCENT;

/** Letters of the order id that make its short code. */
const PHOTO_ORDER_CODE_LENGTH = 8;

/** Shortest and longest buyer name, in characters. */
const PHOTO_BUYER_NAME_MIN_LENGTH = 2;
const PHOTO_BUYER_NAME_MAX_LENGTH = 120;

// ── Bibs ───────────────────────────────────────────────────────────────────────────────────────

/** Maximum length of a bib: digits and, sometimes, letters (for example «A123»). */
export const BIB_MAX_LENGTH = 8;

/** How many bibs a photo can have. */
export const BIBS_PER_PHOTO_MAX = 20;

/**
 * `suggested`: read by the platform and awaiting review; `confirmed`: set or confirmed by the
 * photographer.
 */
export type BibSource = 'suggested' | 'confirmed';

export const bibSourceLabels: Record<BibSource, string> = {
    suggested: 'Sugerido',
    confirmed: 'Confirmado',
};

/** The bib in uppercase, without spaces, «#» or leading zeros; `null` if it is not a bib. */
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
 * Reads the list of bibs the photographer types («123, 456 789»): without duplicates and in the
 * order they were typed. `error` if any of them is not a bib or there are too many.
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

// ── Commission and amounts ─────────────────────────────────────────────────────────────────────

/**
 * Runkay's default commission, as a percentage. On December 17, 2026 the owner decided that Runkay
 * charges no commission for now; the environment variable changes it in the future. Each order
 * stores the percentage of the day it was placed.
 */
export const DEFAULT_PHOTO_COMMISSION_PERCENT = 0;

/** Environment variable that changes the commission (0 to 100, up to two decimals). */
export const PHOTO_COMMISSION_ENV = 'RUNKAY_PHOTO_COMMISSION_PERCENT';

/** The environment's commission, or the default if it is missing or not a valid percentage. */
export const photoCommissionPercent = (env: Record<string, string | undefined>): number => {
    const text = readEnv(env, PHOTO_COMMISSION_ENV)?.trim();

    if (!text || !/^\d{1,3}(\.\d{1,2})?$/.test(text)) {
        return DEFAULT_PHOTO_COMMISSION_PERCENT;
    }

    const percent = Number(text);

    return percent <= PERCENT ? percent : DEFAULT_PHOTO_COMMISSION_PERCENT;
};

/** Is the environment value a valid commission? Used to warn at startup in production. */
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
 * What the photographer is told about the current commission. At 0 %, that they get everything;
 * with any other percentage, how much is deducted.
 */
export const photoCommissionNotice = (percent: number): string =>
    percent === 0
        ? `${BRAND_NAME} no cobra comisión: recibes el 100 % de cada venta.`
        : `${BRAND_NAME} cobra una comisión del ${String(percent).replace('.', ',')} % de cada venta; recibes el resto.`;

/**
 * What the buyer pays, what Runkay keeps and what is left for the photographer. The commission is
 * rounded to the céntimo (half a céntimo rounds up) and the photographer gets the rest: the two
 * parts always add up to the total.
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

/** `photos`: individually picked photos; `package`: «todas mis fotos» of a bib in the album. */
export type PhotoOrderKind = 'photos' | 'package';

/** Cart total in soles: the sum of the individual photos or the package price. */
export const cartTotal = (
    cart:
        | { kind: 'photos'; count: number; pricePerPhoto: number }
        | { kind: 'package'; packagePrice: number },
): number =>
    cart.kind === 'package'
        ? fromCents(toCents(cart.packagePrice))
        : fromCents(cart.count * toCents(cart.pricePerPhoto));

/** Is the package worth it? When it costs less than buying those photos individually. */
export const packageSaves = (
    album: { pricePerPhoto: number; packagePrice: number | null },
    photos: number,
): boolean =>
    album.packagePrice !== null &&
    photos > 0 &&
    toCents(album.packagePrice) < photos * toCents(album.pricePerPhoto);

/** How many individual photos fit in one order. */
export const PHOTO_ORDER_MAX_PHOTOS = 200;

// ── Order ──────────────────────────────────────────────────────────────────────────────────────

/**
 * `pending`: waiting for payment. With direct Yape, `in_review` when the buyer uploads the Yape
 * screenshot and `rejected` if the photographer does not confirm it (another one can be uploaded).
 * `paid` enables the downloads.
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
 * How an order is paid. `yape-direct`: the buyer pays the photographer's Yape and the photographer
 * confirms (Runkay does not receive the money, so there is no commission). `simulated`: outside
 * production only, the super administrator marks it paid. `none`: older orders, with no payment.
 */
export type PhotoPaymentProvider = 'yape-direct' | 'simulated' | 'none';

/** What the buyer sees when the photographer cannot receive payments yet (has no Yape). */
export const PHOTO_SALES_SOON = 'Pronto podrás comprar estas fotos';

/** Can the buyer upload (or upload again) the Yape screenshot? */
export const canUploadPhotoPaymentProof = (status: PhotoOrderStatus): boolean =>
    status === 'pending' || status === 'rejected';

/** Can the photographer confirm or reject the payment? Only once the screenshot is uploaded. */
export const canReviewPhotoPayment = (status: PhotoOrderStatus): boolean => status === 'in_review';

/** Runkay's order commission: with direct Yape the money does not go through Runkay, so it is 0. */
export const photoOrderCommissionPercent = (
    provider: PhotoPaymentProvider,
    configured: number,
): number => (provider === 'yape-direct' ? 0 : configured);

/** Short code to show and search an order: the first letters of its id. */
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

/** The buyer's name and email, normalized, or the errors per field. */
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

// ── Purchase terms ─────────────────────────────────────────────────────────────────────────────

/** Version of the photo purchase terms: a date that changes each time the text changes. */
export const PHOTO_PURCHASE_TERMS_VERSION = '2026-12-25';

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

// ── Downloads ──────────────────────────────────────────────────────────────────────────────────

/** Days until the download links expire, counted from payment. */
export const PHOTO_DOWNLOAD_DAYS = 7;

/** Downloads allowed for each photo in an order. */
export const PHOTO_DOWNLOAD_LIMIT = 10;

/** Result of each download attempt; all of them are recorded. */
export type PhotoDownloadOutcome = 'ok' | 'invalid' | 'expired' | 'limit' | 'unpaid' | 'removed';

export const photoDownloadMessages: Record<Exclude<PhotoDownloadOutcome, 'ok'>, string> = {
    invalid: 'El enlace de descarga no es válido.',
    expired: `El enlace de descarga venció: duran ${PHOTO_DOWNLOAD_DAYS} días desde el pago.`,
    limit: `Ya descargaste esta foto ${PHOTO_DOWNLOAD_LIMIT} veces, el máximo permitido.`,
    unpaid: 'El pedido todavía no está pagado.',
    removed: 'Esta foto se retiró a pedido de una persona y ya no se puede descargar.',
};
