/**
 * Textos legales y Libro de Reclamaciones: la versión vigente de los términos y la política de
 * privacidad (la aceptan el registro y la inscripción), los datos de la empresa (salen del entorno,
 * nunca del código) y la forma de un reclamo. Las aplican la API, web y mobile.
 */
import { BRAND_NAME } from './beta';
import { readEnv } from './env';
import { normalizeDocument, normalizePhone, isDocumentType } from './registrations';
import type { DocumentType } from './registrations';

/**
 * Versión de los términos y condiciones y de la política de privacidad, que se aceptan juntos.
 * Cambia (con la fecha del cambio) cada vez que cambia cualquiera de los dos textos: quien aceptó
 * una versión anterior debe aceptar la nueva.
 */
export const LEGAL_VERSION = '2026-12-20';

/** Páginas públicas de los textos legales. */
export const legalPaths = {
    terms: '/terminos',
    privacy: '/privacidad',
    complaints: '/libro-de-reclamaciones',
} as const;

/** Encabezado visible mientras ningún abogado haya revisado los textos. */
export const LEGAL_DRAFT_NOTICE = 'Borrador sujeto a revisión legal';

/** Lo que dice la casilla de consentimiento; «términos» y «política» enlazan a sus páginas. */
export const legalConsentLabel = `Acepto los términos y condiciones y la política de privacidad de ${BRAND_NAME}.`;

export const legalConsentMessages = {
    missing: 'Para continuar, acepta los términos y condiciones y la política de privacidad.',
    outdated:
        'Los términos o la política de privacidad cambiaron. Vuelve a cargar la página y acéptalos de nuevo.',
} as const;

/** ¿La versión enviada es la vigente? `missing` si no se envió (casilla sin marcar). */
export const legalConsentProblem = (version: unknown): keyof typeof legalConsentMessages | null => {
    if (version === undefined || version === null || version === '') return 'missing';
    return version === LEGAL_VERSION ? null : 'outdated';
};

/** Dónde se aceptó: registro con contraseña, con red social o con el celular, activación de organizador, renovación o inscripción. */
export type LegalAcceptanceContext =
    'sign_up' | 'social_sign_up' | 'phone_sign_up' | 'invitation' | 'renewal' | 'registration';

/** ¿La cuenta tiene que aceptar la versión vigente antes de usar el panel? El super administrador no. */
export const needsLegalAcceptance = (account: { role: string; legalVersion?: string | null }) =>
    account.role !== 'super_admin' && account.legalVersion !== LEGAL_VERSION;

// ── Datos de la empresa ────────────────────────────────────────────────────────────────────────

/** Texto que se muestra en lugar de un dato de la empresa que falta. */
export const PENDING_LEGAL_DATA = 'POR COMPLETAR';

/** Datos de la empresa que muestran los textos legales y la constancia de un reclamo. */
export interface CompanyInfo {
    legalName: string | null;
    ruc: string | null;
    address: string | null;
    privacyEmail: string | null;
}

/** Variable de entorno de cada dato. Las leen la API y la web. */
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

/** Los datos de la empresa desde el entorno; los vacíos quedan en `null`. */
export const companyFromEnv = (env: Record<string, string | undefined>): CompanyInfo => {
    const read = (key: keyof CompanyInfo) => readEnv(env, companyEnvNames[key])?.trim() || null;
    return {
        legalName: read('legalName'),
        ruc: read('ruc'),
        address: read('address'),
        privacyEmail: read('privacyEmail'),
    };
};

/** Variables de entorno de los datos que faltan, para avisar al compilar o arrancar en producción. */
export const missingCompanyEnv = (company: CompanyInfo) =>
    companyKeys.filter((key) => !company[key]).map((key) => companyEnvNames[key]);

/** Un dato para mostrar: el valor o «POR COMPLETAR». */
export const companyText = (value: string | null | undefined) => value || PENDING_LEGAL_DATA;

// ── Libro de Reclamaciones ─────────────────────────────────────────────────────────────────────

/** Reclamo: disconformidad con el servicio. Queja: malestar con la atención, sin relación con el servicio. */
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

