/**
 * Selfie photo search (Block E3). Facial data is sensitive data: the search asks for versioned
 * consent, is limited to one album, has an hourly cap, and the photos' data is deleted on its own.
 * The values the owner did not decide can be configured with environment variables.
 */

import { BRAND_NAME } from './beta.js';
import { readEnv } from './env.js';
import { eventEndsAt } from './events.js';
import type { ManagedEvent } from './events.js';
import { BYTES_PER_MEGABYTE } from './file-sizes.js';
import { MILLISECONDS_PER_DAY } from './units.js';

/**
 * Age of majority: a category for younger ages is for minors. Same value as `ADULT_AGE` in
 * `athletes.ts`, which imports this module and so cannot be imported here.
 */
const ADULT_AGE = 18;

/** Images of the monthly cap an adult-only photo uses: one to detect ages, one to index. */
const ADULT_ONLY_IMAGES_PER_PHOTO = 2;

type Env = Record<string, string | undefined>;

/**
 * Version of the notice a person accepts to search with their selfie. Changing it requires
 * accepting it again.
 */
export const FACE_SEARCH_CONSENT_VERSION = '2026-12-25';
export const faceSearchNoticePath = '/busqueda-por-selfie';

/** Days after the event when an album's facial data is deleted (the owner's decision). */
export const DEFAULT_FACE_RETENTION_DAYS = 90;
/** Searches per hour from the same IP in the same album. */
export const DEFAULT_FACE_SEARCH_HOURLY_LIMIT = 5;
/** Minimum similarity, as a percentage, for a photo to count as yours. */
export const DEFAULT_FACE_MATCH_THRESHOLD = 90;
/** The most photos a search returns. */
export const DEFAULT_FACE_SEARCH_MAX_RESULTS = 50;
/**
 * Adult-only selfie search: only faces whose estimated age range starts at this age or more are
 * indexed or searched. The margin above 18 is on purpose: the estimate is imprecise.
 */
export const DEFAULT_ADULT_SELFIE_MIN_AGE = 21;
/** Heaviest selfie, in megabytes. */
const SELFIE_MAX_MEGABYTES = 10;

/** Maximum size of the uploaded selfie. */
export const SELFIE_MAX_BYTES = SELFIE_MAX_MEGABYTES * BYTES_PER_MEGABYTE;

interface Setting {
    env: string;
    fallback: number;
    min: number;
    max: number;
    integer: boolean;
    label: string;
}

const settings = {
    retentionDays: {
        env: 'RUNKAY_FACE_RETENTION_DAYS',
        fallback: DEFAULT_FACE_RETENTION_DAYS,
        min: 1,
        max: 3650,
        integer: true,
        label: 'un número entero de días entre 1 y 3650',
    },
    hourlyLimit: {
        env: 'RUNKAY_FACE_SEARCH_HOURLY_LIMIT',
        fallback: DEFAULT_FACE_SEARCH_HOURLY_LIMIT,
        min: 1,
        max: 100,
        integer: true,
        label: 'un número entero entre 1 y 100',
    },
    threshold: {
        env: 'RUNKAY_FACE_MATCH_THRESHOLD',
        fallback: DEFAULT_FACE_MATCH_THRESHOLD,
        min: 80,
        max: 100,
        integer: false,
        label: 'un porcentaje entre 80 y 100',
    },
    maxResults: {
        env: 'RUNKAY_FACE_SEARCH_MAX_RESULTS',
        fallback: DEFAULT_FACE_SEARCH_MAX_RESULTS,
        min: 1,
        max: 200,
        integer: true,
        label: 'un número entero entre 1 y 200',
    },
    adultMinAge: {
        env: 'RUNKAY_ADULT_SELFIE_MIN_AGE',
        fallback: DEFAULT_ADULT_SELFIE_MIN_AGE,
        min: 18,
        max: 99,
        integer: true,
        label: 'un número entero de años entre 18 y 99',
    },
} satisfies Record<string, Setting>;

