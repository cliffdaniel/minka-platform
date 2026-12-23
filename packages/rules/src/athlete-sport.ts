/**
 * What an athlete practices and their personal bests, as the profile form writes them and as they
 * are saved, and the `h:mm:ss` durations of the marks. Part of the athlete rules (see `athletes`).
 */
import type { AthleteDiscipline, SportLevel } from './athletes.js';
import { MINUTES_PER_HOUR, SECONDS_PER_MINUTE } from './units.js';

export interface DisciplineInput {
    discipline: string;
    level: string;
    /** Name of the discipline when it is «Otra». */
    name?: string;
}

export interface PersonalBestInput {
    id?: string;
    discipline: string;
    /** For example «10K», «21 km», «1500 m». */
    distance: string;
    /** `h:mm:ss` or `mm:ss`. */
    time: string;
    /** `YYYY-MM-DD`. */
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
    /** Seconds. */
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

/** `h:mm:ss`, `mm:ss` or `ss` → seconds; `null` if it is not a valid time (under 100 hours). */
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

/** Seconds → `h:mm:ss` (or `mm:ss` when it is under an hour). */
export const formatDuration = (seconds: number): string => {
    const total = Math.round(seconds);
    const h = Math.floor(total / SECONDS_PER_HOUR);
    const m = Math.floor((total % SECONDS_PER_HOUR) / SECONDS_PER_MINUTE);
    const s = total % SECONDS_PER_MINUTE;
    const pad = (n: number): string => String(n).padStart(CLOCK_DIGITS, '0');

    return h ? `${h}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
};
