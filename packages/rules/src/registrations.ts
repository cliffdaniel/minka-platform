/**
 * Inscripción a un evento: precio y cupos por modalidad, cuándo se puede inscribir, datos del
 * participante y resumen para el organizador. Las aplican la API (que decide) y web y mobile (que
 * muestran y marcan los campos antes de enviar).
 */
import { BRAND_NAME } from './beta';
import { normalizeWhatsapp } from './contact';

/** Precio máximo de una modalidad, en soles, y cupo máximo. */
export const MAX_MODALITY_PRICE = 99_999;
export const MAX_MODALITY_CAPACITY = 100_000;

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
export const formatSoles = (price?: number | null) => {
    if (price === null || price === undefined) return 'Consultar con el organizador';
    if (price === 0) return 'Gratis';
    return `S/ ${price.toFixed(2)}`;
};

const toTime = (value?: string | null) => (value ? Date.parse(value) : Number.NaN);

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
    if (price !== null && price !== undefined) {
        if (!Number.isFinite(price) || price < 0 || price > MAX_MODALITY_PRICE) {
            return `El precio de ${name} debe estar entre S/ 0 y S/ ${MAX_MODALITY_PRICE}.`;
        }
        // Con tolerancia: en coma flotante 19.99 * 100 da 1998.9999999999998.
        if (Math.abs(Math.round(price * 100) - price * 100) > 1e-6)
            return `El precio de ${name} admite hasta dos decimales.`;
    }
    if (
        capacity !== null &&
        capacity !== undefined &&
        (!Number.isInteger(capacity) || capacity < 1 || capacity > MAX_MODALITY_CAPACITY)
    ) {
        return `El cupo de ${name} debe ser un número entero entre 1 y ${MAX_MODALITY_CAPACITY}.`;
    }
    if (registrationDeadline) {
        const start = modality.date
            ? toTime(modality.date)
            : eventStart instanceof Date
              ? eventStart.getTime()
              : toTime(eventStart);
        const deadline = toTime(registrationDeadline);
        if (!Number.isFinite(deadline) || !Number.isFinite(start))
            return `La fecha límite de inscripción de ${name} no es válida.`;
        if (deadline > start)
            return `La fecha límite de inscripción de ${name} debe ser antes de su inicio.`;
    }
    return null;
};

/** Cupos libres, o `null` si la modalidad no tiene cupo máximo. */
export const spotsLeft = (capacity: number | null | undefined, taken: number) =>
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
export const registersExternally = (event: { externalRegistration?: boolean | null }) =>
    event.externalRegistration === true;

/**
 * Motivo por el que no se puede inscribir en `modality`, o `null` si se puede. Un evento con
 * inscripción externa nunca se inscribe en Runkay. El evento debe estar publicado; la modalidad, tener precio; la inscripción cierra en la fecha límite o, sin ella, al
 * inicio de la modalidad; y `taken` (pendientes y confirmadas) no puede llegar al cupo.
 */
export const registrationClosedReason = (
    event: { status: string; date: string | Date; externalRegistration?: boolean | null },
    modality: ModalitySales,
    taken: number,
    now: number,
): RegistrationClosedReason | null => {
    if (registersExternally(event)) return 'external';
    if (event.status !== 'published') return 'not_open';
    if (modality.price === null || modality.price === undefined) return 'no_price';
    const eventStart = event.date instanceof Date ? event.date.getTime() : toTime(event.date);
    const closesAt = modality.registrationDeadline
        ? toTime(modality.registrationDeadline)
        : modality.date
          ? toTime(modality.date)
          : eventStart;
    if (!(closesAt > now)) return 'closed';
    if (spotsLeft(modality.capacity, taken) === 0) return 'full';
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

/** Tipo de documento del participante. */
export type DocumentType = 'dni' | 'ce' | 'passport';

export const documentTypeLabels: Record<DocumentType, string> = {
    dni: 'DNI',
    ce: 'Carné de extranjería',
    passport: 'Pasaporte',
};

/** Solo las claves propias: `in` también acepta las heredadas, como `constructor` o `toString`. */
export const isDocumentType = (value: unknown): value is DocumentType =>
    typeof value === 'string' && Object.hasOwn(documentTypeLabels, value);

const documentPatterns: Record<DocumentType, RegExp> = {
    dni: /^\d{8}$/,
    ce: /^[A-Z0-9]{8,12}$/,
    passport: /^[A-Z0-9]{6,12}$/,
};

/** Documento sin espacios, puntos ni guiones, en mayúsculas; `null` si no cumple su formato. */
export const normalizeDocument = (type: DocumentType, value: string) => {
    const clean = value.replace(/[\s.-]/g, '').toUpperCase();
    return documentPatterns[type].test(clean) ? clean : null;
};

/**
 * Celular: peruano (9 dígitos que empiezan con 9, con o sin +51) o internacional con `+` y 8 a 15
 * dígitos. Se guarda como `+51…` o `+…`; `null` si no es válido.
 */
export const normalizePhone = (value: string) => {
    const peruvian = normalizeWhatsapp(value);
    if (peruvian) return peruvian;
    const digits = value.replace(/[\s().-]/g, '');
    return /^\+[1-9]\d{7,14}$/.test(digits) && !digits.startsWith('+51') ? digits : null;
};

/** Datos mínimos del participante, tal como se escriben en el formulario. */
export interface ParticipantInput {
    fullName: string;
    documentType: string;
    documentNumber: string;
    phone: string;
    /** `AAAA-MM-DD`. */
    birthDate: string;
    emergencyContactName: string;
    emergencyContactPhone: string;
}

export type ParticipantField = keyof ParticipantInput;

export const participantFieldLabels: Record<ParticipantField, string> = {
    fullName: 'Nombre y apellidos',
    documentType: 'Tipo de documento',
    documentNumber: 'Número de documento',
    phone: 'Celular',
    birthDate: 'Fecha de nacimiento',
    emergencyContactName: 'Contacto de emergencia',
    emergencyContactPhone: 'Celular del contacto de emergencia',
};

export const participantErrorMessages: Record<ParticipantField, string> = {
    fullName: 'Escribe tu nombre y apellidos (de 2 a 120 caracteres).',
    documentType: 'Elige el tipo de documento.',
    documentNumber:
        'Revisa el número: el DNI tiene 8 dígitos; el carné de extranjería, de 8 a 12 caracteres; el pasaporte, de 6 a 12.',
    phone: 'Ingresa un celular peruano de 9 dígitos o uno internacional con +, por ejemplo +56 9 1234 5678.',
    birthDate: 'Ingresa una fecha de nacimiento válida (AAAA-MM-DD).',
    emergencyContactName: 'Escribe el nombre de tu contacto de emergencia (de 2 a 120 caracteres).',
    emergencyContactPhone:
        'Ingresa el celular de tu contacto de emergencia: peruano de 9 dígitos o internacional con +.',
};

const validName = (value: string) => value.trim().length >= 2 && value.trim().length <= 120;

const validBirthDate = (value: string, now: number) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const time = Date.parse(`${value}T00:00:00Z`);
    if (!Number.isFinite(time) || new Date(time).toISOString().slice(0, 10) !== value) return false;
    return time < now && time > now - 110 * 365.25 * 86_400_000;
};

