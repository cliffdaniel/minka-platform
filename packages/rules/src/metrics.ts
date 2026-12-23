/**
 * Registration metrics and reports: what counts as a registered athlete, how soles are added, the
 * capacity use, the daily series and the months in Peru time. The API uses them (it aggregates in
 * SQL and builds the figures with these rules), and so do web and mobile (they show them).
 */
import { spotsLeft } from './registrations.js';
import type { RegistrationStatus } from './registrations.js';
import { CENTS_PER_SOL, MILLISECONDS_PER_DAY, PERCENT } from './units.js';

/** `YYYY-MM-DD` and `YYYY-MM`: a Lima day and its month. */
const DAY_KEY_LENGTH = 'YYYY-MM-DD'.length;
const MONTH_KEY_LENGTH = 'YYYY-MM'.length;

/** Statuses that take a spot and count as registered («inscritos»). A cancelled one frees it. */
export const ACTIVE_REGISTRATION_STATUSES = [
    'pending',
    'confirmed',
] as const satisfies readonly RegistrationStatus[];

export const isActiveRegistration = (status: string): boolean =>
    (ACTIVE_REGISTRATION_STATUSES as readonly string[]).includes(status);

/** Soles to whole cents: amounts are added in cents so no decimal errors carry over. */
export const toCents = (soles: number | string): number =>
    Math.round(Number(soles) * CENTS_PER_SOL);
export const fromCents = (cents: number): number => cents / CENTS_PER_SOL;

/** Adds amounts in soles (numbers or PostgreSQL `numeric` text) without floating-point errors. */
export const sumSoles = (amounts: readonly (number | string)[]): number =>
    fromCents(amounts.reduce<number>((total, amount) => total + toCents(amount), 0));

/** One total per status, as a `GROUP BY status` returns it: count and sum of amounts. */
export interface StatusTotal {
    status: string;
    count: number | string;
    amount: number | string;
}

/** The six figures of an event (or of several): counts per status and income in soles. */
export interface RegistrationMetrics {
    /** Pending and confirmed: the ones that take a spot. */
    registered: number;
    confirmed: number;
    pending: number;
    cancelled: number;
    /** What was collected: confirmed registrations. */
    confirmedIncome: number;
    /** What is still to be confirmed: registrations pending payment. */
    pendingIncome: number;
}

export const emptyRegistrationMetrics: RegistrationMetrics = {
    registered: 0,
    confirmed: 0,
    pending: 0,
    cancelled: 0,
    confirmedIncome: 0,
    pendingIncome: 0,
};

/** Builds the six figures from the totals per status. An unknown status adds nothing. */
export const registrationMetrics = (totals: readonly StatusTotal[]): RegistrationMetrics => {
    const of = (status: RegistrationStatus) => totals.filter((total) => total.status === status);

    const count = (status: RegistrationStatus) =>
        of(status).reduce((sum, total) => sum + Number(total.count), 0);

    const income = (status: RegistrationStatus) =>
        sumSoles(of(status).map((total) => total.amount));

    const confirmed = count('confirmed');
    const pending = count('pending');

    return {
        registered: confirmed + pending,
        confirmed,
        pending,
        cancelled: count('cancelled'),
        confirmedIncome: income('confirmed'),
        pendingIncome: income('pending'),
    };
};

/** Share of capacity used (0 to 100); `null` with no maximum. A capacity of 0 is already full. */
const usedPercent = (capacity: number | null | undefined, taken: number) => {
    if (capacity === null || capacity === undefined) {
        return null;
    }

    return capacity > 0 ? Math.min(PERCENT, Math.round((taken / capacity) * PERCENT)) : PERCENT;
};

/** Capacity use of a modality: taken, free and percentage (`null` with no maximum capacity). */
export const capacityUse = (
    capacity: number | null | undefined,
    taken: number,
): { taken: number; capacity: number | null; left: number | null; percent: number | null } => ({
    taken,
    capacity: capacity ?? null,
    left: spotsLeft(capacity, taken),
    percent: usedPercent(capacity, taken),
});

