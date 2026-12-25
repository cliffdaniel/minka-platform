/**
 * The virtual «Libro de Reclamaciones» (complaints book): the shape of a sheet, its texts and its
 * checks. The API, web and mobile apply them. Its reply deadline is in `complaint-replies.ts`.
 */
import { BRAND_NAME } from './beta.js';
import { isEmailAddress } from './email-address.js';
import type { FieldErrors, FormCheck } from './form-check.js';
import { isDocumentType, normalizeDocument, normalizePhone } from './participants.js';
import type { DocumentType } from './participants.js';
import { LIMA_UTC_OFFSET_MS } from './units.js';

/**
 * Claim («Reclamo»): dissatisfaction with the service. Grievance («Queja»): displeasure with the
 * customer care, unrelated to the service.
 */
export type ComplaintKind = 'claim' | 'grievance';

export const complaintKindLabels: Record<ComplaintKind, string> = {
    claim: 'Reclamo',
    grievance: 'Queja',
};

export const complaintKindHints: Record<ComplaintKind, string> = {
    claim: `No estás conforme con el servicio de ${BRAND_NAME}.`,
    grievance: 'No estás conforme con la atención, aunque no tenga que ver con el servicio.',
};

export const isComplaintKind = (value: unknown): value is ComplaintKind =>
    value === 'claim' || value === 'grievance';

/** How the complainant wants the reply: the regulation leaves the choice to them. */
export type ComplaintReplyChannel = 'email' | 'letter';

export const complaintReplyChannelLabels: Record<ComplaintReplyChannel, string> = {
    email: 'Por correo electrónico',
    letter: 'Por carta',
};

export const isComplaintReplyChannel = (value: unknown): value is ComplaintReplyChannel =>
    value === 'email' || value === 'letter';

export const COMPLAINT_DETAIL_MAX_LENGTH = 2000;
export const COMPLAINT_REQUEST_MAX_LENGTH = 1000;
export const COMPLAINT_SERVICE_MAX_LENGTH = 200;
export const COMPLAINT_ADDRESS_MAX_LENGTH = 200;

/** The fields of the complaints book form, as they are typed. */
export interface ComplaintInput {
    kind: string;
    fullName: string;
    documentType: string;
    documentNumber: string;
    address: string;
    phone: string;
    email: string;
    /** `'1'` if the person filing the complaint is a minor. */
    minor: string;
    /** The guardian's data, required for a minor. */
    guardianName: string;
    guardianAddress: string;
    guardianPhone: string;
    guardianEmail: string;
    /** `email` or `letter`; empty means `email`. */
    replyChannel: string;
    /** Which service or event the complaint is about. */
    service: string;
    /** Amount claimed in soles, optional. */
    amount: string;
    detail: string;
    request: string;
}

export type ComplaintField = keyof ComplaintInput;

export const complaintFieldLabels: Record<ComplaintField, string> = {
    kind: 'Tipo',
    fullName: 'Nombre y apellidos',
    documentType: 'Tipo de documento',
    documentNumber: 'Número de documento',
    address: 'Domicilio',
    phone: 'Celular',
    email: 'Correo electrónico',
    minor: 'Soy menor de edad',
    guardianName: 'Nombre del padre, madre o apoderado',
    guardianAddress: 'Domicilio del padre, madre o apoderado',
    guardianPhone: 'Celular del padre, madre o apoderado',
    guardianEmail: 'Correo del padre, madre o apoderado',
    replyChannel: 'Respuesta',
    service: 'Servicio o evento',
    amount: 'Monto reclamado (S/)',
    detail: 'Detalle',
    request: 'Pedido',
};

