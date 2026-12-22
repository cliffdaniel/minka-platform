/**
 * Lectura automática de la captura de un pago por Yape. Runkay no cobra: el deportista (o quien
 * compra fotos) yapea directo al organizador o al fotógrafo y sube la captura. Un OCR en el servidor
 * lee el texto; aquí se sacan los datos y se comparan con la orden. El resultado ayuda a revisar,
 * pero **nunca confirma un pago**: lo confirma siempre el organizador (o el fotógrafo) comparando el
 * código de seguridad con la notificación de su propio Yape. El texto completo no se guarda.
 */
import { fromCents, toCents } from './metrics';
import { parseYapeDate } from './payment-proof-dates';
import { MILLISECONDS_PER_HOUR, MILLISECONDS_PER_MINUTE } from './units';

/** Decimals of an amount in soles: the céntimos. */
const SOLES_DECIMALS = 2;

/** An amount read from a capture is under a million soles; a bigger one is a misread. */
const MAX_READ_AMOUNT = 1_000_000;

/** Lines after the security code's label where the code can still be. */
const SECURITY_CODE_LOOKAHEAD_LINES = 2;

/** Shortest cut word that still matches the start of the holder's word («Quisp»). */
const MIN_CUT_WORD_LENGTH = 3;

/** Words that must match when the holder's name has more than one. */
const MIN_MATCHED_WORDS = 2;

/** Lo que se pudo leer de la captura. Cada campo es `null` si no apareció. */
export interface PaymentProofReading {
    /** Monto en soles. */
    amount: number | null;
    /** Fecha y hora del pago (Yape muestra la hora de Lima, al minuto). */
    paidAt: Date | null;
    /** Destinatario tal como lo muestra Yape (suele venir recortado: «María L. Quispe»). */
    recipient: string | null;
    operationNumber: string | null;
    /** Los 3 dígitos del código de seguridad. */
    securityCode: string | null;
}

export type PaymentProofCheck = 'coincide' | 'revisar' | 'ilegible';

export type PaymentProofReason =
    | 'amount_mismatch'
    | 'amount_unread'
    | 'recipient_mismatch'
    | 'recipient_unread'
    | 'date_out_of_range'
    | 'date_unread'
    | 'operation_reused'
    | 'image_reused'
    | 'security_code_missing';

/** Lo que ve quien revisa, en el orden en que se muestran los motivos. */
export const paymentProofReasonLabels: Record<PaymentProofReason, string> = {
    amount_mismatch: 'El monto no es igual al total de la orden.',
    amount_unread: 'No se encontró el monto.',
    recipient_mismatch: 'El destinatario no coincide con el titular del Yape del perfil.',
    recipient_unread: 'No se pudo comprobar el destinatario.',
    date_out_of_range: 'La fecha es anterior a la orden o de más de 72 horas después.',
    date_unread: 'No se encontró la fecha y hora del pago.',
    operation_reused: 'El número de operación ya se usó en otra orden.',
    image_reused: 'La misma imagen ya se subió en otra orden.',
    security_code_missing: 'No se encontró el código de seguridad.',
};

const reasonOrder = Object.keys(paymentProofReasonLabels) as PaymentProofReason[];

export const isPaymentProofReason = (value: unknown): value is PaymentProofReason =>
    typeof value === 'string' && (reasonOrder as string[]).includes(value);

export const paymentProofCheckLabels: Record<PaymentProofCheck, string> = {
    coincide: 'Coincide',
    revisar: 'Revisar',
    ilegible: 'No se pudo leer',
};

/** Sin lectura (el lector está apagado o falló): queda para revisar a mano. */
export const PAYMENT_PROOF_MANUAL_LABEL = 'Revisar a mano';

/** La captura se subió y la lectura todavía no termina. */
export const PAYMENT_PROOF_READING_LABEL = 'Leyendo la captura…';

