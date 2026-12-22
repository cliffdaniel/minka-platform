/**
 * Búsqueda de fotos por selfie (Bloque E3). Los datos faciales son datos sensibles: la búsqueda
 * pide consentimiento versionado, se limita a un álbum, tiene tope por hora y los datos de las fotos
 * se borran solos. Los valores que no decidió el dueño son configurables por variables de entorno.
 */

import { BRAND_NAME } from './beta';
import { readEnv } from './env';
import { eventEndsAt } from './events';
import type { ManagedEvent } from './events';
import { BYTES_PER_MEGABYTE } from './file-sizes';
import { MILLISECONDS_PER_DAY } from './units';

/**
 * Age of majority: a category for younger ages is for minors. Same value as `ADULT_AGE` in
 * `athletes.ts`, which imports this module and so cannot be imported here.
 */
const ADULT_AGE = 18;

/** Images of the monthly cap an adult-only photo uses: one to detect ages, one to index. */
const ADULT_ONLY_IMAGES_PER_PHOTO = 2;

type Env = Record<string, string | undefined>;

/** Versión del aviso que acepta quien busca con su selfie. Cambiarla exige aceptarlo de nuevo. */
export const FACE_SEARCH_CONSENT_VERSION = '2026-12-19';
export const faceSearchNoticePath = '/busqueda-por-selfie';

/** Días después del evento en que se borran los datos faciales de un álbum (decisión del dueño). */
export const DEFAULT_FACE_RETENTION_DAYS = 90;
/** Búsquedas por hora desde una misma IP en un mismo álbum. */
export const DEFAULT_FACE_SEARCH_HOURLY_LIMIT = 5;
/** Similitud mínima, en porcentaje, para que una foto cuente como tuya. */
export const DEFAULT_FACE_MATCH_THRESHOLD = 90;
/** Fotos que devuelve, como máximo, una búsqueda. */
export const DEFAULT_FACE_SEARCH_MAX_RESULTS = 50;
/**
 * Adult-only selfie search: only faces whose estimated age range starts at this age or more are
 * indexed or searched. The margin above 18 is on purpose: the estimate is imprecise.
 */
export const DEFAULT_ADULT_SELFIE_MIN_AGE = 21;
/** Heaviest selfie, in megabytes. */
const SELFIE_MAX_MEGABYTES = 10;

/** Peso máximo de la selfie que se sube. */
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

/** Los valores vigentes; uno inválido usa su valor por defecto (en producción, la API no arranca). */
export const faceSearchSettings = (env: Env): FaceSearchSettings =>
    Object.fromEntries(
        Object.entries(settings).map(([key, setting]) => [
            key,
            parse(setting, readEnv(env, setting.env)) ?? setting.fallback,
        ]),
    ) as FaceSearchSettings;

/** Una línea por variable inválida, para no arrancar en producción. */
export const faceSearchSettingProblems = (env: Env): string[] =>
    Object.values(settings)
        .filter((setting) => parse(setting, readEnv(env, setting.env)) === null)
        .map((setting) => `${setting.env}: debe ser ${setting.label}.`);

/**
 * Cuándo se borran los datos faciales: `days` días después de que termina el evento (lo último entre
 * su inicio, su fin y las fechas de sus modalidades; una fecha vacía o inválida no cuenta).
 */
export const faceDataDeleteAt = (
    event: Pick<ManagedEvent, 'date' | 'endDate' | 'modalities' | 'timeUnknown'>,
    days: number,
): Date => new Date(eventEndsAt(event) + days * MILLISECONDS_PER_DAY);

/**
 * Estado de la búsqueda por selfie de un álbum:
 * - `on`: se indexa y se puede buscar.
 * - `off`: el fotógrafo no la encendió.
 * - `minors`: el evento tiene categorías de menores de 18 años y el álbum no tiene la búsqueda solo
 *   para adultos; bloqueada.
 * - `expired`: pasó el plazo de conservación; los datos faciales se borran y no vuelve.
 * - `unavailable`: la plataforma no tiene un servicio de reconocimiento configurado.
 */
export type FaceSearchStatus = 'on' | 'off' | 'minors' | 'expired' | 'unavailable';

export const faceSearchStatus = (input: {
    enabled: boolean;
    minors: boolean;
    /** The album's «Búsqueda por selfie solo para adultos»: an event with minors is no longer blocked. */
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

/** Por qué no se puede buscar, en palabras de quien busca. */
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

/** Cuánto vale una búsqueda por selfie para comprar el paquete «todas mis fotos». */
export const FACE_MATCH_TOKEN_MINUTES = 120;

// ─── Menores de edad ─────────────────────────────────────────────────────────────────────────────

const plain = (text: string) => text.toLowerCase().normalize('NFD').replaceAll(/[̀-ͯ]/g, '');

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

/** El evento tiene menores si una modalidad lo declara o si alguna categoría lo parece. */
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

/** Por qué el fotógrafo no puede encender la búsqueda por selfie, en el panel. */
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