export const complaintErrorMessages: Record<ComplaintField, string> = {
    kind: 'Elige si es un reclamo o una queja.',
    fullName: 'Escribe tu nombre y apellidos (de 2 a 120 caracteres).',
    documentType: 'Elige el tipo de documento.',
    documentNumber:
        'Revisa el número: el DNI tiene 8 dígitos; el carné de extranjería, de 8 a 12 caracteres; el pasaporte, de 6 a 12.',
    address: `Escribe tu domicilio (de 5 a ${COMPLAINT_ADDRESS_MAX_LENGTH} caracteres).`,
    phone: 'Ingresa un celular peruano de 9 dígitos o uno internacional con +.',
    email: 'Ingresa un correo válido: ahí te enviamos la constancia.',
    minor: '',
    guardianName: 'Si eres menor de edad, escribe el nombre de tu padre, madre o apoderado.',
    guardianAddress: `Escribe el domicilio de tu padre, madre o apoderado (de 5 a ${COMPLAINT_ADDRESS_MAX_LENGTH} caracteres).`,
    guardianPhone:
        'Ingresa el celular de tu padre, madre o apoderado: uno peruano de 9 dígitos o uno internacional con +.',
    guardianEmail: 'Ingresa un correo válido de tu padre, madre o apoderado.',
    replyChannel: 'Elige si te respondemos por correo o por carta.',
    service: `Cuéntanos qué servicio o evento motiva tu reclamo (de 2 a ${COMPLAINT_SERVICE_MAX_LENGTH} caracteres).`,
    amount: 'El monto debe ser un número mayor o igual a 0, con hasta dos decimales.',
    detail: `Describe lo que pasó (de 10 a ${COMPLAINT_DETAIL_MAX_LENGTH} caracteres).`,
    request: `Escribe qué pides que hagamos (de 5 a ${COMPLAINT_REQUEST_MAX_LENGTH} caracteres).`,
};

/** A complaint with its normalized data. */
export interface ComplaintValues {
    kind: ComplaintKind;
    fullName: string;
    documentType: DocumentType;
    documentNumber: string;
    address: string;
    phone: string;
    email: string;
    minor: boolean;
    /** The guardian's data; `null` unless a minor files it. */
    guardianName: string | null;
    guardianAddress: string | null;
    guardianPhone: string | null;
    guardianEmail: string | null;
    replyChannel: ComplaintReplyChannel;
    service: string;
    amount: number | null;
    detail: string;
    request: string;
}

/** The email in lowercase, or `null` if it does not have the form `name@domain.tld`. */
const complaintEmail = (value: string): string | null => {
    const email = value.trim().toLowerCase();

    return isEmailAddress(email) ? email : null;
};

const clean = (value: string): string => value.trim().replaceAll(/\s+/g, ' ');

/** The shortest and longest length of each free text of a complaint. */
const complaintTextLimits = {
    fullName: { min: 2, max: 120 },
    guardianName: { min: 2, max: 120 },
    address: { min: 5, max: COMPLAINT_ADDRESS_MAX_LENGTH },
    guardianAddress: { min: 5, max: COMPLAINT_ADDRESS_MAX_LENGTH },
    service: { min: 2, max: COMPLAINT_SERVICE_MAX_LENGTH },
    detail: { min: 10, max: COMPLAINT_DETAIL_MAX_LENGTH },
    request: { min: 5, max: COMPLAINT_REQUEST_MAX_LENGTH },
} as const satisfies Partial<Record<ComplaintField, { min: number; max: number }>>;

const fitsLimits = (field: keyof typeof complaintTextLimits, value: string): boolean => {
    const { min, max } = complaintTextLimits[field];

    return value.length >= min && value.length <= max;
};

/** What the «menor de edad» checkbox sends when it is checked. */
const CHECKED_VALUES: ReadonlySet<string> = new Set(['1', 'true', 'on']);

/** Visible digits of a complaint's number: `000012`. */
const COMPLAINT_CODE_DIGITS = 6;

const parseAmount = (value: string): number | null | undefined => {
    const text = value.trim().replace(',', '.');

    if (!text) {
        return null;
    }

    if (!/^\d{1,7}(\.\d{1,2})?$/.test(text)) {
        return undefined;
    }

    return Number(text);
};

/** A complaint read from its form: each field normalized, `null` (or `undefined`) if not valid. */
interface ComplaintFields {
    kind: ComplaintKind | null;
    fullName: string;
    documentType: DocumentType | null;
    documentNumber: string | null;
    address: string;
    phone: string | null;
    email: string | null;
    minor: boolean;
    guardianName: string;
    guardianAddress: string;
    guardianPhone: string | null;
    guardianEmail: string | null;
    replyChannel: ComplaintReplyChannel | null;
    service: string;
    /** `null` when empty (it is optional), `undefined` when not valid. */
    amount: number | null | undefined;
    detail: string;
    request: string;
}

/** The channel chosen; `email` when none came (a form from before the choice existed). */
const readReplyChannel = (value: string): ComplaintReplyChannel | null => {
    if (value === '') {
        return 'email';
    }

    return isComplaintReplyChannel(value) ? value : null;
};

