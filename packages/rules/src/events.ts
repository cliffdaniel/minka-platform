/**
 * Editar y cancelar eventos: quién puede y cuándo (la API lo aplica; web y mobile lo usan para
 * mostrar u ocultar «Editar» y «Cancelar»), y cómo se llena el formulario de edición.
 */

/**
 * Por qué no se puede cambiar un evento. `published` y `draft` dicen que ya está en el estado
 * pedido (publicar un evento publicado o despublicar un borrador).
 */
export type EventChangeRefusal =
    'not_found' | 'forbidden' | 'cancelled' | 'started' | 'finished' | 'published' | 'draft';

/** Cambio que se quiere hacer. */
export type EventChange = 'edit' | 'cancel' | 'publish' | 'unpublish';

/** Lo mínimo de un evento para decidirlo. Las fechas pueden venir como texto ISO o como `Date`. */
export interface ManagedEvent {
    date: string | Date;
    endDate?: string | Date | null;
    status: string;
    organizerId?: string | null;
    modalities?: readonly { date?: string | null; endDate?: string | null }[] | null;
    /**
     * Its times were not published (imported featured events): the dates are days in Lima, stored
     * at 00:00, and the event lasts until the end of its last day.
     */
    timeUnknown?: boolean | null;
}

/** Cuenta que pide el cambio. */
export interface EventManager {
    id: string;
    role: string;
}

const toTime = (value: string | Date) =>
    value instanceof Date ? value.getTime() : Date.parse(value);

const DAY_MS = 24 * 60 * 60 * 1000;
/** Perú stays at UTC−5 all year (no daylight saving time). */
const LIMA_OFFSET_MS = 5 * 60 * 60 * 1000;

/** The first instant after the Lima day that `time` falls on (the next 00:00 in Lima). */
export const endOfLimaDay = (time: number) =>
    Math.floor((time - LIMA_OFFSET_MS) / DAY_MS) * DAY_MS + DAY_MS + LIMA_OFFSET_MS;

/**
 * Cuándo termina el evento: lo último entre su inicio, su fin y el inicio o fin de cada modalidad.
 * Sin horas publicadas (`timeUnknown`), al final de ese último día en Lima: un evento importado sin
 * hora no termina a las 00:00 del día de la carrera.
 */
export const eventEndsAt = (
    event: Pick<ManagedEvent, 'date' | 'endDate' | 'modalities' | 'timeUnknown'>,
): number => {
    const last = Math.max(
        ...[
            event.date,
            event.endDate,
            ...(event.modalities ?? []).flatMap((item) => [item.date, item.endDate]),
        ]
            .filter((value): value is string | Date => Boolean(value))
            .map(toTime)
            .filter((time) => Number.isFinite(time)),
    );
    return event.timeUnknown === true && Number.isFinite(last) ? endOfLimaDay(last) : last;
};

/** ¿El evento está cancelado? Un evento cancelado no cuenta en indicadores ni gráficos. */
export const isCancelledEvent = (event: Pick<ManagedEvent, 'status'>) =>
    event.status === 'cancelled';

/** ¿El evento es un borrador? No lo ve el público y su organizador lo puede editar y publicar. */
export const isDraftEvent = (event: Pick<ManagedEvent, 'status'>) => event.status === 'draft';

