/**
 * Entrar con el celular y un código de un solo uso. Las mismas reglas en la API (que crea, envía y
 * comprueba los códigos) y en los formularios de web y mobile (que validan antes de enviar y
 * muestran los mensajes). El número es un celular peruano, igual que el WhatsApp del organizador.
 */
import { BRAND_NAME } from './beta';
import { normalizeWhatsapp } from './contact';
import type { LegalAcceptanceContext } from './legal';
import { MILLISECONDS_PER_HOUR, MILLISECONDS_PER_SECOND, SECONDS_PER_MINUTE } from './units';

/** Digits of the seconds in a countdown («0:05»). */
const COUNTDOWN_SECONDS_DIGITS = 2;

/** A Peruvian mobile number, without +51, in its three groups of three digits. */
const NATIONAL_MOBILE_GROUPS = /^(9\d{2})(\d{3})(\d{3})$/;

/**
 * Celular peruano de 9 dígitos que empieza con 9, con o sin +51. Se guarda como `+519XXXXXXXX`.
 * Es la misma regla del WhatsApp del organizador. (`normalizePhone`, de `registrations.ts`, acepta
 * también números internacionales: sirve para un contacto, no para entrar con un código por SMS.)
 */
export const normalizeSignInPhone = normalizeWhatsapp;

/** Dígitos del código. */
export const PHONE_CODE_LENGTH = 6;
/** Minutos que vale un código. */
export const PHONE_CODE_TTL_MINUTES = 10;
/** Intentos para escribir bien un código; al agotarlos, el código queda bloqueado. */
export const PHONE_CODE_MAX_ATTEMPTS = 5;
/** Segundos que hay que esperar para pedir otro código al mismo número. */
export const PHONE_CODE_RESEND_SECONDS = 30;
/** Códigos que se pueden pedir para un mismo número en una hora. */
export const PHONE_CODES_PER_HOUR = 5;
/** Minutos que espera un número nuevo, ya verificado, a que la persona complete su registro. */
export const PHONE_SIGN_UP_TTL_MINUTES = 15;

export const phoneCodeChannels = ['whatsapp', 'sms'] as const;
export type PhoneCodeChannel = (typeof phoneCodeChannels)[number];

/** WhatsApp por defecto: es lo que más se usa en el Perú. */
export const DEFAULT_PHONE_CODE_CHANNEL: PhoneCodeChannel = 'whatsapp';

export const phoneCodeChannelName: Record<PhoneCodeChannel, string> = {
    sms: 'SMS',
    whatsapp: 'WhatsApp',
};

export const isPhoneCodeChannel = (value: unknown): value is PhoneCodeChannel =>
    typeof value === 'string' && (phoneCodeChannels as readonly string[]).includes(value);

/** Dónde se aceptaron los textos legales al crear una cuenta con el celular. */
export const PHONE_SIGN_UP_LEGAL_CONTEXT: LegalAcceptanceContext = 'phone_sign_up';

const nationalDigits = (phone: string) => phone.replaceAll(/\D/g, '').replace(/^51(?=9\d{8}$)/, '');

/**
 * `+51987654123` → `+51 9•• ••• 123`. Para la pantalla y los registros del servidor: un número
 * completo nunca va a un log.
 */
export const maskPhone = (phone: string): string => {
    const groups = NATIONAL_MOBILE_GROUPS.exec(nationalDigits(phone));

    return groups ? `+51 9•• ••• ${groups[3]}` : '+51 ••• ••• •••';
};

/** `+51987654123` → `+51 987 654 123`, para mostrarle a la persona su propio número. */
export const formatPhone = (phone: string): string => {
    const groups = NATIONAL_MOBILE_GROUPS.exec(nationalDigits(phone));

    return groups ? `+51 ${groups[1]} ${groups[2]} ${groups[3]}` : phone;
};

/** El código sin espacios ni guiones (por si se pega «123 456»), o `null` si no son 6 dígitos. */
export const normalizePhoneCode = (value: string): string | null => {
    const digits = value.replaceAll(/[\s-]/g, '');

    return new RegExp(`^\\d{${PHONE_CODE_LENGTH}}$`).test(digits) ? digits : null;
};

/** Por qué no se pudo enviar o comprobar un código, o vincular un número. */
export type PhoneSignInProblem =
    | 'invalid_phone'
    | 'invalid_channel'
    | 'invalid_code'
    | 'wrong_code'
    | 'expired'
    | 'locked'
    | 'resend_too_soon'
    | 'hourly_limit'
    | 'phone_in_use'
    | 'last_sign_in_method'
    | 'unavailable'
    | 'send_failed'
    | 'sign_up_expired'
    | 'email_in_use'
    | 'daily_limit';