/** Text of the capacity use: «42 de 150 cupos (28 %)» or «42 inscritos, sin cupo máximo». */
export const capacityText = (capacity: number | null | undefined, taken: number): string => {
    const use = capacityUse(capacity, taken);

    if (use.capacity === null) {
        return `${taken} ${taken === 1 ? 'inscrito' : 'inscritos'}, sin cupo máximo`;
    }

    return `${taken} de ${use.capacity} cupos (${use.percent} %)`;
};

/** Total capacity of an event: the sum of its modalities, or `null` if one has no maximum. */
export const totalCapacity = (
    modalities: readonly { capacity?: number | null }[],
): number | null =>
    modalities.length && modalities.every((modality) => typeof modality.capacity === 'number')
        ? modalities.reduce((sum, modality) => sum + (modality.capacity ?? 0), 0)
        : null;

/**
 * Modalities from the most chosen to the least, with their share of the event's registered
 * athletes (0 to 100).
 */
export const rankModalities = <M extends { id: string; registered: number }>(
    modalities: readonly M[],
): (M & { percent: number })[] => {
    const total = modalities.reduce((sum, modality) => sum + modality.registered, 0);

    return [...modalities]
        .sort((first, second) => second.registered - first.registered)
        .map((modality) => ({
            ...modality,
            percent: total ? Math.round((modality.registered / total) * PERCENT) : 0,
        }));
};

const LIMA = 'America/Lima';

/** Day in Peru time, `YYYY-MM-DD`. */
export const limaDay = (at: Date | number | string): string =>
    new Intl.DateTimeFormat('en-CA', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        timeZone: LIMA,
    }).format(new Date(at));

/** Month in Peru time, `YYYY-MM`. */
export const limaMonthKey = (at: Date | number | string): string =>
    limaDay(at).slice(0, MONTH_KEY_LENGTH);

/** «dic. 2026» for a `YYYY-MM` month; any other text is returned as is. */
export const monthLabel = (month: string): string =>
    /^\d{4}-(0[1-9]|1[0-2])$/.test(month)
        ? new Intl.DateTimeFormat('es-PE', {
              month: 'short',
              year: 'numeric',
              timeZone: 'UTC',
          }).format(new Date(`${month}-15T12:00:00Z`))
        : month;

/** «6 dic.» for a `YYYY-MM-DD` day; any other text is returned as is. */
export const shortDayLabel = (day: string): string =>
    /^\d{4}-\d{2}-\d{2}$/.test(day) && !Number.isNaN(Date.parse(`${day}T12:00:00Z`))
        ? new Intl.DateTimeFormat('es-PE', {
              day: 'numeric',
              month: 'short',
              timeZone: 'UTC',
          }).format(new Date(`${day}T12:00:00Z`))
        : day;

const addDays = (day: string, days: number) =>
    new Date(Date.parse(`${day}T12:00:00Z`) + days * MILLISECONDS_PER_DAY)
        .toISOString()
        .slice(0, DAY_KEY_LENGTH);

/** Maximum days in a series: more than a year of registrations is shown from the last year. */
export const MAX_SERIES_DAYS = 366;

/**
 * Registrations per day between `from` and `to` (both included, `YYYY-MM-DD`): days without
 * registrations get 0. If the range is longer than `MAX_SERIES_DAYS`, it starts `MAX_SERIES_DAYS`
 * days before `to`.
 */
export const dailySeries = (
    points: readonly { day: string; count: number | string }[],
    from: string,
    to: string,
): { day: string; count: number }[] => {
    if (from > to) {
        return [];
    }

    const counts = new Map(points.map((point) => [point.day, Number(point.count)]));

    const start =
        addDays(to, -(MAX_SERIES_DAYS - 1)) > from ? addDays(to, -(MAX_SERIES_DAYS - 1)) : from;

    const days: { day: string; count: number }[] = [];

    for (let day = start; day <= to; day = addDays(day, 1)) {
        days.push({ day, count: counts.get(day) ?? 0 });
    }

    return days;
};

/**
 * The day an event's series runs to: today while the event has not started and its start day
 * after that, but never before the last day with registrations.
 */
export const seriesEnd = (lastDay: string, today: string, eventDay: string): string => {
    const end = today < eventDay ? today : eventDay;

    return end > lastDay ? end : lastDay;
};