/** La etiqueta de una orden con captura, según su lectura. */
export const paymentProofCheckLabel = (
    check: PaymentProofCheck | null,
    readAt: string | Date | null,
): string => {
    if (check) {
        return paymentProofCheckLabels[check];
    }

    return readAt ? PAYMENT_PROOF_MANUAL_LABEL : PAYMENT_PROOF_READING_LABEL;
};

export const isPaymentProofCheck = (value: unknown): value is PaymentProofCheck =>
    value === 'coincide' || value === 'revisar' || value === 'ilegible';

/** Lo que se le recuerda siempre a quien confirma. */
export const SECURITY_CODE_HINT =
    'Compáralo con la notificación de tu Yape. Si es el mismo, el pago es real.';

/** El paso de más que pide una orden que no coincide (o no se pudo leer) antes de confirmarla. */
export const PAYMENT_PROOF_DOUBLE_CHECK = 'Ya lo comprobé en mi Yape';

/** Horas después de la orden en que todavía vale la fecha de la captura. */
export const PAYMENT_PROOF_MAX_DELAY_HOURS = 72;

/** ¿Confirmar pide el paso de más? Sí si no coincide, si no se leyó o si la lectura no terminó. */
export const needsDoubleCheck = (check: PaymentProofCheck | null | undefined): boolean =>
    check !== 'coincide';

// ── Lectura del texto ──────────────────────────────────────────────────────────────────────────

