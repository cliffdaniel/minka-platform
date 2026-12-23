/**
 * Editing and cancelling events: who can and when (the API enforces it; web and mobile use it to
 * show or hide «Editar» and «Cancelar»), and how the edit form is filled.
 */

import { LIMA_UTC_OFFSET_MS, MILLISECONDS_PER_DAY } from './units.js';

/**
 * Why an event cannot be changed. `published` and `draft` say it is already in the requested
 * state (publishing a published event or unpublishing a draft).
 */
export type EventChangeRefusal =
    'not_found' | 'forbidden' | 'cancelled' | 'started' | 'finished' | 'published' | 'draft';

/** The change someone wants to make. */
export type EventChange = 'edit' | 'cancel' | 'publish' | 'unpublish';

/** The minimum of an event needed to decide. Dates may come as ISO text or as a `Date`. */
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

/** The account that asks for the change. */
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
 * When the event ends: the latest among its start, its end and each modality's start or end.
 * Without published times (`timeUnknown`), at the end of that last day in Lima: an imported event
 * without a time does not end at 00:00 on race day.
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

/** Whether the event is cancelled. A cancelled event does not count in stats or charts. */
export const isCancelledEvent = (event: Pick<ManagedEvent, 'status'>): boolean =>
    event.status === 'cancelled';

/** Whether the event is a draft: hidden from the public; its organizer can edit and publish it. */
export const isDraftEvent = (event: Pick<ManagedEvent, 'status'>): boolean =>
    event.status === 'draft';

/**
 * The reason `manager` cannot make `change` to `event`, or `null` if they can.
 * Only the owning organizer or a super administrator changes it. A cancelled event is not touched.
 * - Edit: a draft, always (saving it asks for future dates); a published one, until it starts.
 * - Publish: only a draft that has not started yet (if its date has passed, it is edited first).
 * - Unpublish: only a published one that has not started yet; it goes back to draft.
 * - Cancel: a published one until it ends; a draft, always.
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
    // A draft can always be edited, and cancelled even after its date: it was never published.
    if (isDraftEvent(event) && (change === 'edit' || change === 'cancel')) {
        return null;
    }

    if (change === 'publish') {
        return toTime(event.date) <= now ? 'started' : null;
    }

    if (eventEndsAt(event) <= now) {
        return 'finished';
    }

    // Once started, no editing and no unpublishing: unpublishing would make it an editable draft.
    if ((change === 'edit' || change === 'unpublish') && toTime(event.date) <= now) {
        return 'started';
    }

    return null;
};

/**
 * Whether `manager` can duplicate the event. Its organizer or a super administrator, at any stage
 * (finished or cancelled too): the copy is a new event, without dates.
 */
export const canDuplicateEvent = (
    event: Pick<ManagedEvent, 'organizerId'>,
    manager: EventManager,
): boolean =>
    manager.role === 'super_admin' ||
    (manager.role === 'organizer' && event.organizerId === manager.id);

/** The stage an event is at, for its organizer. */
export type EventStage = 'draft' | 'published' | 'finished' | 'cancelled';

/** Name of each stage, as the dashboard shows it. */
export const eventStageLabels: Record<EventStage, string> = {
    draft: 'Borrador',
    published: 'Publicado',
    finished: 'Finalizado',
    cancelled: 'Cancelado',
};

/**
 * An event's stage: cancelled, draft, finished (published and already over, or marked as
 * completed) or published.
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

/** Day (`YYYY-MM-DD`) and time (`HH:MM`) of a form, in Peru time. */
export interface FormTimes {
    startDay: string;
    startTime: string;
    endDay: string;
    endTime: string;
}

/** The minimum of a saved event needed to fill the edit form. */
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

// Peru does not change its clocks during the year: always UTC−5, like the dates the forms build.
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

/** Registration deadline as the form's day and time, in Peru time. */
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

/**
 * A saved event as the values of the form that edits it (dates in Peru time; categories separated
 * by commas).
 */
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
        // When editing, the ID keeps the modality and its registrations.
        id: modality.id ?? '',
        price: numberField(modality.price),
        capacity: numberField(modality.capacity),
        ...deadlineFields(modality.registrationDeadline),
    })),
});

const noTimes: FormTimes = { startDay: '', startTime: '', endDay: '', endTime: '' };

/**
 * Form values to duplicate an event: the same data, modalities, categories, places and routes,
 * without any date (neither the event's nor its modalities').
 */
export const duplicateEventValues = <S extends string>(
    event: EditableEvent<S>,
): EventFormValues<S> => {
    const values = eventFormValues(event);

    return {
        ...values,
        times: noTimes,
        // No dates (not even the registration deadline) and no IDs: the copy is a new event.
        modalities: values.modalities.map((modality) => ({
            ...modality,
            ...noTimes,
            id: '',
            deadlineDay: '',
            deadlineTime: '',
        })),
    };
};
