/**
 * Búsqueda de fotos por selfie (Bloque E3). Los datos faciales son datos sensibles: la búsqueda
 * pide consentimiento versionado, se limita a un álbum, tiene tope por hora y los datos de las fotos
 * se borran solos. Los valores que no decidió el dueño son configurables por variables de entorno.
 */

import { eventEndsAt } from './events';
import type { ManagedEvent } from './events';

type Env = Record<string, string | undefined>;

/** Versión del aviso que acepta quien busca con su selfie. Cambiarla exige aceptarlo de nuevo. */
export const FACE_SEARCH_CONSENT_VERSION = '2026-12-08';
export const faceSearchNoticePath = '/busqueda-por-selfie';

/** Días después del evento en que se borran los datos faciales de un álbum (decisión del dueño). */
export const DEFAULT_FACE_RETENTION_DAYS = 90;
/** Búsquedas por hora desde una misma IP en un mismo álbum. */
export const DEFAULT_FACE_SEARCH_HOURLY_LIMIT = 5;
/** Similitud mínima, en porcentaje, para que una foto cuente como tuya. */
export const DEFAULT_FACE_MATCH_THRESHOLD = 90;
/** Fotos que devuelve, como máximo, una búsqueda. */
export const DEFAULT_FACE_SEARCH_MAX_RESULTS = 50;
/** Peso máximo de la selfie que se sube. */
export const SELFIE_MAX_BYTES = 10 * 1024 * 1024;

interface Setting {
    env: string;
    fallback: number;
    min: number;
    max: number;
    integer: boolean;
    label: string;
}

const settings = {
    retentionDays: { env: 'MINKA_FACE_RETENTION_DAYS', fallback: DEFAULT_FACE_RETENTION_DAYS, min: 1, max: 3650, integer: true, label: 'un número entero de días entre 1 y 3650' },
    hourlyLimit: { env: 'MINKA_FACE_SEARCH_HOURLY_LIMIT', fallback: DEFAULT_FACE_SEARCH_HOURLY_LIMIT, min: 1, max: 100, integer: true, label: 'un número entero entre 1 y 100' },
    threshold: { env: 'MINKA_FACE_MATCH_THRESHOLD', fallback: DEFAULT_FACE_MATCH_THRESHOLD, min: 80, max: 100, integer: false, label: 'un porcentaje entre 80 y 100' },
    maxResults: { env: 'MINKA_FACE_SEARCH_MAX_RESULTS', fallback: DEFAULT_FACE_SEARCH_MAX_RESULTS, min: 1, max: 200, integer: true, label: 'un número entero entre 1 y 200' },
} satisfies Record<string, Setting>;

export type FaceSearchSettings = Record<keyof typeof settings, number>;

const parse = (setting: Setting, raw: string | undefined): number | null => {
    const text = raw?.trim();
    if (!text) return setting.fallback;
    const value = Number(text);
    const valid =
        Number.isFinite(value) &&
        value >= setting.min &&
        value <= setting.max &&
        (!setting.integer || Number.isInteger(value));
    return valid ? value : null;
};

/** Los valores vigentes; uno inválido usa su valor por defecto (en producción, la API no arranca). */
export const faceSearchSettings = (env: Env): FaceSearchSettings =>
    Object.fromEntries(
        Object.entries(settings).map(([key, setting]) => [key, parse(setting, env[setting.env]) ?? setting.fallback]),
    ) as FaceSearchSettings;

/** Una línea por variable inválida, para no arrancar en producción. */
export const faceSearchSettingProblems = (env: Env): string[] =>
    Object.values(settings)
        .filter((setting) => parse(setting, env[setting.env]) === null)
        .map((setting) => `${setting.env}: debe ser ${setting.label}.`);

const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * Cuándo se borran los datos faciales: `days` días después de que termina el evento (lo último entre
 * su inicio, su fin y las fechas de sus modalidades; una fecha vacía o inválida no cuenta).
 */
