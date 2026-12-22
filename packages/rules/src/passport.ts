/**
 * Sports passport (athlete demo, phase 7): event history, best times and computed achievements.
 * The API uses it (it builds the passport) and so does the web (it shows it).
 */
import { ISO_DATE_LENGTH } from './athlete-fields';
import type { AthleteDiscipline } from './athletes';
import { BRAND_NAME } from './beta';
import type { ResultSource } from './results';
import { MILLISECONDS_PER_SECOND } from './units';

/** The athlete discipline that matches an event's sport. */
export const eventSportDiscipline = (sport: string): AthleteDiscipline => {
    const map: Record<string, AthleteDiscipline> = {
        running: 'running',
        athletics: 'running',
        trail: 'trail',
        triathlon: 'multisport',
        duathlon: 'multisport',
        cycling: 'cycling',
        swimming: 'swimming',
        fitness: 'fitness',
    };

    return map[sport] ?? 'other';
};

const HALF_MARATHON_KM = 21.0975;
const MARATHON_KM = 42.195;

/** What counts as a half marathon or a marathon: «21K» to «21,2 km», «42K» to «42,3 km». */
const HALF_MARATHON_MIN_KM = 21;
const HALF_MARATHON_MAX_KM = 21.2;
const MARATHON_MIN_KM = 42;
const MARATHON_MAX_KM = 42.3;

const METERS_PER_KILOMETER = 1000;

/** Below this distance, a distance without whole kilometers is said in meters (swimming, track). */
const METERS_LABEL_MAX_KM = 5;

/** Kilometer labels keep one decimal: «10,5K». */
const KM_LABEL_TENTHS = 10;

/** Distances are compared to the hundredth of a kilometer (10 m). */
const DISTANCE_KEY_STEPS_PER_KM = 100;

/** Achievements that count: events of three disciplines and five events. */
const DISCIPLINES_GOAL = 3;
const EVENTS_GOAL = 5;

const PUBLIC_PASSPORT_SLUG_MAX_LENGTH = 80;

/**
 * Distance in kilometers stated by the name of a modality or of a mark («21K», «10 km», «1500 m»,
 * «Media maratón»); `null` if the name does not state one («Carrera infantil»).
 */
export const modalityDistanceKm = (name: string): number | null => {
    const text = name.toLowerCase().normalize('NFD').replaceAll(/[̀-ͯ]/g, '');

    if (/media\s*marat/.test(text)) {
        return HALF_MARATHON_KM;
    }

    if (text.includes('marat')) {
        return MARATHON_KM;
    }

    const km = /(\d+(?:[.,]\d+)?)\s*(?:k|km)\b/.exec(text);

    if (km) {
        return Number(km[1].replace(',', '.'));
    }

    const meters = /(\d+(?:[.,]\d+)?)\s*m\b/.exec(text);

    if (meters) {
        return Number(meters[1].replace(',', '.')) / METERS_PER_KILOMETER;
    }

    return null;
};

export const isHalfMarathon = (km: number | null): boolean =>
    km !== null && km >= HALF_MARATHON_MIN_KM && km <= HALF_MARATHON_MAX_KM;

export const isMarathon = (km: number | null): boolean =>
    km !== null && km >= MARATHON_MIN_KM && km <= MARATHON_MAX_KM;

/** «Media maratón», «Maratón», «10K» or «1500 m». */
export const distanceLabel = (km: number): string => {
    if (isHalfMarathon(km)) {
        return 'Media maratón';
    }

    if (isMarathon(km)) {
        return 'Maratón';
    }

    // Below 5 km, a distance without whole kilometers is said in meters (swimming, track).
    if (km < 1 || (km < METERS_LABEL_MAX_KM && !Number.isInteger(km))) {
        return `${Math.round(km * METERS_PER_KILOMETER)} m`;
    }

    return `${String(Math.round(km * KM_LABEL_TENTHS) / KM_LABEL_TENTHS).replace('.', ',')}K`;
};

