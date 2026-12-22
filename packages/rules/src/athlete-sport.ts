/**
 * What an athlete practices and their personal bests, as the profile form writes them and as they
 * are saved, and the `h:mm:ss` durations of the marks. Part of the athlete rules (see `athletes`).
 */
import type { AthleteDiscipline, SportLevel } from './athletes';
import { MINUTES_PER_HOUR, SECONDS_PER_MINUTE } from './units';

export interface DisciplineInput {
    discipline: string;
    level: string;
    /** Nombre de la disciplina si es «Otra». */
    name?: string;
}

export interface PersonalBestInput {
    id?: string;
    discipline: string;
    /** Por ejemplo «10K», «21 km», «1500 m». */
    distance: string;
    /** `h:mm:ss` o `mm:ss`. */
    time: string;
    /** `AAAA-MM-DD`. */
    date: string;
    eventName?: string;
    url?: string;
}

export interface DisciplineValue {
    discipline: AthleteDiscipline;
    level: SportLevel;
    name?: string;
}

export interface PersonalBestValue {
    id: string;
    discipline: AthleteDiscipline;
    distance: string;
    /** Segundos. */
    seconds: number;
    date: string;
    eventName?: string;
    url?: string;
}

/** A duration has at most hours, minutes and seconds. */
const MAX_DURATION_PARTS = 3;

const SECONDS_PER_HOUR = MINUTES_PER_HOUR * SECONDS_PER_MINUTE;

/** Each part of `h:mm:ss` counts 60 of the next one, and minutes and seconds stay below 60. */
const DURATION_PART_BASE = SECONDS_PER_MINUTE;

/** Minutes and seconds are always written with two digits. */
const CLOCK_DIGITS = 2;

/** `h:mm:ss`, `mm:ss` o `ss` → segundos; `null` si no es un tiempo válido (menos de 100 horas). */
export const parseDuration = (value: string): number | null => {
    const parts = value.trim().split(':');

    if (
        !parts.length ||
        parts.length > MAX_DURATION_PARTS ||
        parts.some((part) => !/^\d{1,2}$/.test(part))
    ) {
        return null;
    }

    const numbers = parts.map(Number);

    if (numbers.slice(1).some((part) => part >= DURATION_PART_BASE)) {
        return null;
    }

    const seconds = numbers.reduce((total, part) => total * DURATION_PART_BASE + part, 0);

    return seconds > 0 ? seconds : null;
};

/** Segundos → `h:mm:ss` (o `mm:ss` si es menos de una hora). */
export const formatDuration = (seconds: number): string => {
    const total = Math.round(seconds);
    const h = Math.floor(total / SECONDS_PER_HOUR);
    const m = Math.floor((total % SECONDS_PER_HOUR) / SECONDS_PER_MINUTE);
    const s = total % SECONDS_PER_MINUTE;
    const pad = (n: number): string => String(n).padStart(CLOCK_DIGITS, '0');

    return h ? `${h}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
};
