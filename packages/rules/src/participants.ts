/** The participant of a registration: identity document, phone and emergency contact. */

import { normalizeWhatsapp } from './contact';
import type { FieldErrors, FormCheck } from './form-check';
import { MILLISECONDS_PER_DAY } from './units';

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
export const normalizeDocument = (type: DocumentType, value: string): string | null => {
    const clean = value.replaceAll(/[\s.-]/g, '').toUpperCase();

    return documentPatterns[type].test(clean) ? clean : null;
};

/**
 * Celular: peruano (9 dígitos que empiezan con 9, con o sin +51) o internacional con `+` y 8 a 15
 * dígitos. Se guarda como `+51…` o `+…`; `null` si no es válido.
 */
export const normalizePhone = (value: string): string | null => {
    const peruvian = normalizeWhatsapp(value);

    if (peruvian) {
        return peruvian;
    }

    const digits = value.replaceAll(/[\s().-]/g, '');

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

const MIN_NAME_LENGTH = 2;
const MAX_NAME_LENGTH = 120;

/** `AAAA-MM-DD` is the first ten characters of an ISO date. */
const ISO_DAY_LENGTH = 10;

/** Nobody registers past this age: an older birth date is a typo. */
const MAX_AGE_YEARS = 110;
const AVERAGE_DAYS_PER_YEAR = 365.25;
const MAX_AGE_MS = MAX_AGE_YEARS * AVERAGE_DAYS_PER_YEAR * MILLISECONDS_PER_DAY;

const validName = (value: string) =>
    value.trim().length >= MIN_NAME_LENGTH && value.trim().length <= MAX_NAME_LENGTH;

const validBirthDate = (value: string, now: number) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
        return false;
    }

    const time = Date.parse(`${value}T00:00:00Z`);

    if (!Number.isFinite(time) || new Date(time).toISOString().slice(0, ISO_DAY_LENGTH) !== value) {
        return false;
    }

    return time < now && time > now - MAX_AGE_MS;
};

const collapseSpaces = (value: string) => value.trim().replaceAll(/\s+/g, ' ');

/** The participant's data, normalized. */
export interface ParticipantValues {
    fullName: string;
    documentType: DocumentType;
    documentNumber: string;
    phone: string;
    birthDate: string;
    emergencyContactName: string;
    emergencyContactPhone: string;
}

/** Valores normalizados y errores por campo de los datos del participante. */
export const checkParticipant = (
    input: ParticipantInput,
    now: number,
): FormCheck<ParticipantInput, ParticipantValues> => {
    const documentType = isDocumentType(input.documentType) ? input.documentType : null;

    const documentNumber = documentType
        ? normalizeDocument(documentType, input.documentNumber)
        : null;

    const phone = normalizePhone(input.phone);
    const emergencyContactPhone = normalizePhone(input.emergencyContactPhone);

    const failed: Record<ParticipantField, boolean> = {
        fullName: !validName(input.fullName),
        documentType: !documentType,
        documentNumber: documentType !== null && !documentNumber,
        phone: !phone,
        birthDate: !validBirthDate(input.birthDate.trim(), now),
        emergencyContactName: !validName(input.emergencyContactName),
        emergencyContactPhone: !emergencyContactPhone,
    };

    const errors: FieldErrors<ParticipantInput> = Object.fromEntries(
        Object.entries(failed)
            .filter(([, fails]) => fails)
            .map(([field]) => [field, participantErrorMessages[field as ParticipantField]]),
    );

    return {
        errors,
        values: {
            fullName: collapseSpaces(input.fullName),
            documentType: documentType ?? 'dni',
            documentNumber: documentNumber ?? '',
            phone: phone ?? '',
            birthDate: input.birthDate.trim(),
            emergencyContactName: collapseSpaces(input.emergencyContactName),
            emergencyContactPhone: emergencyContactPhone ?? '',
        },
    };
};