export interface PassportResult {
    source: ResultSource;
    timeMs: number;
    /** A self-reported time hidden by the organizer does not count. */
    hidden?: boolean;
}

/** A confirmed participation in an event that already took place. */
export interface PassportEntry {
    eventId: string;
    eventTitle: string;
    /** ISO. */
    date: string;
    sport: string;
    modalityName: string;
    results: readonly PassportResult[];
}

/** A mark declared in the profile (in seconds). */
export interface DeclaredBest {
    discipline: string;
    distance: string;
    seconds: number;
    /** `YYYY-MM-DD`. */
    date: string;
}

/**
 * The time that counts in a participation: the official one prevails; a hidden self-reported one
 * does not count.
 */
export const entryTime = (entry: Pick<PassportEntry, 'results'>): PassportResult | null =>
    entry.results.find((result) => result.source === 'official') ??
    entry.results.find((result) => result.source === 'self_reported' && !result.hidden) ??
    null;

const byDate = <T extends { date: string }>(items: readonly T[]) =>
    [...items].sort((a, b) => a.date.localeCompare(b.date));

/** «21K», «21,1 km» and «Media maratón» are the same distance (the marathon too). */
const normalizedKm = (km: number) => {
    if (isHalfMarathon(km)) {
        return HALF_MARATHON_KM;
    }

    if (isMarathon(km)) {
        return MARATHON_KM;
    }

    return km;
};

const distanceKey = (discipline: string, km: number) =>
    `${discipline}:${Math.round(normalizedKm(km) * DISTANCE_KEY_STEPS_PER_KM)}`;

export interface BestTime {
    discipline: AthleteDiscipline;
    distanceKm: number;
    label: string;
    timeMs: number;
    source: ResultSource;
    eventId: string;
    eventTitle: string;
    date: string;
}

/**
 * The best time in Runkay per discipline and distance (only modalities that state their
 * distance).
 */
export const bestTimes = (entries: readonly PassportEntry[]): BestTime[] => {
    const best = new Map<string, BestTime>();

    for (const entry of byDate(entries)) {
        const km = modalityDistanceKm(entry.modalityName);
        const time = entryTime(entry);

        if (km === null || !time) {
            continue;
        }

        const discipline = eventSportDiscipline(entry.sport);
        const key = distanceKey(discipline, km);
        const current = best.get(key);

        if (current && current.timeMs <= time.timeMs) {
            continue;
        }

        best.set(key, {
            discipline,
            distanceKm: km,
            label: distanceLabel(km),
            timeMs: time.timeMs,
            source: time.source,
            eventId: entry.eventId,
            eventTitle: entry.eventTitle,
            date: entry.date,
        });
    }

    return [...best.values()].sort(
        (a, b) => a.discipline.localeCompare(b.discipline) || a.distanceKm - b.distanceKm,
    );
};

export type AchievementKey =
    | 'first_event'
    | 'three_disciplines'
    | 'five_events'
    | 'first_half_marathon'
    | 'first_marathon'
    | 'personal_best';

export interface Achievement {
    key: AchievementKey;
    title: string;
    description: string;
    /** Date of the event that earned it (ISO), or `null` if not earned yet. */
    earnedAt: string | null;
    /** Progress of the achievements that are counted (for example 2 of 5 events). */
    progress?: { current: number; goal: number };
}

const achievementTexts: Record<AchievementKey, { title: string; description: string }> = {
    first_event: {
        title: 'Primer evento',
        description: `Participó en su primer evento en ${BRAND_NAME}.`,
    },
    three_disciplines: {
        title: 'Tres disciplinas',
        description: 'Participó en eventos de tres disciplinas distintas.',
    },
    five_events: { title: 'Cinco eventos', description: 'Participó en cinco eventos.' },
    first_half_marathon: {
        title: 'Primera media maratón',
        description: 'Terminó su primera media maratón.',
    },
    first_marathon: { title: 'Primera maratón', description: 'Terminó su primera maratón.' },
    personal_best: {
        title: 'Mejor marca personal',
        description: 'Mejoró su mejor tiempo en una distancia.',
    },
};

