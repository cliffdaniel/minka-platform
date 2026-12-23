/**
 * WhatsApp notices (beta-launch, block G): six Meta utility templates that tell an adult athlete
 * about their own registration. The account opts in on its profile (off by default) with a phone
 * number; minors never receive anything. A seventh kind, `new_event`, is the Marketing template of
 * the event alerts, with its own consent (`event-alerts`). Template names, variables and their order follow
 * docs/operations/whatsapp-templates.md exactly: Meta rejects a send whose variables differ.
 */
import { isMinorOn } from './athletes';
import { readEnv } from './env';
import type { Env } from './env';
import { limaDay } from './metrics';
import { MILLISECONDS_PER_DAY, MILLISECONDS_PER_MINUTE } from './units';

/** The amount in a notice shows whole cents: two decimals. */
const AMOUNT_DECIMALS = 2;

/** Minutes before the first retry and before every later one. */
const FIRST_RETRY_DELAY_MINUTES = 5;
const LATER_RETRY_DELAY_MINUTES = 30;

/** Version of the «Recibir avisos por WhatsApp» consent. Raise it when the consent text changes. */
export const WHATSAPP_NOTICE_CONSENT_VERSION = '2026-12-17';

export const WHATSAPP_NOTICE_KINDS = [
    'registration_received',
    'payment_confirmed',
    'payment_rejected',
    'documents_pending',
    'event_reminder',
    'photos_ready',
    /** How many photos of the athlete an album has, sent when its photographer decides. */
    'photos_matched',
    /** A new event that matches the account's event alerts (a Marketing template, `event-alerts`). */
    'new_event',
] as const;

export type WhatsAppNoticeKind = (typeof WHATSAPP_NOTICE_KINDS)[number];

export const isWhatsAppNoticeKind = (value: unknown): value is WhatsAppNoticeKind =>
    typeof value === 'string' && (WHATSAPP_NOTICE_KINDS as readonly string[]).includes(value);

/** Variable with the prefix of the six notice templates' names in WhatsApp Manager. */
export const WHATSAPP_NOTICE_TEMPLATE_PREFIX_ENV = 'RUNKAY_WHATSAPP_NOTICE_TEMPLATE_PREFIX';

/**
 * The templates' prefix in WhatsApp Manager (docs/operations/whatsapp-templates.md). Until Meta
 * approves the `runkay_*` templates, the beta's `.env.beta` sets the variable to the prefix of the
 * templates Meta already approved.
 */
export const DEFAULT_WHATSAPP_NOTICE_TEMPLATE_PREFIX = 'runkay';

/** Meta template names: lower-case letters, digits and single underscores. */
const TEMPLATE_PREFIX_PATTERN = /^[a-z0-9]+(_[a-z0-9]+)*$/;
const TEMPLATE_PREFIX_MAX = 40;

const configuredPrefix = (env: Env): string | undefined => {
    const prefix = readEnv(env, WHATSAPP_NOTICE_TEMPLATE_PREFIX_ENV)?.trim();

    if (!prefix) {
        return undefined;
    }

    return prefix;
};

const validPrefix = (prefix: string) =>
    prefix.length <= TEMPLATE_PREFIX_MAX && TEMPLATE_PREFIX_PATTERN.test(prefix);

/** Why the configured prefix cannot name a template; `null` when it can (or it is unset). */
export const whatsappNoticeTemplatePrefixProblem = (env: Env): string | null => {
    const prefix = configuredPrefix(env);

    return prefix && !validPrefix(prefix)
        ? `${WHATSAPP_NOTICE_TEMPLATE_PREFIX_ENV}: only lower-case letters, digits and single underscores, up to ${TEMPLATE_PREFIX_MAX} (for example runkay).`
        : null;
};

/** The configured prefix, or the default when it is unset or invalid. */
export const whatsappNoticeTemplatePrefix = (env: Env): string => {
    const prefix = configuredPrefix(env);

    return prefix && validPrefix(prefix) ? prefix : DEFAULT_WHATSAPP_NOTICE_TEMPLATE_PREFIX;
};

/** The approved template's name in WhatsApp Manager, for example `runkay_photos_ready`. */
export const whatsappNoticeTemplate = (
    kind: WhatsAppNoticeKind,
    prefix: string = DEFAULT_WHATSAPP_NOTICE_TEMPLATE_PREFIX,
): string => `${prefix}_${kind}`;

