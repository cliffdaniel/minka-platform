/**
 * Inscripción a un evento: precio y cupos por modalidad, cuándo se puede inscribir, datos del
 * participante y resumen para el organizador. Las aplican la API (que decide) y web y mobile (que
 * muestran y marcan los campos antes de enviar).
 */
import { BRAND_NAME } from './beta';
import { CENTS_PER_SOL } from './units';

/** Precio máximo de una modalidad, en soles, y cupo máximo. */
export const MAX_MODALITY_PRICE = 99_999;
export const MAX_MODALITY_CAPACITY = 100_000;

const SOL_DECIMALS = 2;

/** Floating point slack when checking cents: 19.99 * 100 is 1998.9999999999998. */
const CENTS_TOLERANCE = 1e-6;

/** Lo que una modalidad dice sobre su inscripción. `price` en soles: `0` es gratis; sin precio, «consultar». */
export interface ModalitySales {
    name?: string;
    price?: number | null;
    capacity?: number | null;
    /** Fecha y hora límite de inscripción (ISO). */
    registrationDeadline?: string | null;
    /** Inicio propio de la modalidad (ISO); si falta, el del evento. */
    date?: string | null;
}

/** Precio para mostrar: «Gratis», «S/ 80.00» o «Consultar con el organizador» si no lo definió. */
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
 * Problema con el precio, el cupo o la fecha límite de una modalidad, o `null` si están bien.
 * `eventStart` es el inicio del evento (ISO), para las modalidades sin inicio propio.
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

/** Cupos libres, o `null` si la modalidad no tiene cupo máximo. */
export const spotsLeft = (capacity: number | null | undefined, taken: number): number | null =>
    capacity === null || capacity === undefined ? null : Math.max(0, capacity - taken);

/**
 * Por qué no se puede inscribir en una modalidad. `external`: el evento se inscribe solo en la web
 * oficial del organizador (events-brands C1, eventos destacados importados): Runkay no recibe
 * inscripciones ni pagos para él.
 */
export type RegistrationClosedReason = 'external' | 'not_open' | 'no_price' | 'closed' | 'full';

/** The Spanish message the API sends with its 409 when an event takes registrations only on its official site. */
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
 * Motivo por el que no se puede inscribir en `modality`, o `null` si se puede. Un evento con
 * inscripción externa nunca se inscribe en Runkay. El evento debe estar publicado; la modalidad, tener precio; la inscripción cierra en la fecha límite o, sin ella, al
 * inicio de la modalidad; y `taken` (pendientes y confirmadas) no puede llegar al cupo.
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

/** Estado de una inscripción. */
export type RegistrationStatus = 'pending' | 'confirmed' | 'cancelled';

export const registrationStatusLabels: Record<RegistrationStatus, string> = {
    pending: 'Pendiente de pago',
    confirmed: 'Confirmada',
    cancelled: 'Cancelada',
};

/** Gratis queda confirmada al instante; con precio, pendiente hasta que el organizador confirme el pago. */
export const initialRegistrationStatus = (price: number): RegistrationStatus =>
    price === 0 ? 'confirmed' : 'pending';

/**
 * Las cuatro cifras del panel del organizador: inscritos (pendientes y confirmadas), confirmados,
 * pendientes e ingreso confirmado en soles (sumado en céntimos para no arrastrar decimales).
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

/** Precio, cupo y fecha límite tal como se escriben en el formulario de una modalidad. */
export interface ModalitySalesFields {
    price: string;
    capacity: string;
    /** `AAAA-MM-DD` y `HH:MM`, en hora de Perú. */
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
 * Lee precio, cupo y fecha límite del formulario. Vacíos quedan sin definir. Acepta coma decimal
 * («80,50»). Solo comprueba la forma; `modalitySalesProblem` comprueba los límites y la fecha.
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
        // Perú no cambia de hora: siempre UTC−5, como el resto del formulario.
        ...(day ? { registrationDeadline: `${day}T${time}:00-05:00` } : {}),
    };
};