/** The date of participation number `goal`, counting what `key` returns (without repeats). */
const nthDistinct = (
    entries: readonly PassportEntry[],
    goal: number,
    key: (entry: PassportEntry) => string,
) => {
    const seen = new Set<string>();

    const reached = entries.find((entry) => {
        seen.add(key(entry));

        return seen.size === goal;
    });

    return { earnedAt: reached?.date ?? null, current: Math.min(seen.size, goal) };
};

/**
 * Personal best: a time that beats the previous best in the same discipline and distance, whether
 * that came from another event in Runkay or from a mark declared in the profile with an earlier
 * date.
 */
const firstPersonalBest = (
    entries: readonly PassportEntry[],
    declared: readonly DeclaredBest[],
) => {
    const best = new Map<string, { ms: number; date: string }[]>();

    const add = (key: string, ms: number, date: string) =>
        best.set(key, [...(best.get(key) ?? []), { ms, date }]);

    for (const mark of declared) {
        const km = modalityDistanceKm(mark.distance);

        if (km !== null) {
            add(
                distanceKey(mark.discipline, km),
                mark.seconds * MILLISECONDS_PER_SECOND,
                mark.date,
            );
        }
    }

    const improved = entries.find((entry) => {
        const km = modalityDistanceKm(entry.modalityName);
        const time = entryTime(entry);

        if (km === null || !time) {
            return false;
        }

        const key = distanceKey(eventSportDiscipline(entry.sport), km);
        const day = entry.date.slice(0, ISO_DATE_LENGTH);
        const before = (best.get(key) ?? []).filter((mark) => mark.date < day);

        add(key, time.timeMs, day);

        return before.length > 0 && time.timeMs < Math.min(...before.map((mark) => mark.ms));
    });

    return improved?.date ?? null;
};

/** The passport's achievements, earned or not, in a fixed order. */
export const passportAchievements = (
    entries: readonly PassportEntry[],
    declared: readonly DeclaredBest[] = [],
): Achievement[] => {
    const sorted = byDate(entries);

    const disciplines = nthDistinct(sorted, DISCIPLINES_GOAL, (entry) =>
        eventSportDiscipline(entry.sport),
    );

    const events = nthDistinct(sorted, EVENTS_GOAL, (entry) => entry.eventId);

    const finished = (test: (km: number | null) => boolean) =>
        sorted.find((entry) => test(modalityDistanceKm(entry.modalityName)) && entryTime(entry))
            ?.date ?? null;

    const earned: Record<AchievementKey, Omit<Achievement, 'key' | 'title' | 'description'>> = {
        first_event: { earnedAt: sorted[0]?.date ?? null },
        three_disciplines: {
            earnedAt: disciplines.earnedAt,
            progress: { current: disciplines.current, goal: DISCIPLINES_GOAL },
        },
        five_events: {
            earnedAt: events.earnedAt,
            progress: { current: events.current, goal: EVENTS_GOAL },
        },
        first_half_marathon: { earnedAt: finished(isHalfMarathon) },
        first_marathon: { earnedAt: finished(isMarathon) },
        personal_best: { earnedAt: firstPersonalBest(sorted, declared) },
    };

    return (Object.keys(achievementTexts) as AchievementKey[]).map((key) => ({
        key,
        ...achievementTexts[key],
        ...earned[key],
    }));
};

/**
 * Kilometers the passport adds up: the distance each finished event's modality states
 * (`modalityDistanceKm`), skipping the ones that state none, rounded to one decimal.
 */
export const passportKilometers = (
    events: readonly Pick<PassportEntry, 'modalityName'>[],
): number =>
    Math.round(
        events.reduce((total, entry) => total + (modalityDistanceKm(entry.modalityName) ?? 0), 0) *
            KM_LABEL_TENTHS,
    ) / KM_LABEL_TENTHS;

/** Link of the public passport: lowercase letters, numbers and hyphens. */
export const isPublicPassportSlug = (value: string): boolean =>
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value) && value.length <= PUBLIC_PASSPORT_SLUG_MAX_LENGTH;
