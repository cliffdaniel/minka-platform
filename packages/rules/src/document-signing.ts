/**
 * An event's documents to sign (liability waiver, guardian authorization…) and their electronic
 * signature. Runkay stores the original PDF, adds a signature page to it and records the evidence
 * of each signature. The texts always say «firma electrónica» (Law 27269 and its regulations).
 * Pending legal review.
 */
import { BRAND_NAME } from './beta.js';
import { BYTES_PER_KILOBYTE, BYTES_PER_MEGABYTE } from './file-sizes.js';
import { LIMA_UTC_OFFSET_MS } from './units.js';

const EVENT_DOCUMENT_MAX_MEGABYTES = 10;
const SIGNATURE_IMAGE_MAX_KILOBYTES = 60;

/** The code is shown in two groups of 5 characters, easier to dictate. */
const VERIFICATION_CODE_GROUP_LENGTH = 5;

/** At most four initials: two given names and two surnames. */
const SIGNER_INITIALS_MAX = 4;

/** Hours on a 12-hour clock. */
const HOURS_PER_HALF_DAY = 12;

/** Minutes always take two digits: «9:05». */
const MINUTE_DIGITS = 2;

/** A PDF of up to 10 MB. */
export const EVENT_DOCUMENT_MAX_BYTES = EVENT_DOCUMENT_MAX_MEGABYTES * BYTES_PER_MEGABYTE;
export const EVENT_DOCUMENT_TITLE_MAX_LENGTH = 120;
/**
 * Image of the drawn signature (PNG), before the server crops and re-encodes it.
 * In base64 it fits within the API's 100 KB limit for the JSON body.
 */
export const SIGNATURE_IMAGE_MAX_BYTES = SIGNATURE_IMAGE_MAX_KILOBYTES * BYTES_PER_KILOBYTE;
export const TYPED_SIGNATURE_MAX_LENGTH = 120;

/** Who signs a document. */
export const DOCUMENT_SIGNER_KINDS = ['adults', 'guardians', 'both'] as const;
export type DocumentSignerKind = (typeof DOCUMENT_SIGNER_KINDS)[number];

export const documentSignerLabels: Record<DocumentSignerKind, string> = {
    adults: 'Cada participante adulto',
    guardians: 'El apoderado de cada menor',
    both: 'Los dos: cada adulto y el apoderado de cada menor',
};

export const isDocumentSignerKind = (value: unknown): value is DocumentSignerKind =>
    typeof value === 'string' && (DOCUMENT_SIGNER_KINDS as readonly string[]).includes(value);

/** Whether the registration (of a minor or of an adult) needs this document signed. */
export const registrationNeedsDocument = (signers: DocumentSignerKind, minor: boolean): boolean =>
    signers === 'both' || (minor ? signers === 'guardians' : signers === 'adults');

/** The person signs (adult) or their guardian does (minor). */
export type DocumentSignerRole = 'participant' | 'guardian';
export const signerRoleFor = (minor: boolean): DocumentSignerRole =>
    minor ? 'guardian' : 'participant';

/** How they signed: with a finger or the mouse, or by typing their name. */
export const SIGNATURE_METHODS = ['drawn', 'typed'] as const;
export type SignatureMethod = (typeof SIGNATURE_METHODS)[number];

/** The channel that delivered the code confirming the signature. */
export type SigningCodeChannel = 'email' | 'whatsapp';

export const SIGNATURES_PENDING_LABEL = 'Falta firmar';
export const SIGNING_STEP_TITLE = 'Firma los documentos';
export const DOCUMENT_READ_CONFIRMATION = 'Leí el documento completo';
export const ELECTRONIC_SIGNATURE_NOTICE = `Firmas con una firma electrónica (Ley 27269 y su reglamento). ${BRAND_NAME} agrega al documento una hoja de firmas con un código para verificarlo.`;

/** «Firmo como apoderado de Mateo Mendoza Torres». */
export const guardianSignatureLabel = (minorName: string): string =>
    `Firmo como apoderado de ${minorName}`;

/**
 * What the athlete sees for a registration that still needs a signature and that they cannot sign
 * from their account.
 */
export const signsFromOwnAccount = (name: string): string =>
    `${name} lo firma desde su propia cuenta de ${BRAND_NAME}.`;

export const documentMessages = {
    missing: 'Elige el PDF del documento.',
    type: 'El documento debe ser un PDF.',
    size: 'El PDF pesa más de 10 MB.',
    unreadable: 'No pudimos abrir el PDF. Revisa que no esté dañado ni protegido con contraseña.',
    title: `Escribe un título de hasta ${EVENT_DOCUMENT_TITLE_MAX_LENGTH} caracteres.`,
    signers: 'Elige quién firma.',
    signed: 'Este documento ya tiene firmas: sube una versión nueva.',
    notRead: `Marca «${DOCUMENT_READ_CONFIRMATION}» antes de firmar.`,
    signature: 'Dibuja tu firma o escribe tu nombre completo.',
    nothingToSign: 'No tienes este documento por firmar.',
    noChannel: 'Tu cuenta no tiene correo ni celular para enviarte el código.',
    outdated: 'El organizador subió una versión nueva del documento. Léela antes de firmar.',
    zipTooLarge:
        'Son demasiados documentos firmados para un solo ZIP. Descárgalos de a uno desde la lista.',
    dailyLimit:
        'Por hoy no podemos enviar más códigos por WhatsApp. Vuelve a intentarlo mañana o agrega un correo en «Mi cuenta».',
    hourlyLimit: 'Pediste demasiados códigos. Vuelve a intentarlo en una hora.',
} as const;