export type FaceSearchSettings = Record<keyof typeof settings, number>;

const parse = (setting: Setting, raw: string | undefined): number | null => {
    const text = raw?.trim();

    if (!text) {
        return setting.fallback;
    }

    const value = Number(text);

    const valid =
        Number.isFinite(value) &&
        value >= setting.min &&
        value <= setting.max &&
        (!setting.integer || Number.isInteger(value));

    return valid ? value : null;
};

/** The current values; an invalid one uses its default (in production, the API does not start). */
export const faceSearchSettings = (env: Env): FaceSearchSettings =>
    Object.fromEntries(
        Object.entries(settings).map(([key, setting]) => [
            key,
            parse(setting, readEnv(env, setting.env)) ?? setting.fallback,
        ]),
    ) as FaceSearchSettings;

/** One line per invalid variable, to refuse to start in production. */
export const faceSearchSettingProblems = (env: Env): string[] =>
    Object.values(settings)
        .filter((setting) => parse(setting, readEnv(env, setting.env)) === null)
        .map((setting) => `${setting.env}: debe ser ${setting.label}.`);

/**
 * When the facial data is deleted: `days` days after the event ends (the latest among its start,
 * its end and its modalities' dates; an empty or invalid date does not count).
 */
export const faceDataDeleteAt = (
    event: Pick<ManagedEvent, 'date' | 'endDate' | 'modalities' | 'timeUnknown'>,
    days: number,
): Date => new Date(eventEndsAt(event) + days * MILLISECONDS_PER_DAY);

/**
 * Selfie search status of an album:
 * - `on`: it is indexed and can be searched.
 * - `off`: the photographer did not turn it on.
 * - `minors`: the event has categories for under-18s and the album does not have the adult-only
 *   search; blocked.
 * - `expired`: the retention period passed; the facial data is deleted and it does not come back.
 * - `unavailable`: the platform has no recognition service configured.
 */
export type FaceSearchStatus = 'on' | 'off' | 'minors' | 'expired' | 'unavailable';

export const faceSearchStatus = (input: {
    enabled: boolean;
    minors: boolean;
    /**
     * The album's «Búsqueda por selfie solo para adultos»: an event with minors is no longer
     * blocked.
     */
    adultsOnly?: boolean;
    deleteAt: Date;
    providerReady: boolean;
    now: Date;
}): FaceSearchStatus => {
    if (input.minors && !input.adultsOnly) {
        return 'minors';
    }

    if (!input.enabled) {
        return 'off';
    }

    if (input.now >= input.deleteAt) {
        return 'expired';
    }

    if (!input.providerReady) {
        return 'unavailable';
    }

    return 'on';
};

/**
 * Why selfie search is blocked, for the album panel (photographer, organizer, super admin). The
 * public message (`faceSearchBlockedMessages`) speaks to athletes instead.
 */
export const faceSearchPanelMessages = {
    minors: 'La búsqueda por selfie está bloqueada en este álbum porque el evento tiene modalidades con menores de edad: así no se procesan rostros de menores. Puedes encenderla solo para adultos. La búsqueda por dorsal funciona igual.',
} as const;

export const faceSearchStatusLabels: Record<FaceSearchStatus, string> = {
    on: 'Activa',
    off: 'Apagada',
    minors: 'Bloqueada: evento con menores',
    expired: 'Vencida',
    unavailable: 'No disponible',
};

