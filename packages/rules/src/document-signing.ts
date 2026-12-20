/**
 * Documentos para firmar de un evento (deslinde, autorización del apoderado…) y su firma electrónica.
 * Runkay guarda el PDF original, le agrega una hoja de firmas y anota la evidencia de cada firma.
 * Los textos dicen siempre «firma electrónica» (Ley 27269 y su reglamento). Pendiente de revisión legal.
 */

/** PDF de hasta 10 MB. */
import { BRAND_NAME } from './beta';
export const EVENT_DOCUMENT_MAX_BYTES = 10 * 1024 * 1024;
export const EVENT_DOCUMENT_TITLE_MAX_LENGTH = 120;
/**
 * Imagen de la firma dibujada (PNG), antes de que el servidor la recorte y la vuelva a codificar.
 * En base64 cabe en el límite de 100 KB del cuerpo JSON de la API.
 */
export const SIGNATURE_IMAGE_MAX_BYTES = 60 * 1024;
export const TYPED_SIGNATURE_MAX_LENGTH = 120;

/** Quién firma un documento. */
export const DOCUMENT_SIGNER_KINDS = ['adults', 'guardians', 'both'] as const;
export type DocumentSignerKind = (typeof DOCUMENT_SIGNER_KINDS)[number];

export const documentSignerLabels: Record<DocumentSignerKind, string> = {
    adults: 'Cada participante adulto',
    guardians: 'El apoderado de cada menor',
    both: 'Los dos: cada adulto y el apoderado de cada menor',
};

export const isDocumentSignerKind = (value: unknown): value is DocumentSignerKind =>
    typeof value === 'string' && (DOCUMENT_SIGNER_KINDS as readonly string[]).includes(value);

/** Si la inscripción (de un menor o de un adulto) necesita este documento firmado. */
export const registrationNeedsDocument = (signers: DocumentSignerKind, minor: boolean) =>
    signers === 'both' || (minor ? signers === 'guardians' : signers === 'adults');

/** Firma la persona misma (adulto) o su apoderado (menor). */
export type DocumentSignerRole = 'participant' | 'guardian';
export const signerRoleFor = (minor: boolean): DocumentSignerRole => (minor ? 'guardian' : 'participant');

/** Cómo firmó: con el dedo o el mouse, o escribiendo su nombre. */
export const SIGNATURE_METHODS = ['drawn', 'typed'] as const;
export type SignatureMethod = (typeof SIGNATURE_METHODS)[number];

/** Por dónde llegó el código que confirma la firma. */
export type SigningCodeChannel = 'email' | 'whatsapp';

export const SIGNATURES_PENDING_LABEL = 'Falta firmar';
export const SIGNING_STEP_TITLE = 'Firma los documentos';
export const DOCUMENT_READ_CONFIRMATION = 'Leí el documento completo';
export const ELECTRONIC_SIGNATURE_NOTICE =
    `Firmas con una firma electrónica (Ley 27269 y su reglamento). ${BRAND_NAME} agrega al documento una hoja de firmas con un código para verificarlo.`;

/** «Firmo como apoderado de Mateo Mendoza Torres». */
export const guardianSignatureLabel = (minorName: string) => `Firmo como apoderado de ${minorName}`;

/** Lo que el deportista ve de una inscripción que le falta firmar y no puede firmar desde su cuenta. */
export const signsFromOwnAccount = (name: string) =>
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
    zipTooLarge: 'Son demasiados documentos firmados para un solo ZIP. Descárgalos de a uno desde la lista.',
    dailyLimit:
        'Por hoy no podemos enviar más códigos por WhatsApp. Vuelve a intentarlo mañana o agrega un correo en «Mi cuenta».',
    hourlyLimit: 'Pediste demasiados códigos. Vuelve a intentarlo en una hora.',
} as const;

/** `jdaniel@gmail.com` → `j•••@gmail.com`. Para la pantalla y la hoja de firmas. */
export const maskEmail = (email: string) => {
    const at = email.lastIndexOf('@');
    if (at < 1) return '•••';
    return `${email[0]}•••${email.slice(at)}`;
};

