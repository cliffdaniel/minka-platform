import { formatSoles } from './registrations';

/**
 * El QR de Yape del organizador o del fotógrafo y el paso de pago. El QR es privado: solo lo ve quien
 * tiene un pago pendiente con esa persona, nunca una página pública.
 */

/** Hasta 2 MB, PNG o JPEG. El servidor lo vuelve a codificar sin datos EXIF. */
export const YAPE_QR_MAX_BYTES = 2 * 1024 * 1024;
export const YAPE_QR_TYPES = ['image/png', 'image/jpeg'] as const;
export type YapeQrType = (typeof YAPE_QR_TYPES)[number];

/** Tipo real por los primeros bytes; `null` si no es PNG ni JPEG. */
export const sniffYapeQrType = (bytes: Uint8Array): YapeQrType | null => {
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

/** Los tres pasos cortos del pago por Yape. */
export const yapePaymentSteps = (amount: number, { qr, number }: YapeChannels) => [
    qr && number ? 'Escanea el QR o yapea al número.' : qr ? 'Escanea el QR.' : 'Yapea al número.',
    `Paga exactamente ${formatSoles(amount)}.`,
    'Sube la captura.',
];

/** En celular el QR no se puede escanear con la misma cámara: se descarga y se lee desde la galería. */
export const yapeSamePhoneHint = (number: boolean) =>
    number
        ? 'Si pagas desde este mismo celular, descarga el QR o yapea al número.'
        : 'Si pagas desde este mismo celular, descarga el QR y ábrelo desde Yape.';