/** Shown when the account turns the notices on without a phone number on its profile. */
export const WHATSAPP_NOTICE_PHONE_REQUIRED =
    'Para recibir avisos por WhatsApp, escribe tu celular.';

/** `{{3}}` of the event reminder when the organizer wrote no kit pickup details. */
export const WHATSAPP_NOTICE_KIT_PICKUP_FALLBACK = 'revisa los detalles en la página del evento';

/** Who greets `{{1}}` when the account has no name. */
export const WHATSAPP_NOTICE_NAME_FALLBACK = 'deportista';

/** What each notice says, besides the greeting (`{{1}}`, the recipient's first name). */
export type WhatsAppNoticeContent =
    | { kind: 'registration_received'; eventTitle: string; amount: number; link: string }
    | { kind: 'payment_confirmed'; organizerName: string; eventTitle: string; link: string }
    | {
          kind: 'payment_rejected';
          organizerName: string;
          eventTitle: string;
          reason: string;
          link: string;
      }
    | { kind: 'documents_pending'; eventTitle: string; eventDay: string; link: string }
    | { kind: 'event_reminder'; eventTitle: string; kitPickup: string | null; link: string }
    | { kind: 'photos_ready'; eventTitle: string; link: string }
    | { kind: 'photos_matched'; photos: number; eventTitle: string; link: string }
    | { kind: 'new_event'; eventTitle: string; eventDay: string; place: string; link: string };

/** Longest text Runkay puts in one variable (Meta allows more; a notice stays short). */
export const WHATSAPP_NOTICE_VARIABLE_MAX = 300;

/**
 * A template variable as Meta accepts it: no line breaks or tabs and no runs of spaces (Meta
 * rejects those), trimmed and capped. An empty value would also be rejected, so it becomes «-».
 */
export const whatsappNoticeVariable = (value: string): string => {
    const text = value.replaceAll(/\s+/g, ' ').trim();

    if (!text) {
        return '-';
    }

    return text.length > WHATSAPP_NOTICE_VARIABLE_MAX
        ? `${text.slice(0, WHATSAPP_NOTICE_VARIABLE_MAX - 1).trimEnd()}…`
        : text;
};

/** «Lucía» from «Lucía Quispe Mamani»; `deportista` if there is no name. */
export const whatsappNoticeFirstName = (name: string | null | undefined): string => {
    const firstName = name?.trim().split(/\s+/)[0];

    if (!firstName) {
        return WHATSAPP_NOTICE_NAME_FALLBACK;
    }

    return firstName;
};

/** `{{3}}` of the event reminder: the kit pickup details, or the fallback when there are none. */
const kitPickupVariable = (kitPickup: string | null): string => {
    const text = kitPickup?.trim();

    if (!text) {
        return WHATSAPP_NOTICE_KIT_PICKUP_FALLBACK;
    }

    return text;
};

/** `{{2}}` of the matched photos notice: «1 foto tuya», «3 fotos tuyas». */
export const matchedPhotosLabel = (photos: number): string =>
    photos === 1 ? '1 foto tuya' : `${photos} fotos tuyas`;

/** The template's variables in the order of docs/operations/whatsapp-templates.md. */
export const whatsappNoticeVariables = (
    name: string | null,
    content: WhatsAppNoticeContent,
): string[] => {
    const values = ((): string[] => {
        switch (content.kind) {
            case 'registration_received':
                return [content.eventTitle, content.amount.toFixed(AMOUNT_DECIMALS), content.link];
            case 'payment_confirmed':
                return [content.organizerName, content.eventTitle, content.link];
            case 'payment_rejected':
                return [
                    content.organizerName,
                    content.eventTitle,
                    content.reason.replace(/[.\s]+$/, ''),
                    content.link,
                ];
            case 'documents_pending':
                return [content.eventTitle, content.eventDay, content.link];
            case 'event_reminder':
                return [content.eventTitle, kitPickupVariable(content.kitPickup), content.link];
            case 'photos_ready':
                return [content.eventTitle, content.link];
            case 'photos_matched':
                return [matchedPhotosLabel(content.photos), content.eventTitle, content.link];
            case 'new_event':
                return [content.eventTitle, content.eventDay, content.place, content.link];
        }
    })();

    return [whatsappNoticeFirstName(name), ...values].map(whatsappNoticeVariable);
};