/**
 * Motivo por el que `manager` no puede hacer `change` en `event`, o `null` si puede.
 * Solo el organizador dueño o un super administrador lo cambian. Un evento cancelado no se toca.
 * - Editar: un borrador siempre (al guardarlo se piden fechas futuras); uno publicado, hasta que empieza.
 * - Publicar: solo un borrador que todavía no empezó (si su fecha pasó, primero se edita).
 * - Despublicar: solo uno publicado que todavía no empezó; vuelve a borrador.
 * - Cancelar: uno publicado hasta que termina; un borrador, siempre.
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
    if (event.status === 'completed') return 'finished';
    if (change === 'publish' && !isDraftEvent(event)) return 'published';
    if (change === 'unpublish' && isDraftEvent(event)) return 'draft';
    // Un borrador se edita siempre y se cancela aunque su fecha haya pasado: nunca se publicó.
    if (isDraftEvent(event) && (change === 'edit' || change === 'cancel')) return null;
    if (change === 'publish') return toTime(event.date) <= now ? 'started' : null;
    if (eventEndsAt(event) <= now) return 'finished';
    // Ni se edita ni se despublica una vez empezado: despublicar lo volvería borrador y editable.
    if ((change === 'edit' || change === 'unpublish') && toTime(event.date) <= now)
        return 'started';
    return null;
};

/**
 * ¿`manager` puede duplicar el evento? Su organizador o un super administrador, en cualquier etapa
 * (también finalizado o cancelado): la copia es un evento nuevo, sin fechas.
 */
export const canDuplicateEvent = (
    event: Pick<ManagedEvent, 'organizerId'>,
    manager: EventManager,
) =>
    manager.role === 'super_admin' ||
    (manager.role === 'organizer' && event.organizerId === manager.id);

/** En qué etapa está un evento para su organizador. */
export type EventStage = 'draft' | 'published' | 'finished' | 'cancelled';

/** Nombre de cada etapa, como se muestra en el panel. */
export const eventStageLabels: Record<EventStage, string> = {
    draft: 'Borrador',
    published: 'Publicado',
    finished: 'Finalizado',
    cancelled: 'Cancelado',
};

/**
 * Etapa de un evento: cancelado, borrador, finalizado (publicado y ya terminó, o marcado como
 * completado) o publicado.
 */
export const eventStage = (
    event: Pick<ManagedEvent, 'status' | 'date' | 'endDate' | 'modalities' | 'timeUnknown'>,
    now: number,
): EventStage => {
    if (isCancelledEvent(event)) return 'cancelled';
    if (isDraftEvent(event)) return 'draft';
    if (event.status === 'completed' || eventEndsAt(event) <= now) return 'finished';
    return 'published';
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
        includesMinors?: boolean;
        minAge?: number | null;
        maxAge?: number | null;
        id?: string;
        price?: number | null;
        capacity?: number | null;
        registrationDeadline?: string | null;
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

/** Fecha límite de inscripción como día y hora del formulario, en hora de Perú. */
const deadlineFields = (iso?: string | null) => {
    const { day, time } = peruDayAndTime(iso ?? undefined);
    return { deadlineDay: day, deadlineTime: time };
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
        includesMinors: modality.includesMinors === true,
        minAge:
            modality.minAge === null || modality.minAge === undefined
                ? ''
                : String(modality.minAge),
        maxAge:
            modality.maxAge === null || modality.maxAge === undefined
                ? ''
                : String(modality.maxAge),
        // Al editar, el ID conserva la modalidad y sus inscripciones.
        id: modality.id ?? '',
        price:
            modality.price === null || modality.price === undefined ? '' : String(modality.price),
        capacity:
            modality.capacity === null || modality.capacity === undefined
                ? ''
                : String(modality.capacity),
        ...deadlineFields(modality.registrationDeadline),
    })),
});

const noTimes: FormTimes = { startDay: '', startTime: '', endDay: '', endTime: '' };

/**
 * Valores del formulario para duplicar un evento: los mismos datos, modalidades, categorías,
 * lugares y recorridos, sin ninguna fecha (ni del evento ni de sus modalidades).
 */
export const duplicateEventValues = <S extends string>(event: EditableEvent<S>) => {
    const values = eventFormValues(event);
    return {
        ...values,
        times: noTimes,
        // Sin fechas (tampoco la límite de inscripción) ni IDs: la copia es un evento nuevo.
        modalities: values.modalities.map((modality) => ({
            ...modality,
            ...noTimes,
            id: '',
            deadlineDay: '',
            deadlineTime: '',
        })),
    };
};
