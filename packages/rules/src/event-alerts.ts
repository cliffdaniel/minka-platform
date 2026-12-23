/**
 * New event alerts (web redesign, block I, approved on December 22, 2026): an adult athlete picks
 * disciplines and regions of Peru and is told when an event that matches is published. The alert
 * goes by WhatsApp (template `runkay_new_event`, a Marketing template) once the owner turns
 * `RUNKAY_EVENT_ALERTS_WHATSAPP` on; until then, and always as well, it is a bell notification.
 * Off by default; turning it on needs the consent below and a phone on the profile. Minors never
 * receive anything. The API and the web check the settings with `checkEventAlertSettings`.
 */
import { isPeruRegion, regionForCity } from './athlete-regions.js';
import type { PeruRegion } from './athlete-regions.js';
import { readEnv } from './env.js';
import type { Env } from './env.js';
import type { FieldErrors, FormCheck } from './form-check.js';
import { whatsappNoticeBlock } from './whatsapp-notices.js';
import type { WhatsAppNoticeBlock, WhatsAppNoticeRecipient } from './whatsapp-notices.js';

/** Version of the event alerts consent. Raise it when `EVENT_ALERT_CONSENT_TEXT` changes. */
export const EVENT_ALERT_CONSENT_VERSION = '2026-12-22';

export const EVENT_ALERT_CONSENT_TEXT =
    'Acepto recibir por WhatsApp avisos de nuevos eventos de las disciplinas y lugares que elegí. Puedo desactivarlos cuando quiera.';

/** Regions an account can pick; none means all of Peru. */
export const EVENT_ALERT_MAX_REGIONS = 5;

/** The disciplines an alert can follow: the sports an event can have (the API's `EventSport`). */
export const EVENT_ALERT_DISCIPLINES = [
    'running',
    'athletics',
    'trail',
    'triathlon',
    'duathlon',
    'cycling',
    'swimming',
    'fitness',
    'other',
] as const;

export type EventAlertDiscipline = (typeof EVENT_ALERT_DISCIPLINES)[number];

export const isEventAlertDiscipline = (value: unknown): value is EventAlertDiscipline =>
    typeof value === 'string' && (EVENT_ALERT_DISCIPLINES as readonly string[]).includes(value);

export const eventAlertDisciplineLabels: Record<EventAlertDiscipline, string> = {
    running: 'Running',
    athletics: 'Atletismo',
    trail: 'Trail',
    triathlon: 'Triatlón',
    duathlon: 'Duatlón',
    cycling: 'Ciclismo',
    swimming: 'Natación',
    fitness: 'Fitness competitivo',
    other: 'Otra disciplina',
};

export const EVENT_ALERT_DISCIPLINE_REQUIRED = 'Elige al menos una disciplina.';
export const EVENT_ALERT_DISCIPLINE_UNKNOWN = 'Elige las disciplinas de la lista.';
export const EVENT_ALERT_REGION_UNKNOWN = 'Elige las regiones del Perú de la lista.';
export const EVENT_ALERT_TOO_MANY_REGIONS = `Elige hasta ${EVENT_ALERT_MAX_REGIONS} regiones, o ninguna para todo el Perú.`;
export const EVENT_ALERT_CONSENT_REQUIRED =
    'Para activar los avisos, acepta recibirlos por WhatsApp.';

/** What the settings form (or the API) receives: anything, until it is checked. */
export interface EventAlertSettingsInput {
    enabled?: unknown;
    disciplines?: unknown;
    regions?: unknown;
    consentVersion?: unknown;
}

/** Checked settings. `consentVersion` is the current one when enabled, `null` when off. */
export interface EventAlertSettingsValues {
    enabled: boolean;
    disciplines: EventAlertDiscipline[];
    regions: PeruRegion[];
    consentVersion: string | null;
}

/** The distinct strings of a list, in order; `null` when it is not a list of strings. */
const stringList = (value: unknown): string[] | null => {
    if (value === undefined || value === null) {
        return [];
    }

    if (!Array.isArray(value) || value.some((item) => typeof item !== 'string')) {
        return null;
    }

    return [...new Set((value as string[]).map((item) => item.trim()).filter(Boolean))];
};

const checkDisciplines = (
    value: unknown,
    enabled: boolean,
): { error?: string; disciplines: EventAlertDiscipline[] } => {
    const list = stringList(value);

    if (!list?.every(isEventAlertDiscipline)) {
        return { error: EVENT_ALERT_DISCIPLINE_UNKNOWN, disciplines: [] };
    }

    if (enabled && !list.length) {
        return { error: EVENT_ALERT_DISCIPLINE_REQUIRED, disciplines: [] };
    }

    return { disciplines: list };
};

const checkRegions = (value: unknown): { error?: string; regions: PeruRegion[] } => {
    const list = stringList(value);

    if (!list?.every(isPeruRegion)) {
        return { error: EVENT_ALERT_REGION_UNKNOWN, regions: [] };
    }

    if (list.length > EVENT_ALERT_MAX_REGIONS) {
        return { error: EVENT_ALERT_TOO_MANY_REGIONS, regions: [] };
    }

    return { regions: list };
};

/**
 * Checks the alert settings: known disciplines (at least one when enabled), regions of Peru (at
 * most `EVENT_ALERT_MAX_REGIONS`; none means all of Peru) and, to enable them, the current consent
 * version. Turning them off keeps the chosen disciplines and regions and withdraws the consent. The
 * phone is checked by the API, which knows the profile.
 */
