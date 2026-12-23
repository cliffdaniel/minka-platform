/**
 * Signing in with a mobile number and a one-time code. The same rules in the API (which creates,
 * sends and checks the codes) and in the web and mobile forms (which validate before sending and
 * show the messages). The number is a Peruvian mobile, like the organizer's WhatsApp.
 */
import { BRAND_NAME } from './beta.js';
import { normalizeWhatsapp } from './contact.js';
import type { LegalAcceptanceContext } from './legal.js';
import { MILLISECONDS_PER_HOUR, MILLISECONDS_PER_SECOND, SECONDS_PER_MINUTE } from './units.js';

/** Digits of the seconds in a countdown («0:05»). */
const COUNTDOWN_SECONDS_DIGITS = 2;

/** A Peruvian mobile number, without +51, in its three groups of three digits. */
const NATIONAL_MOBILE_GROUPS = /^(9\d{2})(\d{3})(\d{3})$/;

/**
 * A 9-digit Peruvian mobile that starts with 9, with or without +51. Stored as `+519XXXXXXXX`.
 * It is the same rule as the organizer's WhatsApp. (`normalizePhone`, from `registrations.ts`, also
 * accepts international numbers: it works for a contact, not for signing in with an SMS code.)
 */
export const normalizeSignInPhone = normalizeWhatsapp;

/** Digits in the code. */
export const PHONE_CODE_LENGTH = 6;
/** Minutes a code stays valid. */
export const PHONE_CODE_TTL_MINUTES = 10;
/** Attempts to type a code correctly; once they run out, the code is locked. */
export const PHONE_CODE_MAX_ATTEMPTS = 5;
/** Seconds to wait before requesting another code for the same number. */
export const PHONE_CODE_RESEND_SECONDS = 30;
/** Codes that can be requested for the same number in one hour. */
export const PHONE_CODES_PER_HOUR = 5;
/** Minutes a new, already verified number waits for the person to finish signing up. */
export const PHONE_SIGN_UP_TTL_MINUTES = 15;

export const phoneCodeChannels = ['whatsapp', 'sms'] as const;
export type PhoneCodeChannel = (typeof phoneCodeChannels)[number];

/** WhatsApp by default: it is what people use most in Peru. */
export const DEFAULT_PHONE_CODE_CHANNEL: PhoneCodeChannel = 'whatsapp';

export const phoneCodeChannelName: Record<PhoneCodeChannel, string> = {
    sms: 'SMS',
    whatsapp: 'WhatsApp',
};

export const isPhoneCodeChannel = (value: unknown): value is PhoneCodeChannel =>
    typeof value === 'string' && (phoneCodeChannels as readonly string[]).includes(value);

/** Where the legal texts were accepted when creating an account with a mobile number. */
export const PHONE_SIGN_UP_LEGAL_CONTEXT: LegalAcceptanceContext = 'phone_sign_up';

const nationalDigits = (phone: string) => phone.replaceAll(/\D/g, '').replace(/^51(?=9\d{8}$)/, '');

/**
 * `+51987654123` → `+51 9•• ••• 123`. For the screen and the server logs: a full number never goes
 * to a log.
 */
export const maskPhone = (phone: string): string => {
    const groups = NATIONAL_MOBILE_GROUPS.exec(nationalDigits(phone));

    return groups ? `+51 9•• ••• ${groups[3]}` : '+51 ••• ••• •••';
};

/** `+51987654123` → `+51 987 654 123`, to show the person their own number. */
export const formatPhone = (phone: string): string => {
    const groups = NATIONAL_MOBILE_GROUPS.exec(nationalDigits(phone));

    return groups ? `+51 ${groups[1]} ${groups[2]} ${groups[3]}` : phone;
};

/** The code without spaces or hyphens (in case «123 456» is pasted), or `null` if not 6 digits. */
export const normalizePhoneCode = (value: string): string | null => {
    const digits = value.replaceAll(/[\s-]/g, '');

    return new RegExp(`^\\d{${PHONE_CODE_LENGTH}}$`).test(digits) ? digits : null;
};

/** Why a code could not be sent or checked, or a number could not be linked. */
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

/** Text of the message with the code. It names neither the number nor the account. */
export const phoneCodeMessage = (code: string): string =>
    `Tu código de ${BRAND_NAME} es ${code}. Vence en ${PHONE_CODE_TTL_MINUTES} minutos. No lo compartas con nadie.`;

/** What is known about a code to decide whether it can still be checked. */
export interface PhoneCodeState {
    status: 'pending' | 'verified' | 'used' | 'locked' | 'replaced';
    expiresAt: Date;
    attempts: number;
}

/** Why the code can no longer be checked; `null` if it still can. */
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
 * Whether another code can be sent to a number, based on the codes already sent to it (their send
 * dates): `null` if it can, or the reason and how many seconds are left.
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

/** Seconds left before a resend is allowed, from `resendAt`. */
export const resendWaitSeconds = (resendAt: Date | string, now: Date): number =>
    Math.max(
        0,
        Math.ceil((new Date(resendAt).getTime() - now.getTime()) / MILLISECONDS_PER_SECOND),
    );

/** `30` → `0:30`, for «Reenviar en 0:30». */
export const formatCountdown = (seconds: number): string => {
    const total = Math.max(0, Math.floor(seconds));
    const minutes = Math.floor(total / SECONDS_PER_MINUTE);
    const secondsLeft = String(total % SECONDS_PER_MINUTE).padStart(COUNTDOWN_SECONDS_DIGITS, '0');

    return `${minutes}:${secondsLeft}`;
};
