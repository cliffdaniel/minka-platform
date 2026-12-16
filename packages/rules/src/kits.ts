/**
 * Entrega de kits y dorsales: el organizador (o su equipo de kits) busca la inscripción por el
 * código del QR, ve solo los datos mínimos (nombre, modalidad, talla y dorsal) y marca «kit
 * entregado». Los dorsales se asignan uno por uno o numerando en bloque una modalidad.
 */
import { normalizeBib } from './photo-orders';

/** El dorsal escrito por el organizador, con la misma forma que la búsqueda de fotos por dorsal. */
export const normalizeRegistrationBib = (value: string | null | undefined) => normalizeBib(value ?? '');

/** Número desde el que se numera en bloque; `null` si no es un entero de 1 a 99999. */
export const parseBibStart = (value: string | number | null | undefined): number | null => {
    const text = String(value ?? '').trim();
    if (!text) return 1;
    if (!/^\d{1,5}$/.test(text)) return null;
    const start = Number(text);
    return start >= 1 ? start : null;
};

/** Los siguientes `count` dorsales numéricos desde `start`, sin repetir los que ya tiene el evento. */
export const nextBibs = (used: ReadonlySet<string>, count: number, start: number): string[] => {
    const bibs: string[] = [];
    let candidate = start;
    while (bibs.length < count) {
        const bib = String(candidate);
        if (!used.has(bib)) bibs.push(bib);
        candidate += 1;
    }
    return bibs;
};

/** El código del QR o el que se escribe a mano: sin espacios; `null` si no puede ser un código. */
export const normalizeKitCode = (value: string | null | undefined) => {
    const text = (value ?? '').trim();
    // Si se pega la dirección completa del QR, se toma su parámetro `codigo`.
    const fromUrl = /[?&]codigo=([^&#\s]+)/.exec(text)?.[1];
    let code: string;
    try {
        code = decodeURIComponent(fromUrl ?? text).replace(/\s+/g, '');
    } catch {
        return null;
    }
    return /^[A-Za-z0-9_-]{16,64}$/.test(code) ? code : null;
};

/** A quién se entregó el kit: texto opcional de hasta 120 caracteres. */
export const normalizeDeliveredTo = (value: string | null | undefined) => {
    const text = (value ?? '').trim().replace(/\s+/g, ' ');
    if (!text) return null;
    return text.length <= 120 ? text : false;
};

export const kitMessages = {
    code: 'Escribe el código del QR (o pega la dirección que abre el QR).',
    notFound: 'No encontramos una inscripción de este evento con ese código.',
    notConfirmed: 'La inscripción no está confirmada: el kit se entrega cuando el pago está confirmado.',
    delivered: 'Este kit ya se entregó.',
    deliveredTo: 'Escribe a quién se entregó (hasta 120 caracteres).',
    bib: 'Escribe un dorsal de hasta 10 números o letras, con al menos un número.',
    bibTaken: 'Ese dorsal ya lo tiene otra persona en este evento.',
    bibStart: 'Escribe el número desde el que se numera (de 1 a 99999).',
} as const;
