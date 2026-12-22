/**
 * Automatic reading of the screenshot of a Yape payment. Runkay does not collect payments: the
 * athlete (or whoever buys photos) pays the organizer or the photographer directly with Yape and
 * uploads the screenshot. An OCR on the server reads the text; this module extracts the data and
 * compares it with the order. The result helps the review, but **never confirms a payment**: the
 * organizer (or the photographer) always confirms it by comparing the security code with the
 * notification in their own Yape. The full text is not stored.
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

/** What could be read from the screenshot. Each field is `null` if it did not appear. */
export interface PaymentProofReading {
    /** Amount in soles. */
    amount: number | null;
    /** Date and time of the payment (Yape shows Lima's time, to the minute). */
    paidAt: Date | null;
    /** Recipient as Yape shows it (it often comes cut short: «María L. Quispe»). */
    recipient: string | null;
    operationNumber: string | null;
    /** The 3 digits of the security code. */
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

/** What the reviewer sees, in the order the reasons are shown. */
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

/** No reading (the reader is off or failed): it is left for manual review. */
export const PAYMENT_PROOF_MANUAL_LABEL = 'Revisar a mano';

/** The screenshot was uploaded and the reading has not finished yet. */
export const PAYMENT_PROOF_READING_LABEL = 'Leyendo la captura…';

/** The label of an order with a screenshot, according to its reading. */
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

/** What the person who confirms is always reminded of. */
export const SECURITY_CODE_HINT =
    'Compáralo con la notificación de tu Yape. Si es el mismo, el pago es real.';

/**
 * The extra step that an order that does not match (or could not be read) asks for before it is
 * confirmed.
 */
export const PAYMENT_PROOF_DOUBLE_CHECK = 'Ya lo comprobé en mi Yape';

/** Hours after the order during which the screenshot's date is still valid. */
export const PAYMENT_PROOF_MAX_DELAY_HOURS = 72;

/**
 * Does confirming ask for the extra step? Yes if it does not match, if it was not read or if the
 * reading has not finished.
 */
export const needsDoubleCheck = (check: PaymentProofCheck | null | undefined): boolean =>
    check !== 'coincide';

// ── Reading the text ───────────────────────────────────────────────────────────────────────────

/**
 * Without accents, in lowercase and with runs of spaces collapsed: that is how the labels the OCR
 * read are searched.
 */
const plain = (text: string) =>
    text
        .normalize('NFD')
        .replaceAll(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replaceAll(/[ \t]+/g, ' ')
        .trim();

/** «1,250.50», «1.250,50», «25,5» or «25» → soles; `null` if it is not an amount. */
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

/** Labels on the Yape screen that are not the recipient's name. */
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

    // A name: letters, spaces, the dots of initials and the «…» of a cut.
    return /^[a-zñ .'…-]{3,80}$/.test(value.replace(/\.{3}$/, ''));
};

// Amount: the first «S/» with a number (sometimes the OCR reads «S/.» or «S /»).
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

// Security code: after the label, on its line or on one of the next two, a line with only 3
// digits («528», «5 2 8» or «| 5 | 2 | 8 |»). An amount or a time does not count.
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

// Operation number: on the label's line or on the next one.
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

// Date: the first line with a day, month and year.
const readPaidAt = (plainLines: readonly string[]): Date | null => {
    for (const line of plainLines) {
        const paidAt = parseYapeDate(line);

        if (paidAt) {
            return paidAt;
        }
    }

    return null;
};

// Recipient: the first name-like line after the amount (or before it, if there is no amount).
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
 * Extracts the screenshot's data from the text the OCR read: Yape's «¡Yapeaste!» screen (and its
 * light and dark theme variants, cropped or zoomed in). Pure function: it stores nothing.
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

// ── Comparison with the order ──────────────────────────────────────────────────────────────────

const nameTokens = (name: string) =>
    plain(name)
        .replaceAll(/[^a-zñ .]/g, ' ')
        .split(/[\s.]+/)
        .filter(Boolean);

/**
 * Is the recipient Yape shows the holder? Tolerant of accents, case and cuts, in the same order as
 * the holder: each word read is a whole word of the holder, the initial of one («L.») or, for the
 * last word only, the start of one with at least 3 letters (the cut: «Quisp»). At least one whole
 * word must match, and two words if the holder has more than one.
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
    /** Total of the order in soles. */
    total: number;
    /** Yape holder in the organizer's or photographer's profile; `null` if not entered. */
    holder: string | null;
    orderCreatedAt: Date;
    /** Did another order to the same recipient already use this operation number? */
    operationReused: boolean;
    /** Did another order already upload the same image (same SHA-256)? */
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

    // Yape shows the time to the minute: a payment in the same minute as the order is not
    // "before" it.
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
 * The result of the reading: `ilegible` if neither the amount, nor the code, nor the operation was
 * read; `coincide` only if everything was checked (amount, recipient, date and code) with no
 * reasons; otherwise `revisar` with its reasons.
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
