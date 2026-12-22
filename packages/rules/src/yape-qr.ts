/**
 * El QR de Yape del organizador o del fotógrafo y el paso de pago. El QR es privado: solo lo ve quien
 * tiene un pago pendiente con esa persona, nunca una página pública.
 */
import { BYTES_PER_MEGABYTE } from './file-sizes';
import { isJpeg, looksLikePng } from './image-signatures';
import { formatSoles } from './registrations';

/** Heaviest Yape QR image, in megabytes. */
const YAPE_QR_MAX_MEGABYTES = 2;

/** Hasta 2 MB, PNG o JPEG. El servidor lo vuelve a codificar sin datos EXIF. */
export const YAPE_QR_MAX_BYTES = YAPE_QR_MAX_MEGABYTES * BYTES_PER_MEGABYTE;
export const YAPE_QR_TYPES = ['image/png', 'image/jpeg'] as const;
export type YapeQrType = (typeof YAPE_QR_TYPES)[number];

/** Tipo real por los primeros bytes; `null` si no es PNG ni JPEG. */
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

/** Cómo se puede pagar: con el QR, con el número o con ambos. */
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

/** Los tres pasos cortos del pago por Yape. */
export const yapePaymentSteps = (amount: number, channels: YapeChannels): string[] => [
    yapeChannelStep(channels),
    `Paga exactamente ${formatSoles(amount)}.`,
    'Sube la captura.',
];

/** En celular el QR no se puede escanear con la misma cámara: se descarga y se lee desde la galería. */
export const yapeSamePhoneHint = (number: boolean): string =>
    number
        ? 'Si pagas desde este mismo celular, descarga el QR o yapea al número.'
        : 'Si pagas desde este mismo celular, descarga el QR y ábrelo desde Yape.';
