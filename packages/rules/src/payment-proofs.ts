/**
 * Lectura automática de la captura de un pago por Yape. Runkay no cobra: el deportista (o quien
 * compra fotos) yapea directo al organizador o al fotógrafo y sube la captura. Un OCR en el servidor
 * lee el texto; aquí se sacan los datos y se comparan con la orden. El resultado ayuda a revisar,
 * pero **nunca confirma un pago**: lo confirma siempre el organizador (o el fotógrafo) comparando el
 * código de seguridad con la notificación de su propio Yape. El texto completo no se guarda.
 */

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
) => {
    if (check) return paymentProofCheckLabels[check];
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
export const needsDoubleCheck = (check: PaymentProofCheck | null | undefined) =>
    check !== 'coincide';

// ── Lectura del texto ──────────────────────────────────────────────────────────────────────────

/** Sin tildes, en minúsculas y con los espacios juntos: así se buscan las etiquetas que leyó el OCR. */
const plain = (text: string) =>
    text
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[ \t]+/g, ' ')
        .trim();

/** «1,250.50», «1.250,50», «25,5» o «25» → soles; `null` si no es un monto. */
export const parseSolesText = (text: string): number | null => {
    const value = text.replace(/\s+/g, '');
    if (!/^\d[\d.,]*$/.test(value)) return null;
    const lastSeparator = Math.max(value.lastIndexOf('.'), value.lastIndexOf(','));
    let normalized: string;
    if (
        lastSeparator >= 0 &&
        value.length - lastSeparator - 1 <= 2 &&
        value.length - lastSeparator - 1 > 0
    ) {
        normalized = `${value.slice(0, lastSeparator).replace(/[.,]/g, '')}.${value.slice(lastSeparator + 1)}`;
    } else {
        normalized = value.replace(/[.,]/g, '');
    }
    const amount = Number(normalized);
    return Number.isFinite(amount) && amount > 0 && amount < 1_000_000
        ? Math.round(amount * 100) / 100
        : null;
};

const months: Record<string, number> = {
    ene: 0,
    feb: 1,
    mar: 2,
    abr: 3,
    may: 4,
    jun: 5,
    jul: 6,
    ago: 7,
    set: 8,
    sep: 8,
    oct: 9,
    nov: 10,
    dic: 11,
};

/** La hora de Lima (UTC−5, sin horario de verano) como instante; `null` si la fecha no existe. */
const limaTime = (year: number, month: number, day: number, hours: number, minutes: number) => {
    if (month < 0 || month > 11 || hours > 23 || minutes > 59) return null;
    const calendar = new Date(Date.UTC(year, month, day));
    if (calendar.getUTCMonth() !== month || calendar.getUTCDate() !== day) return null;
    return new Date(Date.UTC(year, month, day, hours, minutes) + 5 * 3_600_000);
};

const to24h = (hours: number, meridiem: string | undefined) => {
    if (!meridiem) return hours;
    const pm = meridiem.startsWith('p');
    if (hours === 12) return pm ? 12 : 0;
    return pm ? hours + 12 : hours;
};