export const checkEventAlertSettings = (
    input: EventAlertSettingsInput,
): FormCheck<EventAlertSettingsInput, EventAlertSettingsValues> => {
    const enabled = input.enabled === true;
    const errors: FieldErrors<EventAlertSettingsInput> = {};
    const { error: disciplineError, disciplines } = checkDisciplines(input.disciplines, enabled);
    const { error: regionError, regions } = checkRegions(input.regions);

    if (disciplineError) {
        errors.disciplines = disciplineError;
    }

    if (regionError) {
        errors.regions = regionError;
    }

    if (enabled && input.consentVersion !== EVENT_ALERT_CONSENT_VERSION) {
        errors.consentVersion = EVENT_ALERT_CONSENT_REQUIRED;
    }

    return {
        errors,
        values: {
            enabled,
            disciplines,
            regions,
            consentVersion: enabled ? EVENT_ALERT_CONSENT_VERSION : null,
        },
    };
};

/** What decides whether a subscription follows an event. */
export interface EventAlertSubscription {
    enabled: boolean;
    disciplines: readonly string[];
    regions: readonly string[];
}

/**
 * Whether a published event matches the subscription: it is on, follows the event's sport and
 * either has no regions (all of Peru) or has the region of the event's city. A city whose region
 * is not recognized only matches subscriptions for all of Peru.
 */
export const eventAlertMatches = (
    subscription: EventAlertSubscription,
    event: { sport: string; city: string | null | undefined },
): boolean => {
    if (!subscription.enabled || !subscription.disciplines.includes(event.sport)) {
        return false;
    }

    if (!subscription.regions.length) {
        return true;
    }

    const region = regionForCity(event.city);

    return region !== null && subscription.regions.includes(region);
};

/** «Trail», «Trail o Running», «Trail, Running o Ciclismo». */
const orList = (items: readonly string[]): string =>
    items.length > 1 ? `${items.slice(0, -1).join(', ')} o ${items.at(-1)}` : (items[0] ?? '');

/**
 * «Te avisamos cuando se publique un evento de Trail o Running en Cusco o Arequipa.» (or «en todo
 * el Perú» without regions). Empty when there is no discipline.
 */
export const eventAlertSummary = ({
    disciplines,
    regions,
}: {
    disciplines: readonly string[];
    regions: readonly string[];
}): string => {
    const names = disciplines
        .filter(isEventAlertDiscipline)
        .map((sport) => eventAlertDisciplineLabels[sport]);

    if (!names.length) {
        return '';
    }

    const where = regions.length ? `en ${orList(regions)}` : 'en todo el Perú';

    return `Te avisamos cuando se publique un evento de ${orList(names)} ${where}.`;
};

/** «Nuevo evento de Trail en Cusco», the bell's title (without the city when there is none). */
export const eventAlertNoticeTitle = (event: {
    sport: string;
    city: string | null | undefined;
}): string => {
    const city = event.city?.trim();

    const discipline =
        isEventAlertDiscipline(event.sport) && event.sport !== 'other'
            ? ` de ${eventAlertDisciplineLabels[event.sport]}`
            : '';

    return `Nuevo evento${discipline}${city ? ` en ${city}` : ''}`;
};

/** «Plaza de Armas, Cusco»: the event's place for the WhatsApp notice; «por confirmar» if none. */
export const eventAlertPlace = (event: {
    location: string | null | undefined;
    city: string | null | undefined;
}): string => {
    const location = event.location?.trim();
    const city = event.city?.trim();

    if (location && city && !location.toLowerCase().includes(city.toLowerCase())) {
        return `${location}, ${city}`;
    }

    const place = [location, city].find((text) => text !== undefined && text.length > 0);

    return place ?? 'por confirmar';
};

/** Variable that sends the alerts by WhatsApp once Meta approved `runkay_new_event`. */
export const EVENT_ALERTS_WHATSAPP_ENV = 'RUNKAY_EVENT_ALERTS_WHATSAPP';

/** `RUNKAY_EVENT_ALERTS_WHATSAPP=on` sends them by WhatsApp; anything else (default): bell only. */
export const eventAlertsByWhatsApp = (env: Env): boolean =>
    readEnv(env, EVENT_ALERTS_WHATSAPP_ENV)?.trim().toLowerCase() === 'on';

/** Share of the daily WhatsApp notice cap that event alerts may use: the rest stays for payments. */
const EVENT_ALERT_CAP_SHARE = 0.5;

/** How many event alerts may go out per Lima day within the daily notice cap. */
export const eventAlertDailyLimit = (noticeDailyLimit: number): number =>
    Math.floor(Math.max(0, noticeDailyLimit) * EVENT_ALERT_CAP_SHARE);

/** What decides whether an account may receive a new event alert by WhatsApp now. */
export type EventAlertRecipient = Omit<WhatsAppNoticeRecipient, 'consentVersion'> & {
    /** The alerts consent of an enabled subscription; `null` when the alerts are off. */
    alertConsentVersion: string | null;
};

/**
 * Why the account must not receive an event alert, or `null` if it may: the alerts must be on with
 * the current consent, the profile needs a phone, and a minor never receives anything.
 */
export const eventAlertBlock = (
    recipient: EventAlertRecipient,
    now: Date | number | string,
): WhatsAppNoticeBlock | null =>
    whatsappNoticeBlock(
        { ...recipient, consentVersion: recipient.alertConsentVersion },
        now,
        EVENT_ALERT_CONSENT_VERSION,
    );
