/**
 * Registration for an event: price and spots per modality, when one can register, the participant's
 * data and the summary for the organizer. The API applies these rules (it decides), and so do web
 * and mobile (they show the fields and flag them before sending).
 */
import { BRAND_NAME } from './beta.js';
import { CENTS_PER_SOL } from './units.js';

/** Highest price of a modality, in soles, and highest number of spots. */
export const MAX_MODALITY_PRICE = 99_999;
export const MAX_MODALITY_CAPACITY = 100_000;

const SOL_DECIMALS = 2;

/** Floating point slack when checking cents: 19.99 * 100 is 1998.9999999999998. */
const CENTS_TOLERANCE = 1e-6;

/**
 * What a modality says about its registration. `price` in soles: `0` is free; with no price,
 * «consultar».
 */
export interface ModalitySales {
    name?: string;
    price?: number | null;
    capacity?: number | null;
    /** Registration deadline, date and time (ISO). */
    registrationDeadline?: string | null;
    /** The modality's own start (ISO); when missing, the event's start. */
    date?: string | null;
}

/**
 * Price to display: «Gratis», «S/ 80.00», or «Consultar con el organizador» when the organizer has
 * not set it.
 */
export const formatSoles = (price?: number | null): string => {
    if (price === null || price === undefined) {
        return 'Consultar con el organizador';
    }

    if (price === 0) {
        return 'Gratis';
    }

    return `S/ ${price.toFixed(SOL_DECIMALS)}`;
};

const toTime = (value?: string | null) => (value ? Date.parse(value) : Number.NaN);

const dateTime = (value: string | Date) =>
    value instanceof Date ? value.getTime() : toTime(value);

const priceProblem = (price: number, name: string): string | null => {
    if (!Number.isFinite(price) || price < 0 || price > MAX_MODALITY_PRICE) {
        return `El precio de ${name} debe estar entre S/ 0 y S/ ${MAX_MODALITY_PRICE}.`;
    }

    const cents = price * CENTS_PER_SOL;

    return Math.abs(Math.round(cents) - cents) > CENTS_TOLERANCE
        ? `El precio de ${name} admite hasta dos decimales.`
        : null;
};

const capacityProblem = (capacity: number, name: string): string | null =>
    !Number.isInteger(capacity) || capacity < 1 || capacity > MAX_MODALITY_CAPACITY
        ? `El cupo de ${name} debe ser un número entero entre 1 y ${MAX_MODALITY_CAPACITY}.`
        : null;

const deadlineProblem = (deadline: number, start: number, name: string): string | null => {
    if (!Number.isFinite(deadline) || !Number.isFinite(start)) {
        return `La fecha límite de inscripción de ${name} no es válida.`;
    }

    return deadline > start
        ? `La fecha límite de inscripción de ${name} debe ser antes de su inicio.`
        : null;
};

/**
 * The problem with a modality's price, spots or deadline, or `null` when they are fine.
 * `eventStart` is the event's start (ISO), for modalities without a start of their own.
 */
export const modalitySalesProblem = (
    modality: ModalitySales,
    eventStart: string | Date,
): string | null => {
    const name = modality.name ? `«${modality.name}»` : 'la modalidad';
    const { price, capacity, registrationDeadline } = modality;
    const start = modality.date ? toTime(modality.date) : dateTime(eventStart);

    return (
        (price === null || price === undefined ? null : priceProblem(price, name)) ??
        (capacity === null || capacity === undefined ? null : capacityProblem(capacity, name)) ??
        (registrationDeadline ? deadlineProblem(toTime(registrationDeadline), start, name) : null)
    );
};

/** Spots left, or `null` when the modality has no spot limit. */
export const spotsLeft = (capacity: number | null | undefined, taken: number): number | null =>
    capacity === null || capacity === undefined ? null : Math.max(0, capacity - taken);

/**
 * Why registration for a modality is not possible. `external`: the event takes registrations only
 * on the organizer's official site (events-brands C1, imported featured events): Runkay takes no
 * registrations or payments for it.
 */
export type RegistrationClosedReason = 'external' | 'not_open' | 'no_price' | 'closed' | 'full';

/**
 * The Spanish message the API sends with its 409 when an event takes registrations only on its
 * official site.
 */
export const externalRegistrationMessage = `Las inscripciones de este evento se hacen en la web oficial del organizador, no en ${BRAND_NAME}.`;

export const registrationClosedMessages: Record<RegistrationClosedReason, string> = {
    external: externalRegistrationMessage,
    not_open: 'Este evento no recibe inscripciones.',
    no_price: 'El organizador todavía no definió el precio: consulta con él para inscribirte.',
    closed: 'Las inscripciones de esta modalidad ya cerraron.',
    full: 'No quedan cupos en esta modalidad.',
};

/** Does the event take registrations only on its official site (`externalRegistration`)? */
export const registersExternally = (event: { externalRegistration?: boolean | null }): boolean =>
    event.externalRegistration === true;

/** A registration someone wants to make: the event, its modality, the spots taken and when. */
export interface RegistrationAttempt {
    event: { status: string; date: string | Date; externalRegistration?: boolean | null };
    modality: ModalitySales;
    /** Pending and confirmed registrations of the modality. */
    taken: number;
    now: number;
}

