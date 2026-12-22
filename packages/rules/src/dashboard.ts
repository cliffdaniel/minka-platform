/**
 * Home dashboard calculations (web and mobile): period, upcoming events, breakdowns, events per
 * month, profile progress and recent activity. They work on minimal event and account shapes.
 */

import { isCancelledEvent } from './events';
import { LIMA_UTC_OFFSET_HOURS, MILLISECONDS_PER_DAY, PERCENT } from './units';

/** Period of the dashboard selector. */
export type DashboardPeriod = '30' | 'ano' | 'todo';

export const dashboardPeriods: { value: DashboardPeriod; label: string }[] = [
    { value: '30', label: 'Próximos 30 días' },
    { value: 'ano', label: 'Este año' },
    { value: 'todo', label: 'Todo' },
];

export const parsePeriod = (value: unknown): DashboardPeriod =>
    value === 'ano' || value === 'todo' ? value : '30';

/** The minimum of an event that these calculations need. */
export interface DashboardEvent {
    id: string;
    title: string;
    date: string;
    status: string;
    city?: string;
    createdAt?: string;
    organizerId?: string;
    organizer?: { id?: string; name: string };
    modalities?: { date?: string }[];
}

/** The minimum of an account. */
export interface DashboardAccount {
    id: string;
    name: string;
    role: string;
    createdAt?: string;
    organizationName?: string;
}

const day = MILLISECONDS_PER_DAY;

/** The «30» period: events that start from today up to this many days ahead. */
const UPCOMING_WINDOW_DAYS = 30;

/** The «30» window starts yesterday, so it spans one day more than `UPCOMING_WINDOW_DAYS`. */
const UPCOMING_WINDOW_LENGTH_DAYS = UPCOMING_WINDOW_DAYS + 1;

const MONTHS_PER_YEAR = 12;

/** Months show as two digits in `YYYY-MM` keys. */
const MONTH_DIGITS = 2;

/** Recommended profile fields: description, city, logo and contact. */
const RECOMMENDED_PROFILE_FIELDS = 4;

/** Midnight in Lima is this hour in UTC. */
const LIMA_MIDNIGHT_UTC_HOUR = -LIMA_UTC_OFFSET_HOURS;

const share = (count: number, total: number): number => (total ? (count / total) * PERCENT : 0);

const limaYear = (time: number) =>
    Number(
        new Intl.DateTimeFormat('en', { year: 'numeric', timeZone: 'America/Lima' }).format(time),
    );

const limaMonth = (time: number) =>
    new Intl.DateTimeFormat('en-CA', {
        year: 'numeric',
        month: '2-digit',
        timeZone: 'America/Lima',
    }).format(time);

/**
 * Whether the event falls in the period. «30» = it starts between today and 30 days from now;
 * «ano» = this year (Peru time).
 */
export const inPeriod = (
    event: Pick<DashboardEvent, 'date'>,
    period: DashboardPeriod,
    now: number,
): boolean => {
    const start = Date.parse(event.date);

    if (period === '30') {
        return start >= now - day && start <= now + UPCOMING_WINDOW_DAYS * day;
    }

    if (period === 'ano') {
        return limaYear(start) === limaYear(now);
    }

    return true;
};

/** First start still ahead among the event's and its modalities'; `Infinity` if none is left. */
export const nextScheduledStart = (
    event: Pick<DashboardEvent, 'date' | 'modalities'>,
    now: number,
): number => {
    const dates = [
        event.date,
        ...(event.modalities ?? []).map((modality) => modality.date ?? event.date),
    ];

    const upcoming = dates.map(Date.parse).filter((date) => date >= now);

    return Math.min(...upcoming);
};

/** Published events that still have a start ahead, from the nearest to the farthest. */
export const upcomingEvents = <E extends DashboardEvent>(
    events: readonly E[],
    now: number,
): { event: E; startsAt: number }[] =>
    events
        .filter((event) => event.status === 'published')
        .map((event) => ({ event, startsAt: nextScheduledStart(event, now) }))
        .filter(({ startsAt }) => Number.isFinite(startsAt))
        .sort((first, second) => first.startsAt - second.startsAt);

export interface Breakdown {
    id: string;
    label: string;
    count: number;
    percent: number;
}