export const faceDataDeleteAt = (event: Pick<ManagedEvent, 'date' | 'endDate' | 'modalities'>, days: number) =>
    new Date(eventEndsAt(event) + days * DAY_MS);

/**
 * Estado de la búsqueda por selfie de un álbum:
 * - `on`: se indexa y se puede buscar.
 * - `off`: el fotógrafo no la encendió.
 * - `minors`: el evento tiene categorías de menores de 18 años; bloqueada hasta que el dueño decida.
 * - `expired`: pasó el plazo de conservación; los datos faciales se borran y no vuelve.
 * - `unavailable`: la plataforma no tiene un servicio de reconocimiento configurado.
 */
export type FaceSearchStatus = 'on' | 'off' | 'minors' | 'expired' | 'unavailable';

export const faceSearchStatus = (input: {
    enabled: boolean;
    minors: boolean;
    deleteAt: Date;
    providerReady: boolean;
    now: Date;
}): FaceSearchStatus => {
    if (input.minors) return 'minors';
    if (!input.enabled) return 'off';
    if (input.now >= input.deleteAt) return 'expired';
    if (!input.providerReady) return 'unavailable';
    return 'on';
};

/**
 * Why selfie search is blocked, for the album panel (photographer, organizer, super admin). The
 * public message (`faceSearchBlockedMessages`) speaks to athletes instead.
 */
export const faceSearchPanelMessages = {
    minors:
        'La búsqueda por selfie está bloqueada en este álbum porque el evento tiene modalidades con menores de edad: así no se procesan rostros de menores. La búsqueda por dorsal funciona igual.',
} as const;

export const faceSearchStatusLabels: Record<FaceSearchStatus, string> = {
    on: 'Activa',
    off: 'Apagada',
    minors: 'Bloqueada: evento con menores',
    expired: 'Vencida',
    unavailable: 'No disponible',
};

/** Por qué no se puede buscar, en palabras de quien busca. */
export const faceSearchMessages = {
    consent: 'Para buscar con tu selfie, acepta primero el aviso de la búsqueda por selfie.',
    outdated: 'El aviso de la búsqueda por selfie cambió: léelo y acéptalo de nuevo.',
    off: 'Este álbum no tiene búsqueda por selfie. Busca por tu número de dorsal.',
    minors: 'La búsqueda por selfie no está disponible en este evento porque tiene categorías de menores de edad. Busca por tu número de dorsal.',
    expired: 'La búsqueda por selfie de este álbum ya no está disponible: sus datos faciales se borraron. Busca por tu número de dorsal.',
    unavailable: 'La búsqueda por selfie no está disponible por ahora; busca por tu número de dorsal.',
    limit: 'Hiciste muchas búsquedas en este álbum. Vuelve a intentarlo en una hora o busca por tu número de dorsal.',
    noFace: 'No encontramos un rostro en tu selfie. Prueba con otra foto, de frente y con buena luz.',
    invalidImage: 'La selfie debe ser una foto JPEG, PNG o WebP.',
    tooLarge: `La selfie pesa demasiado: el máximo es ${SELFIE_MAX_BYTES / 1024 / 1024} MB.`,
    noResults: 'No encontramos fotos tuyas en este álbum. Prueba con otra selfie o busca por tu número de dorsal.',
    matchExpired: 'Tu búsqueda venció. Vuelve a buscar con tu selfie para comprar el paquete.',
};

export const faceSearchConsentLabel =
    'Acepto que se compare mi rostro con las fotos de este álbum para encontrar las mías. Busco solo fotos mías.';

export const faceSearchConsentProblem = (version: unknown): 'missing' | 'outdated' | null => {
    if (typeof version !== 'string' || !version) return 'missing';
    return version === FACE_SEARCH_CONSENT_VERSION ? null : 'outdated';
};

