/**
 * Legal texts and the «Libro de Reclamaciones»: the current version of the terms and the privacy
 * policy (accepted at sign-up and at registration), the company details (they come from the
 * environment, never from the code) and the shape of a complaint. The API, web and mobile apply
 * them.
 */
import { BRAND_NAME } from './beta.js';
import { isEmailAddress } from './email-address.js';
import { readEnv } from './env.js';
import type { FieldErrors, FormCheck } from './form-check.js';
import { isDocumentType, normalizeDocument, normalizePhone } from './participants.js';
import type { DocumentType } from './participants.js';
import { LIMA_UTC_OFFSET_MS } from './units.js';

/**
 * Version of the terms and conditions and of the privacy policy, which are accepted together.
 * It changes (to the date of the change) every time either text changes: whoever accepted an
 * earlier version must accept the new one.
 */
export const LEGAL_VERSION = '2026-12-20';

/**
 * What changed in each published version of the terms and the privacy policy, compared with the
 * version before it, in the words «/aceptar-terminos» shows under «Te contamos qué cambió:». Every
 * version is listed, oldest first; the first one has no points. A new `LEGAL_VERSION` adds its
 * entry here (a test checks it). Only the terms and the privacy policy count: the selfie notice and
 * the photo purchase terms have their own versions.
 */
export const legalChanges: Readonly<Record<string, readonly string[]>> = {
    '2026-12-06': [],
    '2026-12-16': [
        'Tu perfil de deportista y tus datos de salud, solo si quieres darlos.',
        'Inscribir a menores de edad a tu cargo o a otra persona adulta, y ceder tu cupo.',
        'Cómo se confirman los pagos con Yape.',
        'Los resultados públicos y tu pasaporte deportivo.',
        'Las fotos que venden los fotógrafos, con sus propios términos de compra.',
    ],
    '2026-12-20': [`El producto ahora se llama ${BRAND_NAME}.`],
};

/**
 * What changed since the version the account accepted, newest first. Empty when it never accepted
 * (`null`), when it accepted the current one, or when its version is not in `legalChanges`: then
 * nobody knows what it read, and the page asks without a list.
 */
export const legalChangesSince = (accepted: string | null | undefined): string[] => {
    if (!accepted || !Object.hasOwn(legalChanges, accepted)) {
        return [];
    }

    return Object.keys(legalChanges)
        .filter((version) => version > accepted && version <= LEGAL_VERSION)
        .sort((a, b) => b.localeCompare(a))
        .flatMap((version) => legalChanges[version] ?? []);
};

/** Public pages of the legal texts. */
export const legalPaths = {
    terms: '/terminos',
    privacy: '/privacidad',
    complaints: '/libro-de-reclamaciones',
} as const;

/** Heading shown while no lawyer has reviewed the texts. */
export const LEGAL_DRAFT_NOTICE = 'Borrador sujeto a revisión legal';

/** What the consent checkbox says; «términos» and «política» link to their pages. */
export const legalConsentLabel = `Acepto los términos y condiciones y la política de privacidad de ${BRAND_NAME}.`;

export const legalConsentMessages = {
    missing: 'Para continuar, acepta los términos y condiciones y la política de privacidad.',
    outdated:
        'Los términos o la política de privacidad cambiaron. Vuelve a cargar la página y acéptalos de nuevo.',
} as const;

/** Is the submitted version the current one? `missing` if none was sent (unchecked box). */
export const legalConsentProblem = (version: unknown): keyof typeof legalConsentMessages | null => {
    if (version === undefined || version === null || version === '') {
        return 'missing';
    }

    return version === LEGAL_VERSION ? null : 'outdated';
};

/**
 * Where it was accepted: sign-up with a password, with a social network or with a mobile number,
 * organizer activation, renewal or registration.
 */
export type LegalAcceptanceContext =
    'sign_up' | 'social_sign_up' | 'phone_sign_up' | 'invitation' | 'renewal' | 'registration';

/**
 * Must the account accept the current version before using the panel? The super administrator
 * does not.
 */
export const needsLegalAcceptance = (account: {
    role: string;
    legalVersion?: string | null;
}): boolean => account.role !== 'super_admin' && account.legalVersion !== LEGAL_VERSION;

// ── Company details ────────────────────────────────────────────────────────────────────────────

/** Text shown in place of a missing company detail. */
export const PENDING_LEGAL_DATA = 'POR COMPLETAR';

/** Company details shown in the legal texts and in a complaint's receipt. */
export interface CompanyInfo {
    legalName: string | null;
    ruc: string | null;
    address: string | null;
    privacyEmail: string | null;
}

/** Environment variable of each detail. The API and the web read them. */
export const companyEnvNames: Record<keyof CompanyInfo, string> = {
    legalName: 'RUNKAY_COMPANY_LEGAL_NAME',
    ruc: 'RUNKAY_COMPANY_RUC',
    address: 'RUNKAY_COMPANY_ADDRESS',
    privacyEmail: 'RUNKAY_PRIVACY_EMAIL',
};

export const companyFieldLabels: Record<keyof CompanyInfo, string> = {
    legalName: 'Razón social',
    ruc: 'RUC',
    address: 'Domicilio',
    privacyEmail: 'Correo de privacidad',
};

const companyKeys = Object.keys(companyEnvNames) as (keyof CompanyInfo)[];

/** The company details from the environment; empty ones are left as `null`. */
export const companyFromEnv = (env: Record<string, string | undefined>): CompanyInfo => {
    const read = (key: keyof CompanyInfo): string | null => {
        const value = readEnv(env, companyEnvNames[key])?.trim();

        return value === undefined || value === '' ? null : value;
    };

    return {
        legalName: read('legalName'),
        ruc: read('ruc'),
        address: read('address'),
        privacyEmail: read('privacyEmail'),
    };
};

/** Environment variables of the missing details, to warn on a production build or start. */
export const missingCompanyEnv = (company: CompanyInfo): string[] =>
    companyKeys.filter((key) => !company[key]).map((key) => companyEnvNames[key]);

/** A detail to show: the value or «POR COMPLETAR». */
export const companyText = (value: string | null | undefined): string =>
    value === null || value === undefined || value === '' ? PENDING_LEGAL_DATA : value;

// ── «Libro de Reclamaciones» (complaints book) ─────────────────────────────────────────────────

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
    guardianName: string;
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
    guardianName: string | null;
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
    service: string;
    /** `null` when empty (it is optional), `undefined` when not valid. */
    amount: number | null | undefined;
    detail: string;
    request: string;
}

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
        service: clean(input.service),
        amount: parseAmount(input.amount),
        detail: input.detail.trim(),
        request: input.request.trim(),
    };
};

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
        guardianName: fields.minor && !fitsLimits('guardianName', fields.guardianName),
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
    guardianName: fields.minor ? fields.guardianName : null,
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