/** Why a search cannot run, worded for the person searching. */
export const faceSearchMessages = {
    consent: 'Para buscar con tu selfie, acepta primero el aviso de la búsqueda por selfie.',
    outdated: 'El aviso de la búsqueda por selfie cambió: léelo y acéptalo de nuevo.',
    off: 'Este álbum no tiene búsqueda por selfie. Busca por tu número de dorsal.',
    minors: 'La búsqueda por selfie no está disponible en este evento porque tiene categorías de menores de edad. Busca por tu número de dorsal.',
    expired:
        'La búsqueda por selfie de este álbum ya no está disponible: sus datos faciales se borraron. Busca por tu número de dorsal.',
    unavailable:
        'La búsqueda por selfie no está disponible por ahora; busca por tu número de dorsal.',
    limit: 'Hiciste muchas búsquedas en este álbum. Vuelve a intentarlo en una hora o busca por tu número de dorsal.',
    noFace: 'No encontramos un rostro en tu selfie. Prueba con otra foto, de frente y con buena luz.',
    invalidImage: 'La selfie debe ser una foto JPEG, PNG o WebP.',
    tooLarge: `La selfie pesa demasiado: el máximo es ${SELFIE_MAX_BYTES / BYTES_PER_MEGABYTE} MB.`,
    noResults:
        'No encontramos fotos tuyas en este álbum. Prueba con otra selfie o busca por tu número de dorsal.',
    matchExpired: 'Tu búsqueda venció. Vuelve a buscar con tu selfie para comprar el paquete.',
    adultsOnly:
        'La búsqueda por selfie es solo para adultos. Si eres adulto, prueba con otra selfie, de frente y con buena luz; si no, busca por tu número de dorsal.',
};

export const faceSearchConsentLabel =
    'Acepto que se compare mi rostro con las fotos de este álbum para encontrar las mías. Busco solo fotos mías.';

export const faceSearchConsentProblem = (version: unknown): 'missing' | 'outdated' | null => {
    if (typeof version !== 'string' || !version) {
        return 'missing';
    }

    return version === FACE_SEARCH_CONSENT_VERSION ? null : 'outdated';
};

/** How long a selfie search stays valid for buying the «todas mis fotos» package. */
export const FACE_MATCH_TOKEN_MINUTES = 120;

// ─── Minors ──────────────────────────────────────────────────────────────────────────────────────

const plain = (text: string) => text.toLowerCase().normalize('NFD').replaceAll(/[̀-ͯ]/g, '');

/** Words that in a sports category usually mean under-18s. When in doubt, they block. */
const MINOR_WORDS =
    /\b(juvenil(es)?|infantil(es)?|pre-?infantil(es)?|menor(es)?|nin[oa]s?|kids?|junior(s)?|cadete(s)?|escolar(es)?|colegial(es)?|adolescente(s)?|teens?|pre-?juvenil(es)?|benjamin(es)?|alevin(es)?)\b/;

/**
 * Highest age up to which «Sub-N», «U-N», «hasta N» or «menores de N» count as a category with
 * minors: a Sub-20 or a U23 sets no minimum age and may have athletes aged 16 or 17.
 */
const MINOR_CAP_AGE = 23;
/** «Sub-16», «U18», «U23»: under that age. */
const UNDER_AGE = /\b(?:sub|u)[\s-]?(\d{1,2})\b/g;
/** «12-17», «14 a 17 años», «15 años»; distances like «5-10 km» do not count. */
const AGE_RANGE = /\b(\d{1,2})\s*(?:-|–|a|al|hasta)\s*(\d{1,2})\b(?!\s*(?:k|km|m|mi|millas)\b)/g;
const SINGLE_AGE = /\b(\d{1,2})\s*anos\b/g;
const UNDER_LIMIT = /\b(?:menos de|hasta|menores de)\s*(\d{1,2})\b(?!\s*(?:k|km|m|mi|millas)\b)/g;

