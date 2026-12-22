/**
 * Fotos de eventos: qué archivos se aceptan al subir, los tamaños que genera el procesamiento, los
 * precios de un álbum y los estados del álbum y de cada foto. Las aplican la API (que decide) y la
 * web (que avisa antes de subir y muestra los estados).
 */
import { BRAND_NAME } from './beta';
import { BYTES_PER_MEGABYTE } from './file-sizes';
import { isJpeg, isPng, isWebp } from './image-signatures';
import { MAX_MODALITY_PRICE } from './registrations';
import { CENTS_PER_SOL } from './units';

/** Heaviest photo, in megabytes. */
const PHOTO_MAX_MEGABYTES = 25;

/** How far from a whole number of céntimos a price can land through floating-point noise. */
const CENTS_ROUNDING_TOLERANCE = 1e-6;

/** Peso máximo de una foto: 25 MB. */
export const PHOTO_MAX_BYTES = PHOTO_MAX_MEGABYTES * BYTES_PER_MEGABYTE;

/** Cuántas fotos se pueden elegir en una tanda de subida. */
export const PHOTO_BATCH_LIMIT = 2000;

/** Cuántas fotos se suben a la vez desde el navegador. */
export const PHOTO_UPLOAD_CONCURRENCY = 3;

/** Lado largo de la miniatura y de la vista previa, en píxeles, y calidad JPEG de la vista previa. */
export const PHOTO_THUMB_SIZE = 400;
export const PHOTO_PREVIEW_SIZE = 1280;
export const PHOTO_PREVIEW_QUALITY = 70;

export type PhotoFormat = 'jpeg' | 'png' | 'webp';

export const photoContentTypes: Record<PhotoFormat, string> = {
    jpeg: 'image/jpeg',
    png: 'image/png',
    webp: 'image/webp',
};

/** Valor del atributo `accept` del selector de archivos. */
export const photoAccept = Object.values(photoContentTypes).join(',');

/** Formato real de una foto por sus primeros bytes, o `null` si no es JPEG, PNG ni WebP. */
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
 * Problema de un archivo antes de subirlo, por su tipo declarado y su peso. La API vuelve a revisar
 * el formato por el contenido (`photoFormatOf`).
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

/** Aviso si una tanda trae más fotos de las permitidas. */
export const photoBatchProblem = (count: number): string | null =>
    count > PHOTO_BATCH_LIMIT
        ? `Puedes subir hasta ${PHOTO_BATCH_LIMIT} fotos por tanda. Sube el resto en otra tanda.`
        : null;

/** Estado de un álbum: lo cambia su fotógrafo. */
export type AlbumStatus = 'draft' | 'published';

/** Lo que se muestra: un álbum oculto por el organizador o el super administrador está «Oculto». */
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

/** Un álbum se ve en público si su fotógrafo lo publicó y nadie lo ocultó. */
export const isAlbumPublic = (album: StoredAlbum): boolean => albumState(album) === 'published';

/** Estado de una foto en el servidor. «Subiendo» solo existe en el navegador. */
export type PhotoStatus = 'processing' | 'ready' | 'error';

export const photoStatusLabels: Record<PhotoStatus, string> = {
    processing: 'Procesando',
    ready: 'Lista',
    error: 'Con error',
};

/** Publicar exige al menos una foto lista. */
export const albumPublishProblem = (readyPhotos: number): string | null =>
    readyPhotos > 0 ? null : 'Para publicar el álbum necesitas al menos una foto lista.';

/** Precios de un álbum, en soles. Sin precio de paquete, solo se venden fotos sueltas. */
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

/** Problema con los precios de un álbum, o `null` si están bien. */
export const albumPricesProblem = (prices: AlbumPrices): string | null =>
    priceProblem(prices.pricePerPhoto, 'El precio por foto') ??
    (prices.packagePrice === null
        ? null
        : priceProblem(prices.packagePrice, 'El precio del paquete'));

/**
 * Lee los precios tal como se escriben en el formulario («15», «15.50» o «15,50»). El precio por foto
 * es obligatorio; el del paquete, opcional.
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

/** Campos del perfil de fotógrafo con regla propia. El resto usa las de contacto y de cobro. */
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
 * Originals never carry it.
 */
export const watermarkLabel = (album: {
    watermarkText?: string | null;
    organizerName?: string | null;
    photographerName: string;
}): string => {
    const custom = album.watermarkText?.replaceAll(/\s+/g, ' ').trim();

    if (custom) {
        return custom;
    }

    const organizer = album.organizerName?.trim();
    const photographer = album.photographerName.trim();
    const credit = photographer ? `Foto: ${photographer}` : '';

    return [organizer, credit].filter(Boolean).join(' · ') || BRAND_NAME;
};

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
