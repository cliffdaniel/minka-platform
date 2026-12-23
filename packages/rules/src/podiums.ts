/**
 * Featured podiums (events-brands, block E): built from the official results of a modality only.
 * «General Damas» and «General Varones» top 3 (or «General» when the results carry no sex), then
 * the top 3 of each category. Ties: the same time is the same position, unless the official
 * positions tell the two apart.
 */
import type { ResultSex } from './results.js';

/** Places on a podium. With ties there can be more people than places (two 1sts and a 3rd). */
export const PODIUM_PLACES = 3;

export type PodiumKind = 'female' | 'male' | 'overall' | 'category';

export const podiumTitles: Record<Exclude<PodiumKind, 'category'>, string> = {
    female: 'General Damas',
    male: 'General Varones',
    overall: 'General',
};

export interface PodiumCandidate {
    timeMs: number;
    overallPosition: number | null;
    categoryPosition: number | null;
    category: string | null;
    sex: ResultSex | null;
}

export interface PodiumPlace<T> {
    position: number;
    result: T;
}

export interface Podium<T> {
    /** Stable within the modality: `general-damas`, `general-varones`, `general`, `categoria-<slug>`. */
    key: string;
    kind: PodiumKind;
    title: string;
    category: string | null;
    places: PodiumPlace<T>[];
}

/**
 * Featured podiums on the home page (web redesign, block J): the organizer features up to this many
 * podiums per event; the public list shows the newest ones.
 */
export const FEATURED_PODIUMS_MAX_PER_EVENT = 3;
/** Featured podiums the public list returns when it is not told how many. */
export const FEATURED_PODIUMS_LIMIT_DEFAULT = 3;
/** The most featured podiums the public list returns at once. */
export const FEATURED_PODIUMS_LIMIT_MAX = 6;

export const featuredPodiumMessages = {
    limit: `Puedes destacar hasta ${FEATURED_PODIUMS_MAX_PER_EVENT} podios por evento.`,
    noResults: 'Este podio todavía no tiene resultados oficiales.',
    hidden: 'Muestra el podio antes de destacarlo.',
} as const;

export const podiumMessages = {
    hidden: 'El organizador todavía no publica este podio.',
    notCandidate: 'Elige una foto publicada donde aparezca el dorsal de esta persona.',
    notOnPodium: 'Esa persona no está en un podio de este evento.',
    minor: 'Los menores de edad aparecen en los podios solo con sus iniciales y sin foto.',
} as const;

const LAST = Number.MAX_SAFE_INTEGER;

/** The second podium whose title gives the same key gets `-2`, the next one `-3`. */
const FIRST_REPEATED_KEY_SUFFIX = 2;

/** Two neighbours share a position when their times match and the official positions do not tell them apart. */
const tied = <T extends PodiumCandidate>(
    a: T,
    b: T,
    positionOf: (result: T) => number | null,
): boolean => {
    const positionA = positionOf(a);
    const positionB = positionOf(b);

    return (
        a.timeMs === b.timeMs &&
        !(positionA !== null && positionB !== null && positionA !== positionB)
    );
};

/**
 * The top places of a list: in official order (position, then time), competition ranking with ties
 * (1, 1, 3), only places up to `PODIUM_PLACES`.
 */
export const podiumPlaces = <T extends PodiumCandidate>(
    results: readonly T[],
    positionOf: (result: T) => number | null,
): PodiumPlace<T>[] => {
    const ordered = [...results].sort(
        (a, b) => (positionOf(a) ?? LAST) - (positionOf(b) ?? LAST) || a.timeMs - b.timeMs,
    );

    const places: PodiumPlace<T>[] = [];

    for (const [index, result] of ordered.entries()) {
        const previous = places.at(-1);

        const position =
            previous && tied(previous.result, result, positionOf) ? previous.position : index + 1;

        if (position > PODIUM_PLACES) {
            break;
        }

        places.push({ position, result });
    }

    return places;
};

/** `Master A (40 a 49 años)` → `master-a-40-a-49-anos`. */
const slug = (text: string) =>
    text
        .normalize('NFD')
        .replaceAll(/\p{M}/gu, '')
        .toLowerCase()
        .replaceAll(/[^a-z0-9]+/g, '-')
        .replaceAll(/^-|-$/g, '') || 'categoria';

/** The podiums of one modality from its official results, generals first and then categories by name. */
export const buildPodiums = <T extends PodiumCandidate>(results: readonly T[]): Podium<T>[] => {
    if (!results.length) {
        return [];
    }

    const general = (kind: Exclude<PodiumKind, 'category'>, rows: readonly T[]): Podium<T>[] =>
        rows.length
            ? [
                  {
                      key: slug(podiumTitles[kind]),
                      kind,
                      title: podiumTitles[kind],
                      category: null,
                      places: podiumPlaces(rows, (row) => row.overallPosition),
                  },
              ]
            : [];

    // Damas and Varones only when every row has a sex: otherwise someone without one (a runner not
    // in Runkay, a CSV without «sexo») would vanish from the general podiums.
    const bySex = results.every((row) => row.sex !== null);

    const generals = bySex
        ? [
              ...general(
                  'female',
                  results.filter((row) => row.sex === 'female'),
              ),
              ...general(
                  'male',
                  results.filter((row) => row.sex === 'male'),
              ),
          ]
        : general('overall', results);

    const categories = new Map<string, T[]>();

    for (const row of results) {
        if (row.category) {
            categories.set(row.category, [...(categories.get(row.category) ?? []), row]);
        }
    }

    const used = new Set(generals.map((podium) => podium.key));

    const byCategory = [...categories.entries()]
        .sort(([a], [b]) => a.localeCompare(b, 'es', { numeric: true, sensitivity: 'base' }))
        .map(([category, rows]): Podium<T> => {
            const base = `categoria-${slug(category)}`;
            let key = base;

            for (let suffix = FIRST_REPEATED_KEY_SUFFIX; used.has(key); suffix += 1) {
                key = `${base}-${suffix}`;
            }

            used.add(key);

            return {
                key,
                kind: 'category',
                title: category,
                category,
                places: podiumPlaces(rows, (row) => row.categoryPosition),
            };
        });

    return [...generals, ...byCategory];
};
