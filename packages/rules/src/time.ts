/**
 * Tiempo relativo en español, con textos propios: Hermes (React Native) no garantiza
 * `Intl.RelativeTimeFormat` en Android.
 */
const minute = 60_000;
const hour = 60 * minute;
const day = 24 * hour;

const plural = (count: number, one: string, many: string) => `${count} ${count === 1 ? one : many}`;

/** Día calendario de Lima (UTC−5, sin horario de verano) como número de días desde 1970. */
const limaDay = (time: number) => Math.floor((time - 5 * hour) / day);

/** «hace un momento», «hace 5 min», «hace 3 h», «ayer», «hace 4 días», «hace 2 semanas», «hace 3 meses», «hace 1 año». */
export const timeAgo = (at: string | number, now: number) => {
    const time = typeof at === 'number' ? at : Date.parse(at);
    if (!Number.isFinite(time)) return '';
    const elapsed = Math.max(0, now - time);
    if (elapsed < minute) return 'hace un momento';
    if (elapsed < hour) return `hace ${Math.floor(elapsed / minute)} min`;
    const days = limaDay(now) - limaDay(time);
    if (days === 0) return `hace ${Math.floor(elapsed / hour)} h`;
    if (days === 1) return 'ayer';
    if (days < 7) return `hace ${days} días`;
    if (days < 30) return `hace ${plural(Math.floor(days / 7), 'semana', 'semanas')}`;
    if (days < 365) return `hace ${plural(Math.floor(days / 30), 'mes', 'meses')}`;
    return `hace ${plural(Math.floor(days / 365), 'año', 'años')}`;
};

/** Días calendario de Lima hasta una fecha: «Hoy», «Mañana», «En 12 días»; «Ya pasó» si es anterior. */
export const daysUntil = (at: string | number, now: number) => {
    const time = typeof at === 'number' ? at : Date.parse(at);
    if (!Number.isFinite(time)) return '';
    const days = limaDay(time) - limaDay(now);
    if (days < 0) return 'Ya pasó';
    if (days === 0) return 'Hoy';
    if (days === 1) return 'Mañana';
    return `En ${days} días`;
};
