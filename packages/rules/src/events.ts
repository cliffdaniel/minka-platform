/**
 * Editar y cancelar eventos: quién puede y cuándo (la API lo aplica; web y mobile lo usan para
 * mostrar u ocultar «Editar» y «Cancelar»), y cómo se llena el formulario de edición.
 */

/** Por qué no se puede cambiar un evento. */
export type EventChangeRefusal = 'not_found' | 'forbidden' | 'cancelled' | 'started' | 'finished';

/** Cambio que se quiere hacer. */
export type EventChange = 'edit' | 'cancel';

/** Lo mínimo de un evento para decidirlo. Las fechas pueden venir como texto ISO o como `Date`. */
export interface ManagedEvent {
    date: string | Date;
    endDate?: string | Date | null;
    status: string;
    organizerId?: string | null;
    modalities?: readonly { date?: string | null; endDate?: string | null }[] | null;
}

/** Cuenta que pide el cambio. */
export interface EventManager {
    id: string;
    role: string;
}

const toTime = (value: string | Date) => (value instanceof Date ? value.getTime() : Date.parse(value));

/** Cuándo termina el evento: lo último entre su inicio, su fin y el inicio o fin de cada modalidad. */
export const eventEndsAt = (event: Pick<ManagedEvent, 'date' | 'endDate' | 'modalities'>): number =>
    Math.max(
        ...[event.date, event.endDate, ...(event.modalities ?? []).flatMap((item) => [item.date, item.endDate])]
            .filter((value): value is string | Date => Boolean(value))
            .map(toTime),
    );

/** ¿El evento está cancelado? Un evento cancelado no cuenta en indicadores ni gráficos. */
export const isCancelledEvent = (event: Pick<ManagedEvent, 'status'>) => event.status === 'cancelled';

/**
 * Motivo por el que `manager` no puede hacer `change` en `event`, o `null` si puede.
 * Solo el organizador dueño o un super administrador lo cambian. Un evento cancelado no se toca;
 * se edita hasta que empieza y se cancela hasta que termina.
 */
export const refuseEventChange = (
    event: ManagedEvent | null | undefined,
    manager: EventManager,
    change: EventChange,
    now: number,
): EventChangeRefusal | null => {
    if (!event) return 'not_found';
    if (manager.role !== 'super_admin' && event.organizerId !== manager.id) return 'forbidden';
    if (isCancelledEvent(event)) return 'cancelled';
    if (event.status === 'completed' || eventEndsAt(event) <= now) return 'finished';
    if (change === 'edit' && toTime(event.date) <= now) return 'started';
    return null;
};

/** Día (`AAAA-MM-DD`) y hora (`HH:MM`) de un formulario, en hora de Perú. */
export interface FormTimes {
    startDay: string;
    startTime: string;
    endDay: string;
    endTime: string;
}

/** Lo mínimo de un evento guardado para llenar el formulario de edición. */
export interface EditableEvent<S extends string = string> {
    title: string;
    sport: S;
    date: string;
    endDate?: string;
    city?: string;
    location?: string;
    finishLocation?: string;
    modalities?: readonly {
        name: string;
        categories: readonly string[];
        date?: string;
        endDate?: string;
        location?: string;
        finishLocation?: string;
        garminUrl?: string;
    }[];
}

// Perú no cambia de hora en el año: siempre UTC−5, igual que las fechas que arman los formularios.
const peruOffset = 5 * 3_600_000;
const peruDayAndTime = (iso?: string) => {
    const time = iso ? Date.parse(iso) : Number.NaN;
    if (!Number.isFinite(time)) return { day: '', time: '' };
    const local = new Date(time - peruOffset).toISOString();
    return { day: local.slice(0, 10), time: local.slice(11, 16) };
};
const formTimes = (start?: string, end?: string): FormTimes => {
    const [from, to] = [peruDayAndTime(start), peruDayAndTime(end)];
    return { startDay: from.day, startTime: from.time, endDay: to.day, endTime: to.time };
};

/** Un evento guardado, como valores del formulario para editarlo (fechas en hora de Perú; categorías separadas por comas). */
export const eventFormValues = <S extends string>(event: EditableEvent<S>) => ({
    title: event.title,
    city: event.city ?? '',
    location: event.location ?? '',
    finishLocation: event.finishLocation ?? '',
    sport: event.sport,
    times: formTimes(event.date, event.endDate),
    modalities: (event.modalities ?? []).map((modality) => ({
        ...formTimes(modality.date, modality.endDate),
        name: modality.name,
        categories: modality.categories.join(', '),
        location: modality.location ?? '',
        finishLocation: modality.finishLocation ?? '',
        garminUrl: modality.garminUrl ?? '',
    })),
});