/** When registration closes: the deadline or, without one, the start of the modality or event. */
const closingTime = (modality: ModalitySales, eventDate: string | Date): number => {
    if (modality.registrationDeadline) {
        return toTime(modality.registrationDeadline);
    }

    return modality.date ? toTime(modality.date) : dateTime(eventDate);
};

/**
 * Why registration for `modality` is not possible, or `null` when it is. An event with external
 * registration never takes registrations in Runkay. The event must be published and the modality
 * must have a price; registration closes at the deadline or, without one, at the start of the
 * modality; and `taken` (pending and confirmed) cannot reach the spot limit.
 */
export const registrationClosedReason = ({
    event,
    modality,
    taken,
    now,
}: RegistrationAttempt): RegistrationClosedReason | null => {
    if (registersExternally(event)) {
        return 'external';
    }

    if (event.status !== 'published') {
        return 'not_open';
    }

    if (modality.price === null || modality.price === undefined) {
        return 'no_price';
    }

    if (!(closingTime(modality, event.date) > now)) {
        return 'closed';
    }

    if (spotsLeft(modality.capacity, taken) === 0) {
        return 'full';
    }

    return null;
};

/** Status of a registration. */
export type RegistrationStatus = 'pending' | 'confirmed' | 'cancelled';

export const registrationStatusLabels: Record<RegistrationStatus, string> = {
    pending: 'Pendiente de pago',
    confirmed: 'Confirmada',
    cancelled: 'Cancelada',
};

/**
 * A free registration is confirmed at once; a paid one stays pending until the organizer confirms
 * the payment.
 */
export const initialRegistrationStatus = (price: number): RegistrationStatus =>
    price === 0 ? 'confirmed' : 'pending';

/**
 * The four figures of the organizer's dashboard: registered athletes (pending and confirmed),
 * confirmed, pending, and confirmed income in soles (summed in cents to avoid stray decimals).
 */
export const summarizeRegistrations = (
    // Any status: the API also counts rows whose status is not a `RegistrationStatus`.
    items: readonly { status: string; amount: number }[],
): { registered: number; confirmed: number; pending: number; confirmedIncome: number } => {
    const confirmed = items.filter((item) => item.status === 'confirmed');
    const pending = items.filter((item) => item.status === 'pending');

    const cents = confirmed.reduce(
        (total, item) => total + Math.round(item.amount * CENTS_PER_SOL),
        0,
    );

    return {
        registered: confirmed.length + pending.length,
        confirmed: confirmed.length,
        pending: pending.length,
        confirmedIncome: cents / CENTS_PER_SOL,
    };
};

/** Price, spots and deadline as typed in a modality's form. */
export interface ModalitySalesFields {
    price: string;
    capacity: string;
    /** `YYYY-MM-DD` and `HH:MM`, in Peru time. */
    deadlineDay: string;
    deadlineTime: string;
}

export const blankModalitySales: ModalitySalesFields = {
    price: '',
    capacity: '',
    deadlineDay: '',
    deadlineTime: '',
};

/** The modality's sales fields, trimmed, with the label of the modality for the messages. */
interface SalesText {
    label: string;
    price: string;
    capacity: string;
    day: string;
    time: string;
}

/** What is wrong with the shape of the sales fields, if anything. */
const salesFormatError = ({ label, price, capacity, day, time }: SalesText): string | null => {
    if (price && !/^\d+(\.\d{1,2})?$/.test(price)) {
        return `Escribe el precio de ${label} en soles, por ejemplo 80 o 80.50.`;
    }

    if (capacity && !/^\d+$/.test(capacity)) {
        return `Escribe el cupo de ${label} como un número entero.`;
    }

    if (Boolean(day) !== Boolean(time)) {
        return `Completa la fecha y la hora límite de inscripción de ${label}.`;
    }

    if (day && (!/^\d{4}-\d{2}-\d{2}$/.test(day) || !/^\d{2}:\d{2}$/.test(time))) {
        return `La fecha límite de inscripción de ${label} no es válida.`;
    }

    return null;
};

/**
 * Reads price, spots and deadline from the form. Empty fields stay undefined. Accepts a decimal
 * comma («80,50»). Only checks the shape; `modalitySalesProblem` checks the limits and the date.
 */
export const readModalitySales = (
    fields: ModalitySalesFields,
    name: string,
): { price?: number; capacity?: number; registrationDeadline?: string } | { error: string } => {
    const label = name.trim() ? `«${name.trim()}»` : 'la modalidad';
    const price = fields.price.trim().replace(',', '.');
    const capacity = fields.capacity.trim();
    const [day, time] = [fields.deadlineDay.trim(), fields.deadlineTime.trim()];
    const error = salesFormatError({ label, price, capacity, day, time });

    if (error) {
        return { error };
    }

    return {
        ...(price ? { price: Number(price) } : {}),
        ...(capacity ? { capacity: Number(capacity) } : {}),
        // Peru has no daylight saving time: always UTC−5, like the rest of the form.
        ...(day ? { registrationDeadline: `${day}T${time}:00-05:00` } : {}),
    };
};
