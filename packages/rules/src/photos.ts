/**
 * Event photos: which files are accepted on upload, the sizes that processing generates, an album's
 * prices and the states of the album and of each photo. The API (which decides) and the web (which
 * warns before uploading and shows the states) apply them.
 */
import { BRAND_NAME } from './beta.js';
import { BYTES_PER_MEGABYTE } from './file-sizes.js';
import { isJpeg, isPng, isWebp } from './image-signatures.js';
import { MAX_MODALITY_PRICE } from './registrations.js';
import { CENTS_PER_SOL } from './units.js';

/** Heaviest photo, in megabytes. */
const PHOTO_MAX_MEGABYTES = 25;

/** How far from a whole number of céntimos a price can land through floating-point noise. */
const CENTS_ROUNDING_TOLERANCE = 1e-6;

/** Maximum size of a photo: 25 MB. */
export const PHOTO_MAX_BYTES = PHOTO_MAX_MEGABYTES * BYTES_PER_MEGABYTE;

/** Biggest piece of a photo sent in one request, in megabytes. */
const PHOTO_PART_MEGABYTES = 4;

/**
 * A photo over this size is uploaded in parts of this size: the web's hosting (Vercel) refuses
 * request bodies over 4.5 MB before they reach the web.
 */
export const PHOTO_PART_BYTES = PHOTO_PART_MEGABYTES * BYTES_PER_MEGABYTE;

/** Most parts a photo of the maximum size needs. */
export const PHOTO_MAX_PARTS = Math.ceil(PHOTO_MAX_BYTES / PHOTO_PART_BYTES);

/** In how many requests a photo of this size is uploaded. */
export const photoPartCount = (size: number): number =>
    Math.max(1, Math.ceil(size / PHOTO_PART_BYTES));

/** How many photos can be picked in one upload batch. */
export const PHOTO_BATCH_LIMIT = 2000;

/** How many photos are uploaded at once from the browser. */
export const PHOTO_UPLOAD_CONCURRENCY = 3;

/** Long side of the thumbnail and of the preview, in pixels, and JPEG quality of the preview. */
export const PHOTO_THUMB_SIZE = 400;
export const PHOTO_PREVIEW_SIZE = 1280;
export const PHOTO_PREVIEW_QUALITY = 70;

export type PhotoFormat = 'jpeg' | 'png' | 'webp';

export const photoContentTypes: Record<PhotoFormat, string> = {
    jpeg: 'image/jpeg',
    png: 'image/png',
    webp: 'image/webp',
};

/** Value of the file picker's `accept` attribute. */
export const photoAccept = Object.values(photoContentTypes).join(',');

/** A photo's real format from its first bytes, or `null` if it is not JPEG, PNG or WebP. */
export const photoFormatOf = (bytes: Uint8Array): PhotoFormat | null => {
    if (isJpeg(bytes)) {
        return 'jpeg';
    }

    if (isPng(bytes)) {
        return 'png';
    }

    if (isWebp(bytes)) {
        return 'webp';
    }

    return null;
};

export type PhotoFileProblem = 'format' | 'size' | 'empty';

export const photoFileMessages: Record<PhotoFileProblem, string> = {
    format: 'Solo se aceptan fotos JPEG, PNG o WebP.',
    size: 'La foto pesa más de 25 MB.',
    empty: 'El archivo está vacío.',
};

/**
 * A file's problem before uploading it, by its declared type and its size. The API checks the
 * format again from the content (`photoFormatOf`).
 */
export const photoFileProblem = (file: { type: string; size: number }): PhotoFileProblem | null => {
    if (!Object.values(photoContentTypes).includes(file.type)) {
        return 'format';
    }

    if (file.size === 0) {
        return 'empty';
    }

    if (file.size > PHOTO_MAX_BYTES) {
        return 'size';
    }

    return null;
};

/** Warning when a batch has more photos than allowed. */
export const photoBatchProblem = (count: number): string | null =>
    count > PHOTO_BATCH_LIMIT
        ? `Puedes subir hasta ${PHOTO_BATCH_LIMIT} fotos por tanda. Sube el resto en otra tanda.`
        : null;

/** An album's status: its photographer changes it. */
export type AlbumStatus = 'draft' | 'published';

/** What is shown: an album hidden by the organizer or the super administrator is «Oculto». */
export type AlbumState = AlbumStatus | 'hidden';

export const albumStateLabels: Record<AlbumState, string> = {
    draft: 'Borrador',
    published: 'Publicado',
    hidden: 'Oculto',
};

/**
 * An album as stored: `status` is its `AlbumStatus` (any other text counts as a draft) and
 * `hiddenAt` is set when the organizer or the super administrator hid it.
 */
interface StoredAlbum {
    status: string;
    hiddenAt?: string | Date | null;
}

export const albumState = (album: StoredAlbum): AlbumState => {
    if (album.hiddenAt) {
        return 'hidden';
    }

    return album.status === 'published' ? 'published' : 'draft';
};

/** An album is public if its photographer published it and nobody hid it. */
export const isAlbumPublic = (album: StoredAlbum): boolean => albumState(album) === 'published';