/** Valores normalizados y errores por campo de los datos del participante. */
export const checkParticipant = (input: ParticipantInput, now: number) => {
    const errors: Partial<Record<ParticipantField, string>> = {};
    const documentType = isDocumentType(input.documentType) ? input.documentType : null;
    if (!validName(input.fullName)) errors.fullName = participantErrorMessages.fullName;
    if (!documentType) errors.documentType = participantErrorMessages.documentType;
    const documentNumber = documentType
        ? normalizeDocument(documentType, input.documentNumber)
        : null;
    if (documentType && !documentNumber)
        errors.documentNumber = participantErrorMessages.documentNumber;
    const phone = normalizePhone(input.phone);
    if (!phone) errors.phone = participantErrorMessages.phone;
    if (!validBirthDate(input.birthDate.trim(), now))
        errors.birthDate = participantErrorMessages.birthDate;
    if (!validName(input.emergencyContactName))
        errors.emergencyContactName = participantErrorMessages.emergencyContactName;
    const emergencyContactPhone = normalizePhone(input.emergencyContactPhone);
    if (!emergencyContactPhone)
        errors.emergencyContactPhone = participantErrorMessages.emergencyContactPhone;
    return {
        errors,
        values: {
            fullName: input.fullName.trim().replace(/\s+/g, ' '),
            documentType: documentType ?? 'dni',
            documentNumber: documentNumber ?? '',
            phone: phone ?? '',
            birthDate: input.birthDate.trim(),
            emergencyContactName: input.emergencyContactName.trim().replace(/\s+/g, ' '),
            emergencyContactPhone: emergencyContactPhone ?? '',
        },
    };
};

/**
 * Las cuatro cifras del panel del organizador: inscritos (pendientes y confirmadas), confirmados,
 * pendientes e ingreso confirmado en soles (sumado en céntimos para no arrastrar decimales).
 */
export const summarizeRegistrations = (
    items: readonly { status: RegistrationStatus | string; amount: number }[],
) => {
    const confirmed = items.filter((item) => item.status === 'confirmed');
    const pending = items.filter((item) => item.status === 'pending');
    const cents = confirmed.reduce((total, item) => total + Math.round(item.amount * 100), 0);
    return {
        registered: confirmed.length + pending.length,
        confirmed: confirmed.length,
        pending: pending.length,
        confirmedIncome: cents / 100,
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
    if (price && !/^\d+(\.\d{1,2})?$/.test(price))
        return { error: `Escribe el precio de ${label} en soles, por ejemplo 80 o 80.50.` };
    if (capacity && !/^\d+$/.test(capacity))
        return { error: `Escribe el cupo de ${label} como un número entero.` };
    if (Boolean(day) !== Boolean(time))
        return { error: `Completa la fecha y la hora límite de inscripción de ${label}.` };
    if (day && (!/^\d{4}-\d{2}-\d{2}$/.test(day) || !/^\d{2}:\d{2}$/.test(time))) {
        return { error: `La fecha límite de inscripción de ${label} no es válida.` };
    }
    return {
        ...(price ? { price: Number(price) } : {}),
        ...(capacity ? { capacity: Number(capacity) } : {}),
        // Perú no cambia de hora: siempre UTC−5, como el resto del formulario.
        ...(day ? { registrationDeadline: `${day}T${time}:00-05:00` } : {}),
    };
};
