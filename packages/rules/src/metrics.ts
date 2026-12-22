/**
 * Métricas y reportes de inscripciones: qué cuenta como inscrito, cómo se suman los soles, el uso
 * del cupo, la serie por día y los meses en hora de Perú. Las usa la API (que agrega en SQL y arma
 * las cifras con estas reglas) y web y mobile (que las muestran).
 */
import { spotsLeft } from './registrations';
import type { RegistrationStatus } from './registrations';
import { CENTS_PER_SOL, MILLISECONDS_PER_DAY, PERCENT } from './units';

/** `YYYY-MM-DD` and `YYYY-MM`: a Lima day and its month. */
const DAY_KEY_LENGTH = 'YYYY-MM-DD'.length;
const MONTH_KEY_LENGTH = 'YYYY-MM'.length;

/** Estados que ocupan cupo y cuentan como «inscritos». Una cancelada libera su cupo. */
export const ACTIVE_REGISTRATION_STATUSES = [
    'pending',
    'confirmed',
] as const satisfies readonly RegistrationStatus[];

export const isActiveRegistration = (status: string): boolean =>
    (ACTIVE_REGISTRATION_STATUSES as readonly string[]).includes(status);

/** Soles a céntimos enteros: los montos se suman en céntimos para no arrastrar decimales. */
export const toCents = (soles: number | string): number =>
    Math.round(Number(soles) * CENTS_PER_SOL);
export const fromCents = (cents: number): number => cents / CENTS_PER_SOL;

/** Suma montos en soles (números o texto `numeric` de PostgreSQL) sin errores de coma flotante. */
export const sumSoles = (amounts: readonly (number | string)[]): number =>
    fromCents(amounts.reduce<number>((total, amount) => total + toCents(amount), 0));

/** Un total por estado, tal como sale de un `GROUP BY status`: cantidad y suma de montos. */
export interface StatusTotal {
    status: string;
    count: number | string;
    amount: number | string;
}

/** Las seis cifras de un evento (o de varios): cantidades por estado e ingresos en soles. */
export interface RegistrationMetrics {
    /** Pendientes y confirmadas: las que ocupan cupo. */
    registered: number;
    confirmed: number;
    pending: number;
    cancelled: number;
    /** Lo cobrado: inscripciones confirmadas. */
    confirmedIncome: number;
    /** Lo que falta confirmar: inscripciones pendientes de pago. */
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

/** Arma las seis cifras a partir de los totales por estado. Un estado desconocido no suma. */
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

/** Porcentaje del cupo usado (0 a 100); sin cupo máximo, `null`. Un cupo de 0 ya está lleno. */
const usedPercent = (capacity: number | null | undefined, taken: number) => {
    if (capacity === null || capacity === undefined) {
        return null;
    }

    return capacity > 0 ? Math.min(PERCENT, Math.round((taken / capacity) * PERCENT)) : PERCENT;
};

/** Uso del cupo de una modalidad: ocupados, libres y porcentaje (sin cupo máximo, `null`). */
export const capacityUse = (
    capacity: number | null | undefined,
    taken: number,
): { taken: number; capacity: number | null; left: number | null; percent: number | null } => ({
    taken,
    capacity: capacity ?? null,
    left: spotsLeft(capacity, taken),
    percent: usedPercent(capacity, taken),
});

/** Texto del uso del cupo: «42 de 150 cupos (28 %)» o «42 inscritos, sin cupo máximo». */
export const capacityText = (capacity: number | null | undefined, taken: number): string => {
    const use = capacityUse(capacity, taken);

    if (use.capacity === null) {
        return `${taken} ${taken === 1 ? 'inscrito' : 'inscritos'}, sin cupo máximo`;
    }

    return `${taken} de ${use.capacity} cupos (${use.percent} %)`;
};

/** Cupo total de un evento: la suma de sus modalidades, o `null` si alguna no tiene cupo máximo. */
export const totalCapacity = (
    modalities: readonly { capacity?: number | null }[],
): number | null =>
    modalities.length && modalities.every((modality) => typeof modality.capacity === 'number')
        ? modalities.reduce((sum, modality) => sum + (modality.capacity ?? 0), 0)
        : null;

/** Modalidades de la más elegida a la menos, con su parte de los inscritos del evento (0 a 100). */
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

/** Día en hora de Perú, `AAAA-MM-DD`. */
export const limaDay = (at: Date | number | string): string =>
    new Intl.DateTimeFormat('en-CA', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        timeZone: LIMA,
    }).format(new Date(at));

/** Mes en hora de Perú, `AAAA-MM`. */
export const limaMonthKey = (at: Date | number | string): string =>
    limaDay(at).slice(0, MONTH_KEY_LENGTH);

/** «dic. 2026» para un mes `AAAA-MM`; otro texto se devuelve tal cual. */
export const monthLabel = (month: string): string =>
    /^\d{4}-(0[1-9]|1[0-2])$/.test(month)
        ? new Intl.DateTimeFormat('es-PE', {
              month: 'short',
              year: 'numeric',
              timeZone: 'UTC',
          }).format(new Date(`${month}-15T12:00:00Z`))
        : month;

/** «6 dic.» para un día `AAAA-MM-DD`; otro texto se devuelve tal cual. */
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

/** Días como máximo en una serie: más de un año de inscripciones se muestra desde el último año. */
export const MAX_SERIES_DAYS = 366;

/**
 * Inscripciones por día entre `from` y `to` (incluidos, `AAAA-MM-DD`): los días sin inscripciones
 * van con 0. Si el rango pasa de `MAX_SERIES_DAYS`, empieza `MAX_SERIES_DAYS` días antes de `to`.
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
 * Hasta qué día va la serie de un evento: hoy mientras el evento no empieza y el día de inicio
 * después, pero nunca antes del último día con inscripciones.
 */
export const seriesEnd = (lastDay: string, today: string, eventDay: string): string => {
    const end = today < eventDay ? today : eventDay;

    return end > lastDay ? end : lastDay;
};
