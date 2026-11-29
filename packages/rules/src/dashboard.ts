/**
 * Cálculos del panel de inicio (web y mobile): periodo, próximos eventos, repartos, eventos por
 * mes, avance del perfil y actividad reciente. Funcionan sobre formas mínimas de evento y cuenta.
 */

/** Periodo del selector del panel. */
export type DashboardPeriod = '30' | 'ano' | 'todo';

export const dashboardPeriods: { value: DashboardPeriod; label: string }[] = [
    { value: '30', label: 'Próximos 30 días' },
    { value: 'ano', label: 'Este año' },
    { value: 'todo', label: 'Todo' },
];

export const parsePeriod = (value: unknown): DashboardPeriod =>
    value === 'ano' || value === 'todo' ? value : '30';

/** Lo mínimo de un evento que necesitan estos cálculos. */
export interface DashboardEvent {
    id: string;
    title: string;
    date: string;
    status: string;
    city?: string;
    createdAt?: string;
    organizer?: { name: string };
    modalities?: { date?: string }[];
}

/** Lo mínimo de una cuenta. */
export interface DashboardAccount {
    id: string;
    name: string;
    role: string;
    createdAt?: string;
    organizationName?: string;
}

const day = 86_400_000;
const limaYear = (time: number) =>
    Number(new Intl.DateTimeFormat('en', { year: 'numeric', timeZone: 'America/Lima' }).format(time));
const limaMonth = (time: number) =>
    new Intl.DateTimeFormat('en-CA', { year: 'numeric', month: '2-digit', timeZone: 'America/Lima' }).format(time);

/** ¿El evento cae en el periodo? «30» = empieza entre hoy y dentro de 30 días; «ano» = este año (hora de Perú). */
export const inPeriod = (event: Pick<DashboardEvent, 'date'>, period: DashboardPeriod, now: number) => {
    const start = Date.parse(event.date);
    if (period === '30') return start >= now - day && start <= now + 30 * day;
    if (period === 'ano') return limaYear(start) === limaYear(now);
    return true;
};

/** Primer inicio por delante entre el del evento y los de sus modalidades; `Infinity` si no queda ninguno. */
export const nextScheduledStart = (event: Pick<DashboardEvent, 'date' | 'modalities'>, now: number) => {
    const dates = [event.date, ...(event.modalities ?? []).map((modality) => modality.date ?? event.date)];
    const upcoming = dates.map(Date.parse).filter((date) => date >= now);
    return Math.min(...upcoming);
};

/** Eventos publicados que todavía tienen un inicio por delante, del más cercano al más lejano. */
export const upcomingEvents = <E extends DashboardEvent>(events: readonly E[], now: number) =>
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

/** Cuenta por clave, de mayor a menor; con `limit`, lo demás se suma en «Otros». */
export const breakdown = <T>(
    items: readonly T[],
    keyOf: (item: T) => string | undefined,
    labelOf: (key: string) => string = (key) => key,
    limit?: number,
): Breakdown[] => {
    const counts = new Map<string, number>();
    items.forEach((item) => {
        const key = keyOf(item)?.trim();
        if (key) counts.set(key, (counts.get(key) ?? 0) + 1);
    });
    const total = [...counts.values()].reduce((sum, count) => sum + count, 0);
    const sorted = [...counts.entries()]
        .sort((first, second) => second[1] - first[1] || first[0].localeCompare(second[0], 'es'))
        .map(([id, count]) => ({ id, label: labelOf(id), count, percent: total ? (count / total) * 100 : 0 }));
    if (!limit || sorted.length <= limit) return sorted;
    const rest = sorted.slice(limit - 1).reduce((sum, item) => sum + item.count, 0);
    return [...sorted.slice(0, limit - 1), { id: 'otros', label: 'Otros', count: rest, percent: total ? (rest / total) * 100 : 0 }];
};

/** Eventos por mes en los próximos `months` meses (incluido el actual), con todos los meses aunque estén vacíos. */
export const eventsByMonth = (events: readonly Pick<DashboardEvent, 'date'>[], now: number, months = 3): Breakdown[] => {
    // Los meses salen del mes de Lima de `now`, no del mes UTC: de 19:00 a 24:00 en Lima ya es el día siguiente en UTC.
    const [year, month] = limaMonth(now).split('-').map(Number);
    const keys = Array.from({ length: months }, (_, index) => {
        const offset = month - 1 + index;
        const keyYear = year + Math.floor(offset / 12);
        return `${keyYear}-${String((offset % 12) + 1).padStart(2, '0')}`;
    });
    const counts = keys.map((key) => events.filter((event) => limaMonth(Date.parse(event.date)) === key).length);
    const total = counts.reduce((sum, count) => sum + count, 0);
    const monthName = new Intl.DateTimeFormat('es-PE', { month: 'long', year: 'numeric', timeZone: 'UTC' });
    return keys.map((key, index) => {
        const label = monthName.format(new Date(`${key}-15T12:00:00Z`));
        return {
            id: key,
            label: label.charAt(0).toUpperCase() + label.slice(1),
            count: counts[index],
            percent: total ? (counts[index] / total) * 100 : 0,
        };
    });
};

/** Porcentaje del perfil completo según lo recomendado que falta (descripción, ciudad, logo, contacto). */
export const profileCompleteness = (missing: readonly string[]) =>
    Math.round(((4 - Math.min(4, missing.length)) / 4) * 100);

export interface ActivityEntry {
    id: string;
    at: string;
    title: string;
    description?: string;
    kind: 'event' | 'account' | 'profile';
}

/** Actividad reciente: la mezcla de fuentes, de lo más nuevo a lo más viejo, como máximo `limit`. */
export const recentActivity = (entries: readonly ActivityEntry[], limit = 6) =>
    [...entries]
        .filter((entry) => Number.isFinite(Date.parse(entry.at)))
        .sort((first, second) => Date.parse(second.at) - Date.parse(first.at))
        .slice(0, limit);

export const eventActivity = (events: readonly DashboardEvent[], verb: string): ActivityEntry[] =>
    events
        .filter((event) => event.createdAt)
        .map((event) => ({
            id: `event-${event.id}`,
            at: event.createdAt as string,
            title: `${verb} «${event.title}»`,
            description: [event.city, event.organizer?.name].filter(Boolean).join(' · ') || undefined,
            kind: 'event' as const,
        }));

export const accountActivity = <A extends DashboardAccount>(users: readonly A[], roleLabel: (role: A['role']) => string): ActivityEntry[] =>
    users
        .filter((user) => user.createdAt)
        .map((user) => ({
            id: `account-${user.id}`,
            at: user.createdAt as string,
            title: `Nueva cuenta: ${user.name}`,
            description: [roleLabel(user.role), user.organizationName].filter(Boolean).join(' · '),
            kind: 'account' as const,
        }));
