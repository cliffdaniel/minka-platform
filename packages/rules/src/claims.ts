/**
 * Perfiles sin cuenta que pasan a una cuenta (demo del deportista, fase 3b y traspaso al cumplir
 * 18): la persona adulta que otro inscribió reclama su inscripción, y el menor que cumplió 18
 * recibe su perfil e historial. En los dos casos llega un enlace de un solo uso a su correo.
 */
import { athleteProfileMessages, checkAthleteProfile } from './athletes';
import type { AthleteProfileInput } from './athletes';

/** Cuánto vale el enlace para reclamar un perfil: 30 días. */
export const PROFILE_CLAIM_TTL_DAYS = 30;

/** Página donde se reclama el perfil (`?token=`). */
export const PROFILE_CLAIM_PATH = '/reclamar';

/** `registration`: otra persona adulta inscrita por alguien; `coming_of_age`: un menor que cumplió 18. */
export type ProfileClaimKind = 'registration' | 'coming_of_age';

export const isProfileClaimKind = (value: unknown): value is ProfileClaimKind =>
    value === 'registration' || value === 'coming_of_age';

/** Lo que se escribe en «Otra persona» al inscribir a un adulto que no tiene cuenta. */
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

/** Correo en minúsculas y sin espacios, o `null` si no parece un correo. */
export const normalizeEmail = (value: unknown) => {
    const email = String(value ?? '')
        .trim()
        .toLowerCase();
    return email.length <= 254 && EMAIL.test(email) ? email : null;
};

/**
 * Valida a la otra persona adulta: nombres, documento, fecha de nacimiento (18 años o más hoy),
 * celular y correo, todos obligatorios. `minor` avisa que conviene agregarla como persona a cargo.
 */
export const checkCompanion = (
    input: Partial<CompanionInput>,
    options: { now: number; accountEmail?: string },
) => {
    const { errors: profileErrors, values } = checkAthleteProfile(
        {
            firstName: input.firstName ?? '',
            lastName: input.lastName ?? '',
            documentType: input.documentType ?? '',
            documentNumber: input.documentNumber ?? '',
            birthDate: input.birthDate ?? '',
            phone: input.phone ?? '',
        },
        { now: options.now, kind: 'adult' },
    );
    const errors: Partial<Record<CompanionField, string>> = {};
    (
        ['firstName', 'lastName', 'documentType', 'documentNumber', 'birthDate', 'phone'] as const
    ).forEach((field) => {
        if (profileErrors[field]) errors[field] = profileErrors[field];
    });
    const minor = errors.birthDate === athleteProfileMessages.adultOnly;
    if (minor) errors.birthDate = companionMessages.minor;
    if (!errors.documentType && !errors.documentNumber && !values.documentNumber)
        errors.documentNumber = companionMessages.document;
    if (!errors.phone && !values.phone) errors.phone = companionMessages.phone;
    const email = normalizeEmail(input.email);
    if (!email) errors.email = companionMessages.email;
    else if (options.accountEmail && email === options.accountEmail.trim().toLowerCase())
        errors.email = companionMessages.ownEmail;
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

/** Aviso al apoderado de un menor que ya cumplió 18 y aún no tiene su cuenta. */
export const comingOfAgeMessages = {
    stillMinor: 'Todavía tiene menos de 18 años: sigue a tu cargo.',
    email: 'Escribe su correo: ahí le llega el enlace para tener su propia cuenta.',
    ownEmail: 'Ese es tu correo: escribe el de la persona que cumplió 18.',
    explain:
        'Al aceptar, su perfil, sus inscripciones y su historial pasan a su cuenta. Dejarás de ver sus datos privados; en tus inscripciones verás solo su nombre, la modalidad y el estado del pago.',
} as const;