/** `jdaniel@gmail.com` → `j•••@gmail.com`. For the screen and the signature page. */
export const maskEmail = (email: string): string => {
    const at = email.lastIndexOf('@');

    if (at < 1) {
        return '•••';
    }

    return `${email[0]}•••${email.slice(at)}`;
};

/** Verification code: 10 characters with no easily confused ones (no 0, O, 1, I, L). */
export const VERIFICATION_CODE_ALPHABET = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
export const VERIFICATION_CODE_LENGTH = 10;

/** As typed or copied, without spaces or hyphens, in uppercase. `null` if it is malformed. */
export const normalizeVerificationCode = (value: string | null | undefined): string | null => {
    const code = (value ?? '').replaceAll(/[\s-]/g, '').toUpperCase();

    if (code.length !== VERIFICATION_CODE_LENGTH) {
        return null;
    }

    return Array.from(code).every((char) => VERIFICATION_CODE_ALPHABET.includes(char))
        ? code
        : null;
};

/** `ABCDE23456` → `ABCDE-23456`, easier to dictate. */
export const formatVerificationCode = (code: string): string =>
    `${code.slice(0, VERIFICATION_CODE_GROUP_LENGTH)}-${code.slice(VERIFICATION_CODE_GROUP_LENGTH)}`;

/** All the public page shows of the signer: «María Luisa Quispe» → «M. L. Q.». */
export const signerInitials = (name: string): string =>
    name
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, SIGNER_INITIALS_MAX)
        .map((word) => `${word[0].toUpperCase()}.`)
        .join(' ');

const months = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'set', 'oct', 'nov', 'dic'];

/**
 * Lima date and time («17 dic. 2026, 9:11 a. m.»), the same on the server, in the browser and in
 * a PDF. `Intl` changes the spaces in «a. m.» depending on the ICU version. Peru does not change
 * its clocks: UTC−5.
 */
export const limaDateTime = (at: string | Date): string => {
    const lima = new Date(
        (typeof at === 'string' ? Date.parse(at) : at.getTime()) + LIMA_UTC_OFFSET_MS,
    );

    const hours = lima.getUTCHours();

    const twelve =
        hours % HOURS_PER_HALF_DAY === 0 ? HOURS_PER_HALF_DAY : hours % HOURS_PER_HALF_DAY;

    const minutes = String(lima.getUTCMinutes()).padStart(MINUTE_DIGITS, '0');

    return `${lima.getUTCDate()} ${months[lima.getUTCMonth()]}. ${lima.getUTCFullYear()}, ${twelve}:${minutes} ${hours < HOURS_PER_HALF_DAY ? 'a. m.' : 'p. m.'}`;
};

/**
 * The user agent the Runkay app sends when it signs (`RunkayApp (Android 14)`,
 * `RunkayApp (iPhone; iOS 18.1)`), so the evidence says «App de Runkay en Android» instead of the
 * HTTP library's name.
 */
export const RUNKAY_APP_USER_AGENT = 'RunkayApp';

/** A name and the mark in the user agent that gives it away. */
interface UserAgentMark {
    pattern: RegExp;
    name: string;
}

/**
 * Browsers in the order they are checked: Edge, Opera and Samsung Internet also say «Chrome» and
 * «Safari».
 */
const BROWSER_MARKS: readonly UserAgentMark[] = [
    { pattern: /Edg\//, name: 'Edge' },
    { pattern: /OPR\/|Opera/, name: 'Opera' },
    { pattern: /SamsungBrowser/, name: 'Samsung Internet' },
    { pattern: /Firefox\//, name: 'Firefox' },
    { pattern: /Chrome\/|CriOS/, name: 'Chrome' },
    { pattern: /Safari\//, name: 'Safari' },
];

/** Systems in the order they are checked: Android also says «Linux» and iOS says «Mac OS X». */
const SYSTEM_MARKS: readonly UserAgentMark[] = [
    { pattern: /Android/, name: 'Android' },
    { pattern: /iPhone|iPad|iPod/, name: 'iOS' },
    { pattern: /Windows/, name: 'Windows' },
    { pattern: /Mac OS X|Macintosh/, name: 'macOS' },
    { pattern: /Linux/, name: 'Linux' },
];

const markedName = (agent: string, marks: readonly UserAgentMark[]): string | undefined =>
    marks.find(({ pattern }) => pattern.test(agent))?.name;

const browserName = (agent: string): string => {
    if (agent.startsWith(RUNKAY_APP_USER_AGENT)) {
        return `App de ${BRAND_NAME}`;
    }

    return markedName(agent, BROWSER_MARKS) ?? 'Otro navegador';
};

/**
 * Browser and system in a few words for the evidence («Chrome en Android»), without storing the
 * full user agent.
 */
export const deviceSummary = (userAgent: string | null | undefined): string => {
    const agent = userAgent ?? '';

    if (!agent) {
        return 'Desconocido';
    }

    return `${browserName(agent)} en ${markedName(agent, SYSTEM_MARKS) ?? 'otro sistema'}`;
};

/** Text of the e-mail or WhatsApp message with the signing code. It does not name the document. */
export const signingCodeMessage = (code: string, minutes: number): string =>
    `Tu código para firmar en ${BRAND_NAME} es ${code}. Vence en ${minutes} minutos. No lo compartas con nadie.`;