/** Código de verificación: 10 caracteres sin letras que se confunden (sin 0, O, 1, I, L). */
export const VERIFICATION_CODE_ALPHABET = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
export const VERIFICATION_CODE_LENGTH = 10;

/** Como se escribió o copió: sin espacios ni guiones, en mayúsculas. `null` si no tiene la forma. */
export const normalizeVerificationCode = (value: string | null | undefined) => {
    const code = (value ?? '').replace(/[\s-]/g, '').toUpperCase();
    if (code.length !== VERIFICATION_CODE_LENGTH) return null;
    return [...code].every((char) => VERIFICATION_CODE_ALPHABET.includes(char)) ? code : null;
};

/** `ABCDE23456` → `ABCDE-23456`, más fácil de dictar. */
export const formatVerificationCode = (code: string) => `${code.slice(0, 5)}-${code.slice(5)}`;

/** Lo único que se muestra de quien firmó en la página pública: «María Luisa Quispe» → «M. L. Q.». */
export const signerInitials = (name: string) =>
    name
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 4)
        .map((word) => `${word[0].toUpperCase()}.`)
        .join(' ');

const months = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'set', 'oct', 'nov', 'dic'];

/**
 * Fecha y hora de Lima («17 dic. 2026, 9:11 a. m.») igual en el servidor, en el navegador y en un PDF.
 * `Intl` cambia los espacios de «a. m.» según la versión de ICU. El Perú no cambia de hora: UTC−5.
 */
export const limaDateTime = (at: string | Date) => {
    const lima = new Date((typeof at === 'string' ? Date.parse(at) : at.getTime()) - 5 * 3_600_000);
    const hours = lima.getUTCHours();
    const twelve = hours % 12 === 0 ? 12 : hours % 12;
    const minutes = String(lima.getUTCMinutes()).padStart(2, '0');
    return `${lima.getUTCDate()} ${months[lima.getUTCMonth()]}. ${lima.getUTCFullYear()}, ${twelve}:${minutes} ${hours < 12 ? 'a. m.' : 'p. m.'}`;
};

/**
 * The user agent the Runkay app sends when it signs (`RunkayApp (Android 14)`, `RunkayApp (iPhone; iOS 18.1)`),
 * so the evidence says «App de Runkay en Android» instead of the HTTP library's name.
 */
export const RUNKAY_APP_USER_AGENT = 'RunkayApp';

/**
 * The user agent of app builds made before the internal rename (December 2026). Those builds stay
 * installed next to the new app until testers remove them, so their signatures still read «App de …».
 */
export const PREVIOUS_APP_USER_AGENT = 'MinkaApp';

/**
 * Navegador y sistema en pocas palabras para la evidencia («Chrome en Android»), sin guardar el
 * user-agent completo.
 */
export const deviceSummary = (userAgent: string | null | undefined) => {
    const agent = userAgent ?? '';
    if (!agent) return 'Desconocido';
    const browser =
        agent.startsWith(RUNKAY_APP_USER_AGENT) || agent.startsWith(PREVIOUS_APP_USER_AGENT) ? `App de ${BRAND_NAME}`
        : /Edg\//.test(agent) ? 'Edge'
            : /OPR\/|Opera/.test(agent) ? 'Opera'
                : /SamsungBrowser/.test(agent) ? 'Samsung Internet'
                    : /Firefox\//.test(agent) ? 'Firefox'
                        : /Chrome\/|CriOS/.test(agent) ? 'Chrome'
                            : /Safari\//.test(agent) ? 'Safari'
                                : 'Otro navegador';
    const system =
        /Android/.test(agent) ? 'Android'
            : /iPhone|iPad|iPod/.test(agent) ? 'iOS'
                : /Windows/.test(agent) ? 'Windows'
                    : /Mac OS X|Macintosh/.test(agent) ? 'macOS'
                        : /Linux/.test(agent) ? 'Linux'
                            : 'otro sistema';
    return `${browser} en ${system}`;
};

/** Texto del correo o del WhatsApp con el código para firmar. No nombra el documento. */
export const signingCodeMessage = (code: string, minutes: number) =>
    `Tu código para firmar en ${BRAND_NAME} es ${code}. Vence en ${minutes} minutos. No lo compartas con nadie.`;