/** Whether the category text looks like one for under-18s. */
export const categoryLooksMinor = (category: string): boolean => {
    const text = plain(category);

    if (MINOR_WORDS.test(text)) {
        return true;
    }

    if ([...text.matchAll(UNDER_AGE)].some((match) => Number(match[1]) <= MINOR_CAP_AGE)) {
        return true;
    }

    if ([...text.matchAll(UNDER_LIMIT)].some((match) => Number(match[1]) <= MINOR_CAP_AGE)) {
        return true;
    }

    if ([...text.matchAll(AGE_RANGE)].some((match) => Number(match[1]) < ADULT_AGE)) {
        return true;
    }

    return [...text.matchAll(SINGLE_AGE)].some((match) => Number(match[1]) < ADULT_AGE);
};

/** The event has minors if a modality declares it or if any category looks like it does. */
export const modalitiesIncludeMinors = (
    modalities: readonly {
        includesMinors?: boolean;
        categories?: readonly string[];
        name?: string;
    }[],
): boolean =>
    modalities.some(
        (modality) =>
            modality.includesMinors === true ||
            (modality.categories ?? []).some(categoryLooksMinor) ||
            (modality.name ? categoryLooksMinor(modality.name) : false),
    );

export const minorsModalityLabel = 'Incluye participantes menores de 18 años';
export const minorsModalityHint =
    'Si la marcas, la búsqueda de fotos por selfie queda apagada en este evento, salvo en los álbumes con búsqueda solo para adultos.';

/** Why the photographer cannot turn on selfie search, in the panel. */
export const faceSearchBlockedMessages = {
    minors: 'La búsqueda por selfie está bloqueada en este álbum: el evento tiene categorías de menores de 18 años. Solo se puede encender con «Búsqueda por selfie solo para adultos»; la búsqueda por dorsal sigue disponible.',
    expired:
        'Ya pasó el plazo de conservación de los datos faciales de este evento: la búsqueda por selfie no se puede encender.',
    unavailable: `La búsqueda por selfie todavía no está disponible en ${BRAND_NAME}.`,
    paused: `En pausa hasta el próximo mes: ${BRAND_NAME} llegó a su tope mensual de imágenes. Las fotos nuevas se analizarán entonces; la búsqueda por dorsal sigue igual.`,
} as const;

// ─── Adult-only selfie search ────────────────────────────────────────────────────────────────────

/**
 * Whether a detected face counts as an adult's: only when the provider's estimated age range starts
 * at `minAge` or more. A face without an estimate is never an adult's.
 */
export const isAdultFace = (ageLow: number | null | undefined, minAge: number): boolean =>
    typeof ageLow === 'number' && Number.isFinite(ageLow) && ageLow >= minAge;

/**
 * Images of the monthly cap that one photo (or one selfie search) uses: an adult-only album first
 * detects the faces with their ages and then indexes (or searches), so it costs two.
 */
export const faceImagesPerPhoto = (adultsOnly: boolean): number =>
    adultsOnly ? ADULT_ONLY_IMAGES_PER_PHOTO : 1;

export const adultSelfieLabel = 'Búsqueda por selfie solo para adultos';

export const adultSelfieHint = (minAge: number): string =>
    `Para eventos con menores. Antes de guardar cada foto estimamos la edad de cada rostro y solo guardamos los que parecen de ${minAge} años o más; los rostros de niños nunca se guardan. Cada foto cuenta doble en el tope mensual de imágenes.`;

/** The album panel notice of an adult-only album. */
export const adultSelfiePanelMessage = (minAge: number): string =>
    `Búsqueda solo para adultos: de cada foto solo se indexan los rostros que parecen de ${minAge} años o más. Los rostros de niños nunca se indexan y las fotos con dorsales de modalidades con menores no se analizan. Una foto encontrada puede incluir a un niño junto a un adulto.`;

/** What the public selfie page says before searching in an adult-only album. */
export const adultSelfieNotice = (minAge: number): string =>
    `En este álbum la búsqueda por selfie es solo para adultos: tu selfie debe parecer de ${minAge} años o más. De las fotos solo se guardan los rostros que parecen de ${minAge} años o más; los rostros de niños nunca se guardan. Una foto tuya puede incluir a un niño a tu lado.`;