/** How `breakdown` names its keys and how many rows it keeps. */
export interface BreakdownOptions {
    /** The label of a key; the key itself by default. */
    labelOf?: (key: string) => string;
    /** With a limit, the rows past `limit - 1` add up into «Otros». */
    limit?: number;
}

/** Counts per key, from most to fewest; with `limit`, the rest adds up into «Otros». */
export const breakdown = <T>(
    items: readonly T[],
    keyOf: (item: T) => string | undefined,
    { labelOf = (key) => key, limit }: BreakdownOptions = {},
): Breakdown[] => {
    const counts = new Map<string, number>();

    for (const item of items) {
        const key = keyOf(item)?.trim();

        if (key) {
            counts.set(key, (counts.get(key) ?? 0) + 1);
        }
    }

    const total = [...counts.values()].reduce((sum, count) => sum + count, 0);

    const sorted = [...counts.entries()]
        .sort((first, second) => second[1] - first[1] || first[0].localeCompare(second[0], 'es'))
        .map(([id, count]) => ({
            id,
            label: labelOf(id),
            count,
            percent: share(count, total),
        }));

    if (!limit || sorted.length <= limit) {
        return sorted;
    }

    const rest = sorted.slice(limit - 1).reduce((sum, item) => sum + item.count, 0);

    return [
        ...sorted.slice(0, limit - 1),
        { id: 'otros', label: 'Otros', count: rest, percent: share(rest, total) },
    ];
};

/**
 * Events per month over the next `months` months (the current one included), with every month
 * even when it is empty.
 */
export const eventsByMonth = (
    events: readonly Pick<DashboardEvent, 'date'>[],
    now: number,
    months = 3,
): Breakdown[] => {
    // The months come from the Lima month of `now`, not the UTC month: from 19:00 to 24:00 in
    // Lima it is already the next day in UTC.
    const [year, month] = limaMonth(now).split('-').map(Number);

    const keys = Array.from({ length: months }, (_, index) => {
        const offset = month - 1 + index;
        const keyYear = year + Math.floor(offset / MONTHS_PER_YEAR);
        const keyMonth = String((offset % MONTHS_PER_YEAR) + 1).padStart(MONTH_DIGITS, '0');

        return `${keyYear}-${keyMonth}`;
    });

    const counts = keys.map(
        (key) => events.filter((event) => limaMonth(Date.parse(event.date)) === key).length,
    );

    const total = counts.reduce((sum, count) => sum + count, 0);

    const monthName = new Intl.DateTimeFormat('es-PE', {
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC',
    });

    return keys.map((key, index) => {
        const label = monthName.format(new Date(`${key}-15T12:00:00Z`));

        return {
            id: key,
            label: label.charAt(0).toUpperCase() + label.slice(1),
            count: counts[index],
            percent: share(counts[index], total),
        };
    });
};

/**
 * Profile completeness percentage, from the recommended fields still missing (description, city,
 * logo, contact).
 */
export const profileCompleteness = (missing: readonly string[]): number =>
    Math.round(
        ((RECOMMENDED_PROFILE_FIELDS - Math.min(RECOMMENDED_PROFILE_FIELDS, missing.length)) /
            RECOMMENDED_PROFILE_FIELDS) *
            PERCENT,
    );

export interface ActivityEntry {
    id: string;
    at: string;
    title: string;
    description?: string;
    kind: 'event' | 'account' | 'profile';
}

/** Recent activity: the mix of sources, from newest to oldest, at most `limit` entries. */
export const recentActivity = (entries: readonly ActivityEntry[], limit = 6): ActivityEntry[] =>
    [...entries]
        .filter((entry) => Number.isFinite(Date.parse(entry.at)))
        .sort((first, second) => Date.parse(second.at) - Date.parse(first.at))
        .slice(0, limit);

export const eventActivity = (events: readonly DashboardEvent[], verb: string): ActivityEntry[] =>
    events.flatMap((event) =>
        event.createdAt
            ? [
                  {
                      id: `event-${event.id}`,
                      at: event.createdAt,
                      title: `${verb} «${event.title}»`,
                      description:
                          [event.city, event.organizer?.name].filter(Boolean).join(' · ') ||
                          undefined,
                      kind: 'event' as const,
                  },
              ]
            : [],
    );

