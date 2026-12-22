/**
 * Profiles without an account that move to an account (athlete demo, phase 3b, and the handover on
 * turning 18): the adult someone else registered claims their registration, and the minor who
 * turned 18 receives their profile and history. In both cases a single-use link arrives at their
 * e-mail.
 */
import { athleteProfileMessages } from './athlete-profile';
import type { AthleteProfileInput, AthleteProfileValues } from './athlete-profile';
import { checkAthleteProfile } from './athlete-profile-check';
import { EMAIL_MAX_LENGTH } from './email-address';
import type { FieldErrors } from './form-check';

/** How long the link to claim a profile lasts: 30 days. */
export const PROFILE_CLAIM_TTL_DAYS = 30;

/** Page where the profile is claimed (`?token=`). */
export const PROFILE_CLAIM_PATH = '/reclamar';

/** `registration`: another adult registered by someone; `coming_of_age`: a minor who turned 18. */
export type ProfileClaimKind = 'registration' | 'coming_of_age';

export const isProfileClaimKind = (value: unknown): value is ProfileClaimKind =>
    value === 'registration' || value === 'coming_of_age';

/** What is typed in «Otra persona» when registering an adult who has no account. */
export interface CompanionInput extends Pick<
    AthleteProfileInput,
    'firstName' | 'lastName' | 'documentType' | 'documentNumber' | 'birthDate' | 'phone'
> {
    email: string;
}

export type CompanionField = keyof CompanionInput;

export const companionMessages = {
    minor: 'Tiene menos de 18 años: agrégala como persona a tu cargo y la inscribes desde ahí.',
    document: 'Escribe su documento: así nadie más reclama su inscripción.',
    phone: 'Escribe su celular: peruano de 9 dígitos o internacional con +.',
    email: 'Escribe su correo: ahí le llega el enlace para reclamar su inscripción.',
    ownEmail: 'Ese es tu correo: escribe el de la persona que inscribes.',
} as const;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** The e-mail in lowercase and without spaces, or `null` if it does not look like an e-mail. */
export const normalizeEmail = (value: unknown): string | null => {
    const email = (typeof value === 'string' ? value : '').trim().toLowerCase();

    return email.length <= EMAIL_MAX_LENGTH && EMAIL.test(email) ? email : null;
};

/** The profile fields of a companion, checked as an adult's profile. */
const COMPANION_PROFILE_FIELDS = [
    'firstName',
    'lastName',
    'documentType',
    'documentNumber',
    'birthDate',
    'phone',
] as const;

type CompanionProfileField = (typeof COMPANION_PROFILE_FIELDS)[number];

/** A companion checked: its errors, whether it is a minor and its normalized values. */
export interface CompanionCheck {
    errors: FieldErrors<CompanionInput>;
    /** Under 18: better added as a person in care. */
    minor: boolean;
    values: AthleteProfileValues & { email: string | null };
}

/** Every profile field is sent, empty when missing, so all of them are checked. */
const companionProfile = (
    input: Partial<CompanionInput>,
): Pick<AthleteProfileInput, CompanionProfileField> => ({
    firstName: input.firstName ?? '',
    lastName: input.lastName ?? '',
    documentType: input.documentType ?? '',
    documentNumber: input.documentNumber ?? '',
    birthDate: input.birthDate ?? '',
    phone: input.phone ?? '',
});

/** The document and the phone are optional in a profile, but a companion needs both. */
const requireCompanionContact = (
    errors: FieldErrors<CompanionInput>,
    values: AthleteProfileValues,
): void => {
    if (!errors.documentType && !errors.documentNumber && !values.documentNumber) {
        errors.documentNumber = companionMessages.document;
    }

    if (!errors.phone && !values.phone) {
        errors.phone = companionMessages.phone;
    }
};

/** What is wrong with the companion's email (missing, or the account's own), or `null`. */
const companionEmailProblem = (
    email: string | null,
    accountEmail: string | undefined,
): string | null => {
    if (!email) {
        return companionMessages.email;
    }

    if (email === accountEmail?.trim().toLowerCase()) {
        return companionMessages.ownEmail;
    }

    return null;
};

/**
 * Checks the other adult: names, document, birth date (18 or older today), phone and e-mail, all
 * required. `minor` warns that the person is better added as a dependent.
 */
export const checkCompanion = (
    input: Partial<CompanionInput>,
    options: { now: number; accountEmail?: string },
): CompanionCheck => {
    const { errors: profileErrors, values } = checkAthleteProfile(companionProfile(input), {
        now: options.now,
        kind: 'adult',
    });

    const errors: FieldErrors<CompanionInput> = {};

    for (const field of COMPANION_PROFILE_FIELDS) {
        if (profileErrors[field]) {
            errors[field] = profileErrors[field];
        }
    }

    const minor = errors.birthDate === athleteProfileMessages.adultOnly;

    if (minor) {
        errors.birthDate = companionMessages.minor;
    }

    requireCompanionContact(errors, values);

    const email = normalizeEmail(input.email);
    const emailProblem = companionEmailProblem(email, options.accountEmail);

    if (emailProblem) {
        errors.email = emailProblem;
    }

    return { errors, minor, values: { ...values, email } };
};

export type ProfileClaimRefusal =
    'invalid' | 'expired' | 'used' | 'other_email' | 'own_profile' | 'conflict';

export const profileClaimMessages: Record<ProfileClaimRefusal, string> = {
    invalid:
        'Este enlace no es válido: quizás te llegó uno más reciente (usa el último correo) o está incompleto. Si no lo encuentras, pide uno nuevo a quien te lo envió.',
    expired: 'Este enlace venció. Pide a quien te lo envió que te mande uno nuevo.',
    used: 'Este enlace ya se usó.',
    other_email:
        'Este enlace es para otro correo. Entra con la cuenta de ese correo o créala con él.',
    own_profile: 'No puedes reclamar un perfil desde la cuenta que lo creó.',
    conflict:
        'Ya tienes una inscripción en la misma modalidad de uno de estos eventos. Escríbenos para unirlas.',
};

/**
 * Notice to the guardian of a minor who already turned 18 and still has no account of their own.
 */
export const comingOfAgeMessages = {
    stillMinor: 'Todavía tiene menos de 18 años: sigue a tu cargo.',
    email: 'Escribe su correo: ahí le llega el enlace para tener su propia cuenta.',
    ownEmail: 'Ese es tu correo: escribe el de la persona que cumplió 18.',
    explain:
        'Al aceptar, su perfil, sus inscripciones y su historial pasan a su cuenta. Dejarás de ver sus datos privados; en tus inscripciones verás solo su nombre, la modalidad y el estado del pago.',
} as const;
