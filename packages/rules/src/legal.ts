/**
 * Legal texts: the current version of the terms and the privacy policy (accepted at sign-up and at
 * registration) and the company details (they come from the environment, never from the code). The
 * API, web and mobile apply them. The «Libro de Reclamaciones» is in `complaints.ts`.
 */
import { BRAND_NAME } from './beta.js';
import { readEnv } from './env.js';

/**
 * Version of the terms and conditions and of the privacy policy, which are accepted together.
 * It changes (to the date of the change) every time either text changes: whoever accepted an
 * earlier version must accept the new one.
 */
export const LEGAL_VERSION = '2026-12-25';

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
    '2026-12-25': [
        `Quién opera ${BRAND_NAME}, y qué responde la plataforma y qué cada organizador.`,
        'Los clubes, las academias, los fotógrafos y los documentos que firmas.',
        'Qué proveedores guardan o procesan tus datos, y que están fuera del Perú.',
        'En cuántos días respondemos tus pedidos sobre tus datos.',
        'El Libro de Reclamaciones: eliges si te respondemos por correo o por carta.',
    ],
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
    legalName: 'Nombre o razón social',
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