/** Datos del formulario del Libro de Reclamaciones, tal como se escriben. */
export interface ComplaintInput {
    kind: string;
    fullName: string;
    documentType: string;
    documentNumber: string;
    address: string;
    phone: string;
    email: string;
    /** `'1'` si quien reclama es menor de edad. */
    minor: string;
    guardianName: string;
    /** Qué servicio o evento motiva el reclamo. */
    service: string;
    /** Monto reclamado en soles, opcional. */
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

/** Un reclamo con sus datos normalizados. */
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

/** El correo en minúsculas, o `null` si no tiene la forma `nombre@dominio.algo`. */
const complaintEmail = (value: string) => {
    const email = value.trim().toLowerCase();
    return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : null;
};

const clean = (value: string) => value.trim().replace(/\s+/g, ' ');
const within = (value: string, min: number, max: number) =>
    value.length >= min && value.length <= max;

const parseAmount = (value: string): number | null | undefined => {
    const text = value.trim().replace(',', '.');
    if (!text) return null;
    if (!/^\d{1,7}(\.\d{1,2})?$/.test(text)) return undefined;
    return Number(text);
};

/** Valores normalizados y errores por campo de un reclamo. */
export const checkComplaint = (input: ComplaintInput) => {
    const errors: Partial<Record<ComplaintField, string>> = {};
    const kind = isComplaintKind(input.kind) ? input.kind : null;
    if (!kind) errors.kind = complaintErrorMessages.kind;
    const fullName = clean(input.fullName);
    if (!within(fullName, 2, 120)) errors.fullName = complaintErrorMessages.fullName;
    const documentType = isDocumentType(input.documentType) ? input.documentType : null;
    if (!documentType) errors.documentType = complaintErrorMessages.documentType;
    const documentNumber = documentType
        ? normalizeDocument(documentType, input.documentNumber)
        : null;
    if (documentType && !documentNumber)
        errors.documentNumber = complaintErrorMessages.documentNumber;
    const address = clean(input.address);
    if (!within(address, 5, COMPLAINT_ADDRESS_MAX_LENGTH))
        errors.address = complaintErrorMessages.address;
    const phone = normalizePhone(input.phone);
    if (!phone) errors.phone = complaintErrorMessages.phone;
    const email = complaintEmail(input.email);
    if (!email) errors.email = complaintErrorMessages.email;
    const minor = input.minor === '1' || input.minor === 'true' || input.minor === 'on';
    const guardianName = clean(input.guardianName);
    if (minor && !within(guardianName, 2, 120))
        errors.guardianName = complaintErrorMessages.guardianName;
    const service = clean(input.service);
    if (!within(service, 2, COMPLAINT_SERVICE_MAX_LENGTH))
        errors.service = complaintErrorMessages.service;
    const amount = parseAmount(input.amount);
    if (amount === undefined) errors.amount = complaintErrorMessages.amount;
    const detail = input.detail.trim();
    if (!within(detail, 10, COMPLAINT_DETAIL_MAX_LENGTH))
        errors.detail = complaintErrorMessages.detail;
    const request = input.request.trim();
    if (!within(request, 5, COMPLAINT_REQUEST_MAX_LENGTH))
        errors.request = complaintErrorMessages.request;
    const values: ComplaintValues = {
        kind: kind ?? 'claim',
        fullName,
        documentType: documentType ?? 'dni',
        documentNumber: documentNumber ?? '',
        address,
        phone: phone ?? '',
        email: email ?? '',
        minor,
        guardianName: minor ? guardianName : null,
        service,
        amount: amount ?? null,
        detail,
        request,
    };
    return { errors, values };
};

/** Código visible de un reclamo: `LR-2026-000012` (año de registro en hora de Perú y correlativo). */
export const complaintCode = (number: number, createdAt: Date | string) => {
    const time = (createdAt instanceof Date ? createdAt : new Date(createdAt)).getTime();
    const year = new Date(time - 5 * 3_600_000).getUTCFullYear();
    return `LR-${year}-${String(number).padStart(6, '0')}`;
};