export const phoneSignInMessages: Record<PhoneSignInProblem, string> = {
    invalid_phone: 'Ingresa un celular peruano de 9 dígitos que empiece con 9.',
    invalid_channel: 'Elige si quieres recibir el código por WhatsApp o por SMS.',
    invalid_code: `Escribe los ${PHONE_CODE_LENGTH} dígitos del código.`,
    wrong_code: 'El código no es correcto. Revísalo e inténtalo de nuevo.',
    expired: 'El código venció. Pide uno nuevo.',
    locked: 'Escribiste mal el código demasiadas veces. Pide uno nuevo.',
    resend_too_soon: `Espera ${PHONE_CODE_RESEND_SECONDS} segundos antes de pedir otro código.`,
    hourly_limit: 'Pediste demasiados códigos para este número. Vuelve a intentarlo en una hora.',
    phone_in_use: `Este celular ya está vinculado a otra cuenta de ${BRAND_NAME}.`,
    last_sign_in_method:
        'No puedes quitar tu celular: es tu única forma de entrar. Agrega otra antes de quitarlo.',
    unavailable: 'Pronto podrás entrar con tu celular.',
    send_failed: 'No pudimos enviar el código. Vuelve a intentarlo en unos minutos.',
    sign_up_expired: 'El registro venció. Vuelve a pedir un código.',
    email_in_use:
        'Ya existe una cuenta con ese correo. Si es tuya, entra con ella y agrega tu celular en «Mi cuenta»; si no, escribe otro correo o déjalo vacío.',
    daily_limit: 'Por hoy no podemos enviar más códigos; entra con tu correo o con Google.',
};

/** «El código no es correcto. Te quedan 3 intentos.» */
export const wrongPhoneCodeMessage = (remainingAttempts: number): string => {
    if (remainingAttempts <= 0) {
        return phoneSignInMessages.locked;
    }

    const left =
        remainingAttempts === 1
            ? 'Te queda 1 intento.'
            : `Te quedan ${remainingAttempts} intentos.`;

    return `El código no es correcto. ${left}`;
};

/** Texto del mensaje con el código. No nombra el número ni la cuenta. */
export const phoneCodeMessage = (code: string): string =>
    `Tu código de ${BRAND_NAME} es ${code}. Vence en ${PHONE_CODE_TTL_MINUTES} minutos. No lo compartas con nadie.`;

/** Lo que se sabe de un código para decidir si todavía se puede comprobar. */
export interface PhoneCodeState {
    status: 'pending' | 'verified' | 'used' | 'locked' | 'replaced';
    expiresAt: Date;
    attempts: number;
}

/** Si el código ya no se puede comprobar, por qué; `null` si sí. */
export const phoneCodeClosed = (state: PhoneCodeState, now: Date): 'expired' | 'locked' | null => {
    if (state.status === 'locked' || state.attempts >= PHONE_CODE_MAX_ATTEMPTS) {
        return 'locked';
    }

    if (state.status !== 'pending' || state.expiresAt.getTime() <= now.getTime()) {
        return 'expired';
    }

    return null;
};

/**
 * Si se puede enviar otro código a un número, según los códigos que ya se le enviaron (sus fechas
 * de envío): `null` si sí, o el motivo y cuántos segundos faltan.
 */
export const phoneCodeRequestProblem = (
    sentAt: readonly Date[],
    now: Date,
): { problem: 'resend_too_soon' | 'hourly_limit'; retryAfterSeconds: number } | null => {
    const hourAgo = now.getTime() - MILLISECONDS_PER_HOUR;

    const recent = sentAt
        .map((date) => date.getTime())
        .filter((time) => time > hourAgo)
        .sort((a, b) => a - b);

    const last = recent.at(-1);

    if (last !== undefined) {
        const wait = Math.ceil(
            (last + PHONE_CODE_RESEND_SECONDS * MILLISECONDS_PER_SECOND - now.getTime()) /
                MILLISECONDS_PER_SECOND,
        );

        if (wait > 0) {
            return { problem: 'resend_too_soon', retryAfterSeconds: wait };
        }
    }

    if (recent.length >= PHONE_CODES_PER_HOUR) {
        const oldest = recent[recent.length - PHONE_CODES_PER_HOUR];

        return {
            problem: 'hourly_limit',
            retryAfterSeconds: Math.max(
                1,
                Math.ceil(
                    (oldest + MILLISECONDS_PER_HOUR - now.getTime()) / MILLISECONDS_PER_SECOND,
                ),
            ),
        };
    }

    return null;
};

/** Segundos que faltan para poder reenviar, desde `resendAt`. */
export const resendWaitSeconds = (resendAt: Date | string, now: Date): number =>
    Math.max(
        0,
        Math.ceil((new Date(resendAt).getTime() - now.getTime()) / MILLISECONDS_PER_SECOND),
    );

/** `30` → `0:30`, para «Reenviar en 0:30». */
export const formatCountdown = (seconds: number): string => {
    const total = Math.max(0, Math.floor(seconds));
    const minutes = Math.floor(total / SECONDS_PER_MINUTE);
    const secondsLeft = String(total % SECONDS_PER_MINUTE).padStart(COUNTDOWN_SECONDS_DIGITS, '0');

    return `${minutes}:${secondsLeft}`;
};