const readComplaint = (input: ComplaintInput): ComplaintFields => {
    const documentType = isDocumentType(input.documentType) ? input.documentType : null;

    return {
        kind: isComplaintKind(input.kind) ? input.kind : null,
        fullName: clean(input.fullName),
        documentType,
        documentNumber: documentType ? normalizeDocument(documentType, input.documentNumber) : null,
        address: clean(input.address),
        phone: normalizePhone(input.phone),
        email: complaintEmail(input.email),
        minor: CHECKED_VALUES.has(input.minor),
        guardianName: clean(input.guardianName),
        guardianAddress: clean(input.guardianAddress),
        guardianPhone: normalizePhone(input.guardianPhone),
        guardianEmail: complaintEmail(input.guardianEmail),
        replyChannel: readReplyChannel(input.replyChannel),
        service: clean(input.service),
        amount: parseAmount(input.amount),
        detail: input.detail.trim(),
        request: input.request.trim(),
    };
};

/** Which of the guardian's data are wrong; none for an adult. */
const wrongGuardian = (fields: ComplaintFields): Partial<Record<ComplaintField, boolean>> =>
    fields.minor
        ? {
              guardianName: !fitsLimits('guardianName', fields.guardianName),
              guardianAddress: !fitsLimits('guardianAddress', fields.guardianAddress),
              guardianPhone: !fields.guardianPhone,
              guardianEmail: !fields.guardianEmail,
          }
        : {};

/** The fields of a complaint that are wrong, in the order of the form. */
const complaintErrors = (fields: ComplaintFields): FieldErrors<ComplaintInput> => {
    const wrong: Partial<Record<ComplaintField, boolean>> = {
        kind: !fields.kind,
        fullName: !fitsLimits('fullName', fields.fullName),
        documentType: !fields.documentType,
        documentNumber: Boolean(fields.documentType) && !fields.documentNumber,
        address: !fitsLimits('address', fields.address),
        phone: !fields.phone,
        email: !fields.email,
        ...wrongGuardian(fields),
        replyChannel: !fields.replyChannel,
        service: !fitsLimits('service', fields.service),
        amount: fields.amount === undefined,
        detail: !fitsLimits('detail', fields.detail),
        request: !fitsLimits('request', fields.request),
    };

    const errors: FieldErrors<ComplaintInput> = {};

    for (const field of Object.keys(wrong) as ComplaintField[]) {
        if (wrong[field]) {
            errors[field] = complaintErrorMessages[field];
        }
    }

    return errors;
};

/** The guardian's data to save: `null` for an adult, whatever the form sent. */
const guardianValues = ({
    minor,
    guardianName,
    guardianAddress,
    guardianPhone,
    guardianEmail,
}: ComplaintFields): Pick<
    ComplaintValues,
    'guardianName' | 'guardianAddress' | 'guardianPhone' | 'guardianEmail'
> =>
    minor
        ? { guardianName, guardianAddress, guardianPhone, guardianEmail }
        : { guardianName: null, guardianAddress: null, guardianPhone: null, guardianEmail: null };

/** The values to save; a field with an error gets a placeholder, never saved with the error. */
const complaintValues = (fields: ComplaintFields): ComplaintValues => ({
    kind: fields.kind ?? 'claim',
    fullName: fields.fullName,
    documentType: fields.documentType ?? 'dni',
    documentNumber: fields.documentNumber ?? '',
    address: fields.address,
    phone: fields.phone ?? '',
    email: fields.email ?? '',
    minor: fields.minor,
    ...guardianValues(fields),
    replyChannel: fields.replyChannel ?? 'email',
    service: fields.service,
    amount: fields.amount ?? null,
    detail: fields.detail,
    request: fields.request,
});

/** The normalized values and the errors per field of a complaint. */
export const checkComplaint = (
    input: ComplaintInput,
): FormCheck<ComplaintInput, ComplaintValues> => {
    const fields = readComplaint(input);

    return { errors: complaintErrors(fields), values: complaintValues(fields) };
};

/**
 * Visible code of a complaint: `LR-2026-000012` (the year it was filed, in Peru time, and a
 * sequence number).
 */
export const complaintCode = (number: number, createdAt: Date | string): string => {
    const time = (createdAt instanceof Date ? createdAt : new Date(createdAt)).getTime();
    const year = new Date(time + LIMA_UTC_OFFSET_MS).getUTCFullYear();

    return `LR-${year}-${String(number).padStart(COMPLAINT_CODE_DIGITS, '0')}`;
};
