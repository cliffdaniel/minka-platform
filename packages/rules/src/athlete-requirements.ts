/**
 * What a profile still lacks to register that person and how complete it is, and how a person's
 * name shows in public lists. Part of the athlete rules (see `athletes`).
 */
import { clean } from './athlete-fields.js';
import { PERCENT } from './units.js';

/** The country of residence a profile has unless it says another one. */
const DEFAULT_COUNTRY = 'PE';

/** A minor shows in public with the initials of the first two names only. */
const PUBLIC_INITIALS = 2;

export interface ProfileSnapshot {
    firstName?: string | null;
    lastName?: string | null;
    documentType?: string | null;
    documentNumber?: string | null;
    birthDate?: string | null;
    sex?: string | null;
    phone?: string | null;
    country?: string | null;
    region?: string | null;
    disciplines?: readonly unknown[] | null;
    shirtSize?: string | null;
    emergencyName?: string | null;
    emergencyPhone?: string | null;
}

export type RegistrationRequirement =
    'names' | 'document' | 'birthDate' | 'sex' | 'phone' | 'emergency';

export const registrationRequirementLabels: Record<RegistrationRequirement, string> = {
    names: 'nombres y apellidos',
    document: 'documento de identidad',
    birthDate: 'fecha de nacimiento',
    sex: 'sexo (para las categorías)',
    phone: 'celular',
    emergency: 'contacto de emergencia',
};

/** Whether each requirement is missing. The phone is not asked of a minor. */
const isMissing: Record<
    RegistrationRequirement,
    (profile: ProfileSnapshot, minor: boolean) => boolean
> = {
    names: (profile) => !profile.firstName || !profile.lastName,
    document: (profile) => !profile.documentType || !profile.documentNumber,
    birthDate: (profile) => !profile.birthDate,
    sex: (profile) => !profile.sex,
    phone: (profile, minor) => !minor && !profile.phone,
    emergency: (profile) => !profile.emergencyName || !profile.emergencyPhone,
};

/** What the profile lacks to register that person. The phone is not asked of a minor. */
export const missingForRegistration = (
    profile: ProfileSnapshot,
    options: { minor: boolean },
): RegistrationRequirement[] =>
    (Object.keys(isMissing) as RegistrationRequirement[]).filter((requirement) =>
        isMissing[requirement](profile, options.minor),
    );

/** Percentage of the profile that is complete (without health, which is optional). */
export const profileCompletion = (
    profile: ProfileSnapshot,
    options: { minor: boolean },
): number => {
    const checks = [
        Boolean(profile.firstName && profile.lastName),
        Boolean(profile.documentType && profile.documentNumber),
        Boolean(profile.birthDate),
        Boolean(profile.sex),
        ...(options.minor ? [] : [Boolean(profile.phone)]),
        Boolean(profile.region) || Boolean(profile.country && profile.country !== DEFAULT_COUNTRY),
        Boolean(profile.disciplines?.length),
        Boolean(profile.shirtSize),
        Boolean(profile.emergencyName && profile.emergencyPhone),
    ];

    return Math.round((checks.filter(Boolean).length / checks.length) * PERCENT);
};

/** Joins the list of what is missing in one phrase: «documento, sexo y contacto de emergencia». */
export const listRequirements = (missing: readonly RegistrationRequirement[]): string => {
    const labels = missing.map((item) => registrationRequirementLabels[item]);

    if (labels.length <= 1) {
        return labels.join('');
    }

    return `${labels.slice(0, -1).join(', ')} y ${labels.at(-1)}`;
};

/** Name for public lists: a minor shows only with initials («M. Q.»). */
export const publicParticipantName = (fullName: string, minor: boolean): string => {
    const name = clean(fullName);

    if (!minor) {
        return name;
    }

    return name
        .split(' ')
        .filter(Boolean)
        .slice(0, PUBLIC_INITIALS)
        .map((part) => `${part[0].toUpperCase()}.`)
        .join(' ');
};