const parseDate = (text: string): Date | null => {
    const time = /(\d{1,2})\s*[:.]\s*(\d{2})\s*(a\.?\s*m\.?|p\.?\s*m\.?)?/.exec(text);
    const named =
        /(\d{1,2})\s*(?:de\s+)?(ene|feb|mar|abr|may|jun|jul|ago|set|sep|oct|nov|dic)[a-z]*\.?\s*(?:de\s+)?(\d{4})/.exec(
            text,
        );
    const numeric = /(\d{1,2})\/(\d{1,2})\/(\d{4})/.exec(text);
    let year: number;
    let month: number;
    let day: number;
    if (named) {
        day = Number(named[1]);
        month = months[named[2]];
        year = Number(named[3]);
    } else if (numeric) {
        day = Number(numeric[1]);
        month = Number(numeric[2]) - 1;
        year = Number(numeric[3]);
    } else {
        return null;
    }
    // Sin la hora no se puede comparar con la orden: la fecha queda sin leer.
    if (!time) return null;
    const meridiem = time[3]?.replace(/[\s.]/g, '');
    return limaTime(year, month, day, to24h(Number(time[1]), meridiem), Number(time[2]));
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
    if (!/[a-z]{2}/.test(value) || /\d/.test(value)) return false;
    if (labelWords.some((word) => value.includes(word))) return false;
    // Un nombre: letras, espacios, puntos de las iniciales y el «…» de un recorte.
    return /^[a-zñ .'…-]{3,80}$/.test(value.replace(/\.{3}$/, ''));
};

/**
 * Saca los datos de la captura a partir del texto que leyó el OCR: la pantalla «¡Yapeaste!» de Yape
 * (y sus variantes de tema claro y oscuro, recortada o con zoom). Función pura: no guarda nada.
 */
export const parseYapeProof = (text: string): PaymentProofReading => {
    const lines = text
        .split(/\r?\n/)
        .map((line) => line.replace(/[ \t]+/g, ' ').trim())
        .filter(Boolean);
    const plainLines = lines.map(plain);

    // Monto: el primer «S/» con un número (a veces el OCR lee «S/.» o «S /»).
    let amount: number | null = null;
    let amountLine = -1;
    plainLines.some((line, index) => {
        const match = /s\s*\/\s*\.?\s*(\d[\d.,\s]*\d|\d)/.exec(line);
        const value = match ? parseSolesText(match[1]) : null;
        if (value === null) return false;
        amount = value;
        amountLine = index;
        return true;
    });

    // Código de seguridad: después de la etiqueta, en su línea o en una de las dos siguientes, una
    // línea con solo 3 dígitos («528», «5 2 8» o «| 5 | 2 | 8 |»). Un monto o una hora no cuentan.
    let securityCode: string | null = null;
    const codeLabel = plainLines.findIndex((line) => /c[o0]digo\s+de\s+seguridad/.test(line));
    if (codeLabel >= 0) {
        const after = plainLines[codeLabel].replace(/.*c[o0]digo\s+de\s+seguridad\s*:?/, '');
        const candidates = [after, ...plainLines.slice(codeLabel + 1, codeLabel + 3)];
        candidates.some((candidate) => {
            const match = /^[\s|]*(\d)[\s|]*(\d)[\s|]*(\d)[\s|]*$/.exec(candidate);
            if (!match) return false;
            securityCode = `${match[1]}${match[2]}${match[3]}`;
            return true;
        });
    }

    // Número de operación: en la línea de la etiqueta o en la siguiente.
    let operationNumber: string | null = null;
    const operationLabel = plainLines.findIndex((line) => /operaci[o0]n/.test(line));
    if (operationLabel >= 0) {
        const after = plainLines[operationLabel].replace(/.*operaci[o0]n\s*:?/, '');
        [after, plainLines[operationLabel + 1] ?? ''].some((candidate) => {
            const match = /(\d{4,20})/.exec(candidate.replace(/\s+/g, ''));
            if (!match) return false;
            operationNumber = match[1];
            return true;
        });
    }

    // Fecha: la primera línea con un día, mes y año.
    let paidAt: Date | null = null;
    plainLines.some((line) => {
        paidAt = parseDate(line);
        return paidAt !== null;
    });

    // Destinatario: la primera línea con forma de nombre después del monto (o antes, si no hay monto).
    const start = amountLine >= 0 ? amountLine + 1 : 0;
    const recipientLine = lines.slice(start).find(looksLikeName) ?? null;
    const recipient = recipientLine
        ? recipientLine
              .replace(/\s+/g, ' ')
              .replace(/(\.\.\.|…)$/, '')
              .trim()
        : null;

    return { amount, paidAt, recipient, operationNumber, securityCode };
};

// ── Comparación con la orden ───────────────────────────────────────────────────────────────────

const nameTokens = (name: string) =>
    plain(name)
        .replace(/[^a-zñ .]/g, ' ')
        .split(/[\s.]+/)
        .filter(Boolean);

/**
 * ¿El destinatario que muestra Yape es el titular? Tolerante a tildes, mayúsculas y recortes, en el
 * mismo orden que el titular: cada palabra leída es una palabra entera del titular, la inicial de una
 * («L.») o, solo la última, el comienzo de una de al menos 3 letras (el recorte: «Quisp»). Al menos
 * una palabra entera debe coincidir, y dos palabras si el titular tiene más de una.
 */
export const recipientMatches = (read: string, holder: string) => {
    const readTokens = nameTokens(read);
    const holderTokens = nameTokens(holder);
    if (!readTokens.length || !holderTokens.length) return false;
    let next = 0;
    let whole = 0;
    const matched = readTokens.every((token, position) => {
        const last = position === readTokens.length - 1;
        const found = holderTokens.findIndex(
            (candidate, index) =>
                index >= next &&
                (candidate === token ||
                    (token.length === 1 && candidate.startsWith(token)) ||
                    (last && token.length >= 3 && candidate.startsWith(token))),
        );
        if (found < 0) return false;
        if (holderTokens[found] === token && token.length > 1) whole += 1;
        next = found + 1;
        return true;
    });
    return matched && whole >= 1 && readTokens.length >= Math.min(2, holderTokens.length);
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

/**
 * El resultado de la lectura: `ilegible` si no se leyó ni el monto, ni el código ni la operación;
 * `coincide` solo si se comprobó todo (monto, destinatario, fecha y código) sin motivos; si no,
 * `revisar` con sus motivos.
 */
export const checkPaymentProof = (
    reading: PaymentProofReading,
    expected: PaymentProofExpectation,
): { check: PaymentProofCheck; reasons: PaymentProofReason[] } => {
    const reasons = new Set<PaymentProofReason>();
    if (expected.imageReused) reasons.add('image_reused');
    if (expected.operationReused) reasons.add('operation_reused');
    const nothingRead =
        reading.amount === null &&
        reading.securityCode === null &&
        reading.operationNumber === null;
    if (nothingRead)
        return { check: 'ilegible', reasons: reasonOrder.filter((reason) => reasons.has(reason)) };

    if (reading.amount === null) reasons.add('amount_unread');
    else if (Math.round(reading.amount * 100) !== Math.round(expected.total * 100))
        reasons.add('amount_mismatch');
    if (!reading.recipient || !expected.holder) reasons.add('recipient_unread');
    else if (!recipientMatches(reading.recipient, expected.holder))
        reasons.add('recipient_mismatch');
    if (!reading.paidAt) reasons.add('date_unread');
    else {
        // Yape muestra la hora al minuto: un pago en el mismo minuto de la orden no es «anterior».
        const created = expected.orderCreatedAt.getTime();
        const paid = reading.paidAt.getTime();
        if (
            paid + 60_000 <= created ||
            paid > created + PAYMENT_PROOF_MAX_DELAY_HOURS * 3_600_000
        ) {
            reasons.add('date_out_of_range');
        }
    }
    if (reading.securityCode === null) reasons.add('security_code_missing');
    const sorted = reasonOrder.filter((reason) => reasons.has(reason));
    return { check: sorted.length ? 'revisar' : 'coincide', reasons: sorted };
};
