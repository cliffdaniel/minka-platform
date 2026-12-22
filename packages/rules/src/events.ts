/**
 * Editar y cancelar eventos: quién puede y cuándo (la API lo aplica; web y mobile lo usan para
 * mostrar u ocultar «Editar» y «Cancelar»), y cómo se llena el formulario de edición.
 */

import { LIMA_UTC_OFFSET_MS, MILLISECONDS_PER_DAY } from './units';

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

/** What `refuseEventChange` decides on: who wants to make which change to which event, and when. */
export interface EventChangeRequest {
    event: ManagedEvent | null | undefined;
    manager: EventManager;
    change: EventChange;
    now: number;
}

const toTime = (value: string | Date) =>
    value instanceof Date ? value.getTime() : Date.parse(value);

/** The first instant after the Lima day that `time` falls on (the next 00:00 in Lima). */
export const endOfLimaDay = (time: number): number =>
    Math.floor((time + LIMA_UTC_OFFSET_MS) / MILLISECONDS_PER_DAY) * MILLISECONDS_PER_DAY +
    MILLISECONDS_PER_DAY -
    LIMA_UTC_OFFSET_MS;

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
export const isCancelledEvent = (event: Pick<ManagedEvent, 'status'>): boolean =>
    event.status === 'cancelled';

/** ¿El evento es un borrador? No lo ve el público y su organizador lo puede editar y publicar. */
export const isDraftEvent = (event: Pick<ManagedEvent, 'status'>): boolean =>
    event.status === 'draft';

/**
 * Motivo por el que `manager` no puede hacer `change` en `event`, o `null` si puede.
 * Solo el organizador dueño o un super administrador lo cambian. Un evento cancelado no se toca.
 * - Editar: un borrador siempre (al guardarlo se piden fechas futuras); uno publicado, hasta que empieza.
 * - Publicar: solo un borrador que todavía no empezó (si su fecha pasó, primero se edita).
 * - Despublicar: solo uno publicado que todavía no empezó; vuelve a borrador.
 * - Cancelar: uno publicado hasta que termina; un borrador, siempre.
 */
export const refuseEventChange = ({
    event,
    manager,
    change,
    now,
}: EventChangeRequest): EventChangeRefusal | null => {
    if (!event) {
        return 'not_found';
    }

    if (manager.role !== 'super_admin' && event.organizerId !== manager.id) {
        return 'forbidden';
    }

    return statusRefusal(event, change) ?? timeRefusal(event, change, now);
};

/** The refusal that the event's status alone decides: cancelled, finished or already as asked. */
const statusRefusal = (event: ManagedEvent, change: EventChange): EventChangeRefusal | null => {
    if (isCancelledEvent(event)) {
        return 'cancelled';
    }

    if (event.status === 'completed') {
        return 'finished';
    }

    if (change === 'publish' && !isDraftEvent(event)) {
        return 'published';
    }

    if (change === 'unpublish' && isDraftEvent(event)) {
        return 'draft';
    }

    return null;
};

/** The refusal that the event's dates decide: started or finished. */
const timeRefusal = (
    event: ManagedEvent,
    change: EventChange,
    now: number,
): EventChangeRefusal | null => {
    // Un borrador se edita siempre y se cancela aunque su fecha haya pasado: nunca se publicó.
    if (isDraftEvent(event) && (change === 'edit' || change === 'cancel')) {
        return null;
    }

    if (change === 'publish') {
        return toTime(event.date) <= now ? 'started' : null;
    }

    if (eventEndsAt(event) <= now) {
        return 'finished';
    }

    // Ni se edita ni se despublica una vez empezado: despublicar lo volvería borrador y editable.
    if ((change === 'edit' || change === 'unpublish') && toTime(event.date) <= now) {
        return 'started';
    }

    return null;
};

/**
 * ¿`manager` puede duplicar el evento? Su organizador o un super administrador, en cualquier etapa
 * (también finalizado o cancelado): la copia es un evento nuevo, sin fechas.
 */
export const canDuplicateEvent = (
    event: Pick<ManagedEvent, 'organizerId'>,
    manager: EventManager,
): boolean =>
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
    if (isCancelledEvent(event)) {
        return 'cancelled';
    }

    if (isDraftEvent(event)) {
        return 'draft';
    }

    if (event.status === 'completed' || eventEndsAt(event) <= now) {
        return 'finished';
    }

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

/** Where the day (`YYYY-MM-DD`) and the time (`HH:mm`) sit in an ISO date. */
const ISO_DAY_END = 10;
const ISO_TIME_START = 11;
const ISO_TIME_END = 16;

// Perú no cambia de hora en el año: siempre UTC−5, igual que las fechas que arman los formularios.
const peruDayAndTime = (iso?: string) => {
    const time = iso ? Date.parse(iso) : Number.NaN;

    if (!Number.isFinite(time)) {
        return { day: '', time: '' };
    }

    const local = new Date(time + LIMA_UTC_OFFSET_MS).toISOString();

    return { day: local.slice(0, ISO_DAY_END), time: local.slice(ISO_TIME_START, ISO_TIME_END) };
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

/** A number of the form as its text: empty when there is none. */
const numberField = (value?: number | null): string =>
    value === null || value === undefined ? '' : String(value);

/** A modality of the event form, every field as the form's text. */
export interface EventFormModality extends FormTimes {
    name: string;
    categories: string;
    location: string;
    finishLocation: string;
    garminUrl: string;
    includesMinors: boolean;
    minAge: string;
    maxAge: string;
    id: string;
    price: string;
    capacity: string;
    deadlineDay: string;
    deadlineTime: string;
}

/** The values of the event form. */
export interface EventFormValues<S extends string> {
    title: string;
    city: string;
    location: string;
    finishLocation: string;
    sport: S;
    times: FormTimes;
    modalities: EventFormModality[];
}

/** Un evento guardado, como valores del formulario para editarlo (fechas en hora de Perú; categorías separadas por comas). */
export const eventFormValues = <S extends string>(event: EditableEvent<S>): EventFormValues<S> => ({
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
        minAge: numberField(modality.minAge),
        maxAge: numberField(modality.maxAge),
        // Al editar, el ID conserva la modalidad y sus inscripciones.
        id: modality.id ?? '',
        price: numberField(modality.price),
        capacity: numberField(modality.capacity),
        ...deadlineFields(modality.registrationDeadline),
    })),
});

const noTimes: FormTimes = { startDay: '', startTime: '', endDay: '', endTime: '' };

/**
 * Valores del formulario para duplicar un evento: los mismos datos, modalidades, categorías,
 * lugares y recorridos, sin ninguna fecha (ni del evento ni de sus modalidades).
 */
export const duplicateEventValues = <S extends string>(
    event: EditableEvent<S>,
): EventFormValues<S> => {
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
