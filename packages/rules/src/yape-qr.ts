/**
 * The organizer's or photographer's Yape QR and the payment step. The QR is private: only someone
 * with a pending payment to that person sees it, never a public page.
 */
import { BYTES_PER_MEGABYTE } from './file-sizes.js';
import { isJpeg, looksLikePng } from './image-signatures.js';
import { formatSoles } from './registrations.js';

/** Heaviest Yape QR image, in megabytes. */
const YAPE_QR_MAX_MEGABYTES = 2;

/** Up to 2 MB, PNG or JPEG. The server re-encodes it without EXIF data. */
export const YAPE_QR_MAX_BYTES = YAPE_QR_MAX_MEGABYTES * BYTES_PER_MEGABYTE;
export const YAPE_QR_TYPES = ['image/png', 'image/jpeg'] as const;
export type YapeQrType = (typeof YAPE_QR_TYPES)[number];

/** The real type from the first bytes; `null` when it is neither PNG nor JPEG. */
export const sniffYapeQrType = (bytes: Uint8Array): YapeQrType | null => {
    if (isJpeg(bytes)) {
        return 'image/jpeg';
    }

    if (looksLikePng(bytes)) {
        return 'image/png';
    }

    return null;
};

export const YAPE_QR_HELP = 'En tu Yape: Menú → Mi QR → Descargar.';

export const yapeQrMessages = {
    missing: 'Elige la imagen de tu QR de Yape.',
    type: 'El QR debe ser una imagen PNG o JPG.',
    size: 'La imagen del QR pesa más de 2 MB.',
    unreadable: `No encontramos un código QR en la imagen. ${YAPE_QR_HELP}`,
} as const;
export type YapeQrProblem = keyof typeof yapeQrMessages;

/** How one can pay: with the QR, with the number or with both. */
export interface YapeChannels {
    qr: boolean;
    number: boolean;
}

/** The first payment step: how to pay, by the channels the payee offers. */
const yapeChannelStep = ({ qr, number }: YapeChannels): string => {
    if (qr && number) {
        return 'Escanea el QR o yapea al número.';
    }

    return qr ? 'Escanea el QR.' : 'Yapea al número.';
};

/** The three short steps of a Yape payment. */
export const yapePaymentSteps = (amount: number, channels: YapeChannels): string[] => [
    yapeChannelStep(channels),
    `Paga exactamente ${formatSoles(amount)}.`,
    'Sube la captura.',
];

/**
 * On a phone the QR cannot be scanned with the same camera: it is downloaded and read from the
 * gallery.
 */
export const yapeSamePhoneHint = (number: boolean): string =>
    number
        ? 'Si pagas desde este mismo celular, descarga el QR o yapea al número.'
        : 'Si pagas desde este mismo celular, descarga el QR y ábrelo desde Yape.';