/** Cuánto vale una búsqueda por selfie para comprar el paquete «todas mis fotos». */
export const FACE_MATCH_TOKEN_MINUTES = 120;

// ─── Menores de edad ─────────────────────────────────────────────────────────────────────────────

const plain = (text: string) =>
    text
        .toLowerCase()
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '');

/** Palabras que en una categoría deportiva suelen indicar menores de 18 años. Ante la duda, bloquean. */
const MINOR_WORDS =
    /\b(juvenil(es)?|infantil(es)?|pre-?infantil(es)?|menor(es)?|nin[oa]s?|kids?|junior(s)?|cadete(s)?|escolar(es)?|colegial(es)?|adolescente(s)?|teens?|pre-?juvenil(es)?|benjamin(es)?|alevin(es)?)\b/;
/**
 * Edad tope hasta la que «Sub-N», «U-N», «hasta N» o «menores de N» se tratan como categoría con menores:
 * una Sub-20 o una U23 no fija edad mínima y puede tener deportistas de 16 o 17 años.
 */
const MINOR_CAP_AGE = 23;
/** «Sub-16», «U18», «U23»: menores de esa edad. */
const UNDER_AGE = /\b(?:sub|u)[\s-]?(\d{1,2})\b/g;
/** «12-17», «14 a 17 años», «15 años»; no cuenta distancias como «5-10 km». */
const AGE_RANGE = /\b(\d{1,2})\s*(?:-|–|a|al|hasta)\s*(\d{1,2})\b(?!\s*(?:k|km|m|mi|millas)\b)/g;
const SINGLE_AGE = /\b(\d{1,2})\s*anos\b/g;
const UNDER_LIMIT = /\b(?:menos de|hasta|menores de)\s*(\d{1,2})\b(?!\s*(?:k|km|m|mi|millas)\b)/g;

/** ¿El texto de la categoría parece de menores de 18 años? */
export const categoryLooksMinor = (category: string): boolean => {
    const text = plain(category);
    if (MINOR_WORDS.test(text)) return true;
    if ([...text.matchAll(UNDER_AGE)].some((match) => Number(match[1]) <= MINOR_CAP_AGE)) return true;
    if ([...text.matchAll(UNDER_LIMIT)].some((match) => Number(match[1]) <= MINOR_CAP_AGE)) return true;
    if ([...text.matchAll(AGE_RANGE)].some((match) => Number(match[1]) < 18)) return true;
    return [...text.matchAll(SINGLE_AGE)].some((match) => Number(match[1]) < 18);
};

/** El evento tiene menores si una modalidad lo declara o si alguna categoría lo parece. */
export const modalitiesIncludeMinors = (
    modalities: readonly { includesMinors?: boolean; categories?: readonly string[]; name?: string }[],
): boolean =>
    modalities.some(
        (modality) =>
            modality.includesMinors === true ||
            (modality.categories ?? []).some(categoryLooksMinor) ||
            (modality.name ? categoryLooksMinor(modality.name) : false),
    );

export const minorsModalityLabel = 'Incluye participantes menores de 18 años';
export const minorsModalityHint =
    'Si la marcas, la búsqueda de fotos por selfie queda apagada en este evento.';

/** Por qué el fotógrafo no puede encender la búsqueda por selfie, en el panel. */
export const faceSearchBlockedMessages = {
    minors: 'La búsqueda por selfie está bloqueada en este álbum: el evento tiene categorías de menores de 18 años. Queda apagada hasta que Minka lo decida; la búsqueda por dorsal sigue disponible.',
    expired: 'Ya pasó el plazo de conservación de los datos faciales de este evento: la búsqueda por selfie no se puede encender.',
    unavailable: 'La búsqueda por selfie todavía no está disponible en Minka.',
    paused: 'En pausa hasta el próximo mes: Minka llegó a su tope mensual de imágenes. Las fotos nuevas se analizarán entonces; la búsqueda por dorsal sigue igual.',
} as const;