export const accountActivity = <A extends DashboardAccount>(
    users: readonly A[],
    roleLabel: (role: A['role']) => string,
): ActivityEntry[] =>
    users.flatMap((user) =>
        user.createdAt
            ? [
                  {
                      id: `account-${user.id}`,
                      at: user.createdAt,
                      title: `Nueva cuenta: ${user.name}`,
                      description: [roleLabel(user.role), user.organizationName]
                          .filter(Boolean)
                          .join(' · '),
                      kind: 'account' as const,
                  },
              ]
            : [],
    );

/** A period's window in milliseconds: `[from, to)`. */
interface Window {
    from: number;
    to: number;
}

const limaYearWindow = (year: number): Window => ({
    // Lima is UTC−5 all year round (no daylight saving time).
    from: Date.UTC(year, 0, 1, LIMA_MIDNIGHT_UTC_HOUR),
    to: Date.UTC(year + 1, 0, 1, LIMA_MIDNIGHT_UTC_HOUR),
});

/**
 * The period's window and the window of the previous period of the same length. «30» = from
 * yesterday to 30 days from now (like `inPeriod`) against the previous 31 days; «ano» = this year
 * against last year; «todo» has no previous period.
 */
export const periodWindows = (
    period: DashboardPeriod,
    now: number,
): { current: Window | null; previous: Window | null } => {
    if (period === '30') {
        return {
            current: { from: now - day, to: now + UPCOMING_WINDOW_DAYS * day + 1 },
            previous: { from: now - day - UPCOMING_WINDOW_LENGTH_DAYS * day, to: now - day },
        };
    }

    if (period === 'ano') {
        const year = limaYear(now);

        return { current: limaYearWindow(year), previous: limaYearWindow(year - 1) };
    }

    return { current: null, previous: null };
};

const within = (window: Window | null) => (event: Pick<DashboardEvent, 'date'>) => {
    if (!window) {
        return true;
    }

    const start = Date.parse(event.date);

    return start >= window.from && start < window.to;
};

/**
 * A stat with its value in the previous period; `previous` is `null` when there is nothing to
 * compare it with.
 */
export interface StatValue {
    current: number;
    previous: number | null;
}

export interface DashboardStats {
    events: StatValue;
    organizers: StatValue;
    cities: StatValue;
}

const organizerKey = (event: Pick<DashboardEvent, 'organizerId' | 'organizer'>) =>
    event.organizer?.id ?? event.organizerId ?? event.organizer?.name;

const distinct = (values: (string | undefined)[]) =>
    new Set(values.map((value) => value?.trim().toLocaleLowerCase('es')).filter(Boolean)).size;

/**
 * Events, organizers with events and cities with events in the period and in the previous one.
 * Cancelled events do not count.
 */
export const dashboardStats = (
    events: readonly DashboardEvent[],
    period: DashboardPeriod,
    now: number,
): DashboardStats => {
    const windows = periodWindows(period, now);

    const measure = (window: Window | null) => {
        const scoped = events.filter((event) => !isCancelledEvent(event)).filter(within(window));

        return {
            events: scoped.length,
            organizers: distinct(scoped.map(organizerKey)),
            cities: distinct(scoped.map((event) => event.city)),
        };
    };

    const current = measure(windows.current);
    const previous = windows.previous ? measure(windows.previous) : null;

    const value = (key: keyof typeof current): StatValue => ({
        current: current[key],
        previous: previous ? previous[key] : null,
    });

    return { events: value('events'), organizers: value('organizers'), cities: value('cities') };
};

export interface Trend {
    direction: 'up' | 'down' | 'flat';
    /** Short text: «+25 %», «−3 %», «0 %», or «+4» when there was nothing before. */
    label: string;
}

/** Change against the previous period; `null` if there is no previous period. */
export const trend = ({ current, previous }: StatValue): Trend | null => {
    if (previous === null) {
        return null;
    }

    if (current === previous) {
        return { direction: 'flat', label: '0 %' };
    }

    const direction = current > previous ? 'up' : 'down';

    if (previous === 0) {
        return { direction, label: `+${current}` };
    }

    const percent = Math.round(share(Math.abs(current - previous), previous));

    return { direction, label: `${direction === 'up' ? '+' : '−'}${percent} %` };
};