/** A photo's status on the server. «Subiendo» only exists in the browser. */
export type PhotoStatus = 'processing' | 'ready' | 'error';

export const photoStatusLabels: Record<PhotoStatus, string> = {
    processing: 'Procesando',
    ready: 'Lista',
    error: 'Con error',
};

/** Publishing requires at least one ready photo. */
export const albumPublishProblem = (readyPhotos: number): string | null =>
    readyPhotos > 0 ? null : 'Para publicar el álbum necesitas al menos una foto lista.';

/** An album's prices, in soles. Without a package price, only individual photos are sold. */
export interface AlbumPrices {
    pricePerPhoto: number;
    packagePrice: number | null;
}

const hasTwoDecimalsAtMost = (price: number) => {
    const cents = price * CENTS_PER_SOL;

    return Math.abs(Math.round(cents) - cents) <= CENTS_ROUNDING_TOLERANCE;
};

const priceProblem = (price: number, label: string) => {
    if (!Number.isFinite(price) || price <= 0 || price > MAX_MODALITY_PRICE) {
        return `${label} debe ser mayor que S/ 0 y de hasta S/ ${MAX_MODALITY_PRICE}.`;
    }

    return hasTwoDecimalsAtMost(price) ? null : `${label} admite hasta dos decimales.`;
};

/** A problem with an album's prices, or `null` if they are valid. */
export const albumPricesProblem = (prices: AlbumPrices): string | null =>
    priceProblem(prices.pricePerPhoto, 'El precio por foto') ??
    (prices.packagePrice === null
        ? null
        : priceProblem(prices.packagePrice, 'El precio del paquete'));

/**
 * Reads the prices as they are typed in the form («15», «15.50» or «15,50»). The price per photo is
 * required; the package price is optional.
 */
export const readAlbumPrices = (fields: {
    pricePerPhoto: string;
    packagePrice: string;
}): AlbumPrices | { error: string } => {
    const read = (value: string) => value.trim().replace(',', '.');
    const [perPhoto, perPackage] = [read(fields.pricePerPhoto), read(fields.packagePrice)];

    if (!perPhoto) {
        return { error: 'Escribe el precio por foto.' };
    }

    const shape = /^\d+(\.\d{1,2})?$/;

    if (!shape.test(perPhoto)) {
        return { error: 'Escribe el precio por foto en soles, por ejemplo 15 o 15.50.' };
    }

    if (perPackage && !shape.test(perPackage)) {
        return { error: 'Escribe el precio del paquete en soles, por ejemplo 60 o 60.50.' };
    }

    const prices = {
        pricePerPhoto: Number(perPhoto),
        packagePrice: perPackage ? Number(perPackage) : null,
    };

    const problem = albumPricesProblem(prices);

    return problem ? { error: problem } : prices;
};

/** Photographer profile fields with their own rule. The rest use the contact and payment rules. */
export const PHOTOGRAPHER_BIO_MAX_LENGTH = 300;
export const PHOTOGRAPHER_ACCOUNT_MAX_LENGTH = 80;

export const photographerFieldMessages = {
    bio: `Escribe la biografía en ${PHOTOGRAPHER_BIO_MAX_LENGTH} caracteres o menos.`,
    paymentAccount: `Escribe la cuenta en ${PHOTOGRAPHER_ACCOUNT_MAX_LENGTH} caracteres o menos.`,
};

/** Longest watermark text an album can set. */
export const WATERMARK_TEXT_MAX_LENGTH = 80;

/**
 * The watermark of an album's previews and thumbnails (beta-launch, block E). The album's own text
 * when it has one; otherwise «{organizer} · Foto: {photographer}», with the commercial names.
 * Originals never carry it. Empty when the photos already carry the photographer's own mark
 * (`ownWatermark`): then nothing is drawn on top.
 */
export const watermarkLabel = (album: {
    ownWatermark?: boolean;
    watermarkText?: string | null;
    organizerName?: string | null;
    photographerName: string;
}): string => {
    if (album.ownWatermark) {
        return '';
    }

    const custom = album.watermarkText?.replaceAll(/\s+/g, ' ').trim();

    if (custom) {
        return custom;
    }

    const organizer = album.organizerName?.trim();
    const photographer = album.photographerName.trim();
    const credit = photographer ? `Foto: ${photographer}` : '';

    return [organizer, credit].filter(Boolean).join(' · ') || BRAND_NAME;
};

/** Shown next to «Mis fotos ya tienen marca»: what the buyer gets. */
export const OWN_WATERMARK_HINT =
    'No dibujamos nada encima: se ve tu marca. Quien compra recibe el archivo tal como lo subiste, con tu marca incluida.';

/** A problem with the album's watermark text, or `null` (empty means «use the default»). */
export const watermarkTextProblem = (text: string | null | undefined): string | null => {
    const value = text?.trim() ?? '';

    if (value.length > WATERMARK_TEXT_MAX_LENGTH) {
        return `Escribe la marca de agua en ${WATERMARK_TEXT_MAX_LENGTH} caracteres o menos.`;
    }

    return /[\p{Cc}]/u.test(value)
        ? 'La marca de agua no puede tener saltos de línea ni caracteres de control.'
        : null;
};
