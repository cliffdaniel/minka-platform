/**
 * Relative time in Spanish, with our own texts: Hermes (React Native) does not guarantee
 * `Intl.RelativeTimeFormat` on Android.
 */
import {
    DAYS_PER_WEEK,
    LIMA_UTC_OFFSET_MS,
    MILLISECONDS_PER_DAY,
    MILLISECONDS_PER_HOUR,
    MILLISECONDS_PER_MINUTE,
} from './units.js';

/**
 * Approximate days in a month and a year for «hace 3 meses» and «hace 1 año» (not calendar ones).
 */
const DAYS_PER_MONTH = 30;
const DAYS_PER_YEAR = 365;

const plural = (count: number, one: string, many: string) => `${count} ${count === 1 ? one : many}`;

/** Lima calendar day (UTC−5, no daylight saving time) as a number of days since 1970. */
const limaDay = (time: number) => Math.floor((time + LIMA_UTC_OFFSET_MS) / MILLISECONDS_PER_DAY);

/**
 * «hace un momento», «hace 5 min», «hace 3 h», «ayer», «hace 4 días», «hace 2 semanas»,
 * «hace 3 meses», «hace 1 año».
 */
export const timeAgo = (at: string | number, now: number): string => {
    const time = typeof at === 'number' ? at : Date.parse(at);

    if (!Number.isFinite(time)) {
        return '';
    }

    const elapsed = Math.max(0, now - time);

    if (elapsed < MILLISECONDS_PER_MINUTE) {
        return 'hace un momento';
    }

    if (elapsed < MILLISECONDS_PER_HOUR) {
        return `hace ${Math.floor(elapsed / MILLISECONDS_PER_MINUTE)} min`;
    }

    const days = limaDay(now) - limaDay(time);

    if (days === 0) {
        return `hace ${Math.floor(elapsed / MILLISECONDS_PER_HOUR)} h`;
    }

    if (days === 1) {
        return 'ayer';
    }

    if (days < DAYS_PER_WEEK) {
        return `hace ${days} días`;
    }

    if (days < DAYS_PER_MONTH) {
        return `hace ${plural(Math.floor(days / DAYS_PER_WEEK), 'semana', 'semanas')}`;
    }

    if (days < DAYS_PER_YEAR) {
        return `hace ${plural(Math.floor(days / DAYS_PER_MONTH), 'mes', 'meses')}`;
    }

    return `hace ${plural(Math.floor(days / DAYS_PER_YEAR), 'año', 'años')}`;
};

/**
 * Lima calendar days until a date: «Hoy», «Mañana», «En 12 días»; «Ya pasó» if it is in the past.
 */
export const daysUntil = (at: string | number, now: number): string => {
    const time = typeof at === 'number' ? at : Date.parse(at);

    if (!Number.isFinite(time)) {
        return '';
    }

    const days = limaDay(time) - limaDay(now);

    if (days < 0) {
        return 'Ya pasó';
    }

    if (days === 0) {
        return 'Hoy';
    }

    if (days === 1) {
        return 'Mañana';
    }

    return `En ${days} días`;
};