/** Sin tildes, en minúsculas y con los espacios juntos: así se buscan las etiquetas que leyó el OCR. */
const plain = (text: string) =>
    text
        .normalize('NFD')
        .replaceAll(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replaceAll(/[ \t]+/g, ' ')
        .trim();

/** «1,250.50», «1.250,50», «25,5» o «25» → soles; `null` si no es un monto. */
export const parseSolesText = (text: string): number | null => {
    const value = text.replaceAll(/\s+/g, '');

    if (!/^\d[\d.,]*$/.test(value)) {
        return null;
    }

    const lastSeparator = Math.max(value.lastIndexOf('.'), value.lastIndexOf(','));
    const decimals = value.length - lastSeparator - 1;
    let normalized: string;

    if (lastSeparator >= 0 && decimals <= SOLES_DECIMALS && decimals > 0) {
        normalized = `${value.slice(0, lastSeparator).replaceAll(/[.,]/g, '')}.${value.slice(lastSeparator + 1)}`;
    } else {
        normalized = value.replaceAll(/[.,]/g, '');
    }

    const amount = Number(normalized);

    return Number.isFinite(amount) && amount > 0 && amount < MAX_READ_AMOUNT
        ? fromCents(toCents(amount))
        : null;
};

/** Etiquetas de la pantalla de Yape que no son el nombre del destinatario. */
const labelWords = [
    'yapeaste',
    'yapeo',
    'pago exitoso',
    'pagaste',
    'codigo de seguridad',
    'datos de la transaccion',
    'nro',
    'numero',
    'destino',
    'operacion',
    'celular',
    'compartir',
    'yape',
    'plin',
    'enviado',
    'mensaje',
    'comprobante',
    'constancia',
];

const looksLikeName = (line: string) => {
    const value = plain(line);

    if (!/[a-z]{2}/.test(value) || /\d/.test(value)) {
        return false;
    }

    if (labelWords.some((word) => value.includes(word))) {
        return false;
    }

    // Un nombre: letras, espacios, puntos de las iniciales y el «…» de un recorte.
    return /^[a-zñ .'…-]{3,80}$/.test(value.replace(/\.{3}$/, ''));
};

// Monto: el primer «S/» con un número (a veces el OCR lee «S/.» o «S /»).
const readAmount = (plainLines: readonly string[]): { amount: number | null; line: number } => {
    for (const [index, line] of plainLines.entries()) {
        const match = /s\s*\/\s*\.?\s*(\d[\d.,\s]*\d|\d)/.exec(line);
        const amount = match ? parseSolesText(match[1]) : null;

        if (amount !== null) {
            return { amount, line: index };
        }
    }

    return { amount: null, line: -1 };
};

// Código de seguridad: después de la etiqueta, en su línea o en una de las dos siguientes, una
// línea con solo 3 dígitos («528», «5 2 8» o «| 5 | 2 | 8 |»). Un monto o una hora no cuentan.
const readSecurityCode = (plainLines: readonly string[]): string | null => {
    const codeLabel = plainLines.findIndex((line) => /c[o0]digo\s+de\s+seguridad/.test(line));

    if (codeLabel < 0) {
        return null;
    }

    const after = plainLines[codeLabel].replace(/.*c[o0]digo\s+de\s+seguridad\s*:?/, '');
    const firstLine = codeLabel + 1;

    const candidates = [
        after,
        ...plainLines.slice(firstLine, firstLine + SECURITY_CODE_LOOKAHEAD_LINES),
    ];

    for (const candidate of candidates) {
        const match = /^[\s|]*(\d)[\s|]*(\d)[\s|]*(\d)[\s|]*$/.exec(candidate);

        if (match) {
            return `${match[1]}${match[2]}${match[3]}`;
        }
    }

    return null;
};

// Número de operación: en la línea de la etiqueta o en la siguiente.
const readOperationNumber = (plainLines: readonly string[]): string | null => {
    const operationLabel = plainLines.findIndex((line) => /operaci[o0]n/.test(line));

    if (operationLabel < 0) {
        return null;
    }

    const after = plainLines[operationLabel].replace(/.*operaci[o0]n\s*:?/, '');

    for (const candidate of [after, plainLines[operationLabel + 1] ?? '']) {
        const match = /(\d{4,20})/.exec(candidate.replaceAll(/\s+/g, ''));

        if (match) {
            return match[1];
        }
    }

    return null;
};

// Fecha: la primera línea con un día, mes y año.
const readPaidAt = (plainLines: readonly string[]): Date | null => {
    for (const line of plainLines) {
        const paidAt = parseYapeDate(line);

        if (paidAt) {
            return paidAt;
        }
    }

    return null;
};

// Destinatario: la primera línea con forma de nombre después del monto (o antes, si no hay monto).
const readRecipient = (lines: readonly string[], amountLine: number): string | null => {
    const start = amountLine >= 0 ? amountLine + 1 : 0;
    const recipientLine = lines.slice(start).find(looksLikeName);

    return recipientLine
        ? recipientLine
              .replaceAll(/\s+/g, ' ')
              .replace(/(\.\.\.|…)$/, '')
              .trim()
        : null;
};

/**
 * Saca los datos de la captura a partir del texto que leyó el OCR: la pantalla «¡Yapeaste!» de Yape
 * (y sus variantes de tema claro y oscuro, recortada o con zoom). Función pura: no guarda nada.
 */
export const parseYapeProof = (text: string): PaymentProofReading => {
    const lines = text
        .split(/\r?\n/)
        .map((line) => line.replaceAll(/[ \t]+/g, ' ').trim())
        .filter(Boolean);

    const plainLines = lines.map(plain);
    const { amount, line: amountLine } = readAmount(plainLines);

    return {
        amount,
        paidAt: readPaidAt(plainLines),
        recipient: readRecipient(lines, amountLine),
        operationNumber: readOperationNumber(plainLines),
        securityCode: readSecurityCode(plainLines),
    };
};

// ── Comparación con la orden ───────────────────────────────────────────────────────────────────

const nameTokens = (name: string) =>
    plain(name)
        .replaceAll(/[^a-zñ .]/g, ' ')
        .split(/[\s.]+/)
        .filter(Boolean);

/**
 * ¿El destinatario que muestra Yape es el titular? Tolerante a tildes, mayúsculas y recortes, en el
 * mismo orden que el titular: cada palabra leída es una palabra entera del titular, la inicial de una
 * («L.») o, solo la última, el comienzo de una de al menos 3 letras (el recorte: «Quisp»). Al menos
 * una palabra entera debe coincidir, y dos palabras si el titular tiene más de una.
 */
export const recipientMatches = (read: string, holder: string): boolean => {
    const readTokens = nameTokens(read);
    const holderTokens = nameTokens(holder);

    if (!readTokens.length || !holderTokens.length) {
        return false;
    }

    let next = 0;
    let whole = 0;

    const matched = readTokens.every((token, position) => {
        const last = position === readTokens.length - 1;

        const found = holderTokens.findIndex(
            (candidate, index) =>
                index >= next &&
                (candidate === token ||
                    (token.length === 1 && candidate.startsWith(token)) ||
                    (last && token.length >= MIN_CUT_WORD_LENGTH && candidate.startsWith(token))),
        );

        if (found < 0) {
            return false;
        }

        if (holderTokens[found] === token && token.length > 1) {
            whole += 1;
        }

        next = found + 1;

        return true;
    });

    return (
        matched &&
        whole >= 1 &&
        readTokens.length >= Math.min(MIN_MATCHED_WORDS, holderTokens.length)
    );
};

export interface PaymentProofExpectation {
    /** Total de la orden en soles. */
    total: number;
    /** Titular del Yape del perfil del organizador o del fotógrafo; `null` si no lo cargó. */
    holder: string | null;
    orderCreatedAt: Date;
    /** ¿Otra orden del mismo destinatario ya usó este número de operación? */
    operationReused: boolean;
    /** ¿Otra orden ya subió la misma imagen (mismo SHA-256)? */
    imageReused: boolean;
}

/** The reasons in the order they are shown. */
const inReasonOrder = (reasons: readonly (PaymentProofReason | null)[]): PaymentProofReason[] =>
    reasonOrder.filter((reason) => reasons.includes(reason));

const amountReason = (amount: number | null, total: number): PaymentProofReason | null => {
    if (amount === null) {
        return 'amount_unread';
    }

    return toCents(amount) === toCents(total) ? null : 'amount_mismatch';
};

const recipientReason = (
    recipient: string | null,
    holder: string | null,
): PaymentProofReason | null => {
    if (!recipient || !holder) {
        return 'recipient_unread';
    }

    return recipientMatches(recipient, holder) ? null : 'recipient_mismatch';
};

const dateReason = (paidAt: Date | null, orderCreatedAt: Date): PaymentProofReason | null => {
    if (!paidAt) {
        return 'date_unread';
    }

    // Yape muestra la hora al minuto: un pago en el mismo minuto de la orden no es «anterior».
    const created = orderCreatedAt.getTime();
    const paid = paidAt.getTime();
    const beforeOrder = paid + MILLISECONDS_PER_MINUTE <= created;
    const tooLate = paid > created + PAYMENT_PROOF_MAX_DELAY_HOURS * MILLISECONDS_PER_HOUR;

    return beforeOrder || tooLate ? 'date_out_of_range' : null;
};

/** Neither the amount, nor the security code, nor the operation number were read. */
const nothingRead = (reading: PaymentProofReading): boolean =>
    reading.amount === null && reading.securityCode === null && reading.operationNumber === null;

/**
 * El resultado de la lectura: `ilegible` si no se leyó ni el monto, ni el código ni la operación;
 * `coincide` solo si se comprobó todo (monto, destinatario, fecha y código) sin motivos; si no,
 * `revisar` con sus motivos.
 */
export const checkPaymentProof = (
    reading: PaymentProofReading,
    expected: PaymentProofExpectation,
): { check: PaymentProofCheck; reasons: PaymentProofReason[] } => {
    const reused: (PaymentProofReason | null)[] = [
        expected.imageReused ? 'image_reused' : null,
        expected.operationReused ? 'operation_reused' : null,
    ];

    if (nothingRead(reading)) {
        return { check: 'ilegible', reasons: inReasonOrder(reused) };
    }

    const reasons = inReasonOrder([
        ...reused,
        amountReason(reading.amount, expected.total),
        recipientReason(reading.recipient, expected.holder),
        dateReason(reading.paidAt, expected.orderCreatedAt),
        reading.securityCode === null ? 'security_code_missing' : null,
    ]);

    return { check: reasons.length ? 'revisar' : 'coincide', reasons };
};