/** The matched photos notice as the athlete reads it, for the photographer's preview. */
export const matchedPhotosMessage = (
    name: string | null,
    content: Extract<WhatsAppNoticeContent, { kind: 'photos_matched' }>,
): string => {
    const [greeting, photos, eventTitle, link] = whatsappNoticeVariables(name, content);

    return `Hola ${greeting}, encontramos ${photos} en ${eventTitle}. Míralas aquí: ${link}`;
};

/** How many variables each template has (the greeting included). */
export const whatsappNoticeVariableCount: Record<WhatsAppNoticeKind, number> = {
    registration_received: 4,
    payment_confirmed: 4,
    payment_rejected: 5,
    documents_pending: 4,
    event_reminder: 4,
    photos_ready: 3,
    photos_matched: 4,
    new_event: 5,
};

/** «domingo 17 de enero», the event's day in Lima, for the documents notice. */
export const whatsappNoticeEventDay = (date: Date | number | string): string =>
    new Intl.DateTimeFormat('es-PE', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        timeZone: 'America/Lima',
    })
        .format(new Date(date))
        .replaceAll(',', '');

/**
 * The kit pickup details an organizer (or the Perú Trail Series import) wrote in the event's
 * description: the paragraph that starts with «Entrega de kits:», without that label and the final
 * period. `null` when there is none.
 */
export const kitPickupFromDescription = (description: string | null | undefined): string | null => {
    const paragraph = (description ?? '')
        .split(/\n\s*\n|\n/)
        .map((line) => line.trim())
        .find((line) => /^entrega de kits?\s*:/i.test(line));

    const text = paragraph
        ?.replace(/^entrega de kits?\s*:/i, '')
        .trim()
        .replace(/\.$/, '');

    if (!text) {
        return null;
    }

    return text;
};

/** What decides whether an account may receive a notice now. */
export interface WhatsAppNoticeRecipient {
    consentVersion: string | null;
    phone: string | null;
    birthDate: string | null;
    deactivated?: boolean;
}

export type WhatsAppNoticeBlock = 'no_consent' | 'no_phone' | 'minor' | 'deactivated';

/**
 * Why the account must not receive a notice, or `null` if it may: the consent must be on in the
 * current version, the profile needs a phone, and a minor (by birth date) never receives anything.
 * `consentVersion` is the version the consent must have: the notices' by default, the event
 * alerts' for `new_event` (see `eventAlertBlock`).
 */
export const whatsappNoticeBlock = (
    recipient: WhatsAppNoticeRecipient,
    now: Date | number | string,
    consentVersion: string = WHATSAPP_NOTICE_CONSENT_VERSION,
): WhatsAppNoticeBlock | null => {
    if (recipient.deactivated) {
        return 'deactivated';
    }

    if (recipient.consentVersion !== consentVersion) {
        return 'no_consent';
    }

    if (!recipient.phone?.trim()) {
        return 'no_phone';
    }

    if (isMinorOn(recipient.birthDate, now)) {
        return 'minor';
    }

    return null;
};

/** A notice is tried at most three times: the first send and two retries. */
export const WHATSAPP_NOTICE_MAX_ATTEMPTS = 3;

/** Wait before retry number `attempts` (1 after the first failure): 5 minutes, then 30. */
export const whatsappNoticeRetryDelayMs = (attempts: number): number =>
    (attempts <= 1 ? FIRST_RETRY_DELAY_MINUTES : LATER_RETRY_DELAY_MINUTES) *
    MILLISECONDS_PER_MINUTE;

/** Start of the next Lima day (Perú has no daylight saving time: UTC−5 all year). */
export const nextLimaDayStart = (at: Date | number | string): Date => {
    const today = limaDay(at);

    return new Date(Date.parse(`${today}T00:00:00-05:00`) + MILLISECONDS_PER_DAY);
};

/** Start and end (exclusive) of a Lima day `AAAA-MM-DD`. */
export const limaDayRange = (day: string): { start: Date; end: Date } => {
    const start = new Date(Date.parse(`${day}T00:00:00-05:00`));

    return { start, end: new Date(start.getTime() + MILLISECONDS_PER_DAY) };
};
