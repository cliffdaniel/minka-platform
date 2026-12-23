import { limaDate } from './athlete-fields.js';
import { BRAND_NAME } from './beta.js';

/**
 * Athlete profile (ROL-01) and dependents (ROL-02, DEC-06): who they are, what they practice, their
 * kit, their emergency contact and, apart and with its own consent, their health. The API uses it
 * to validate and the web for the forms, with the same messages.
 *
 * This module holds the vocabulary and the ages; the rest of the athlete rules live next to it:
 * `athlete-regions`, `athlete-sport`, `athlete-profile`, `athlete-profile-check`, `athlete-health`,
 * `athlete-requirements` and `athlete-eligibility`.
 */

/**
 * From this age a person has their own account; before that, an adult guardian manages them
 * (DEC-06).
 */
export const ADULT_AGE = 18;

export type Sex = 'female' | 'male' | 'undisclosed';

export const sexLabels: Record<Sex, string> = {
    female: 'Femenino',
    male: 'Masculino',
    undisclosed: 'Prefiero no decir',
};

export const isSex = (value: unknown): value is Sex =>
    typeof value === 'string' && Object.hasOwn(sexLabels, value);

/** Disciplines from the product vision. The list is open: «Otra» carries its own name. */
export type AthleteDiscipline =
    | 'running'
    | 'trail'
    | 'cycling'
    | 'swimming'
    | 'multisport'
    | 'fitness'
    | 'recreation'
    | 'other';

export const athleteDisciplineLabels: Record<AthleteDiscipline, string> = {
    running: 'Running y atletismo',
    trail: 'Trail',
    cycling: 'Ciclismo',
    swimming: 'Natación',
    multisport: 'Multideporte',
    fitness: 'Fitness competitivo',
    recreation: 'Recreación y caminatas',
    other: 'Otra disciplina',
};

export const isAthleteDiscipline = (value: unknown): value is AthleteDiscipline =>
    typeof value === 'string' && Object.hasOwn(athleteDisciplineLabels, value);

export type SportLevel = 'beginner' | 'intermediate' | 'advanced' | 'elite';

export const sportLevelLabels: Record<SportLevel, string> = {
    beginner: 'Empezando',
    intermediate: 'Intermedio',
    advanced: 'Avanzado',
    elite: 'Élite',
};

export const isSportLevel = (value: unknown): value is SportLevel =>
    typeof value === 'string' && Object.hasOwn(sportLevelLabels, value);

/** Shirt sizes: children's (4 to 14) and adults' (XS to XXL). */
export const SHIRT_SIZES = [
    '4',
    '6',
    '8',
    '10',
    '12',
    '14',
    'XS',
    'S',
    'M',
    'L',
    'XL',
    'XXL',
] as const;
export type ShirtSize = (typeof SHIRT_SIZES)[number];

export const shirtSizeLabel = (size: string): string =>
    /^\d+$/.test(size) ? `Niño ${size}` : size;

export const isShirtSize = (value: unknown): value is ShirtSize =>
    typeof value === 'string' && (SHIRT_SIZES as readonly string[]).includes(value);

/** Age reached on a date (in Lima); `null` if the birth date is not valid. */
export const ageOn = (
    birthDate: string | null | undefined,
    at: Date | number | string,
): number | null => {
    if (!birthDate || !/^\d{4}-\d{2}-\d{2}$/.test(birthDate)) {
        return null;
    }

    const time = typeof at === 'number' ? at : new Date(at).getTime();

    if (!Number.isFinite(time)) {
        return null;
    }

    // The day's date in Lima (UTC−5 all year round).
    const lima = limaDate(time);
    const [by, bm, bd] = birthDate.split('-').map(Number);
    const [y, m, d] = lima.split('-').map(Number);
    let age = y - by;

    if (m < bm || (m === bm && d < bd)) {
        age -= 1;
    }

    return age;
};

/** Whether the person is under 18 on that date. An invalid date does not count as a minor. */
export const isMinorOn = (
    birthDate: string | null | undefined,
    at: Date | number | string,
): boolean => {
    const age = ageOn(birthDate, at);

    return age !== null && age < ADULT_AGE;
};

// ---------------------------------------------------------------------------------------------
// Guardians and consents (versioned text: if it changes, the version goes up).
// ---------------------------------------------------------------------------------------------

export type GuardianRelationship = 'mother' | 'father' | 'legal_guardian' | 'authorized';

export const guardianRelationshipLabels: Record<GuardianRelationship, string> = {
    mother: 'Madre',
    father: 'Padre',
    legal_guardian: 'Tutor legal',
    authorized: 'Otro apoderado autorizado',
};

export const isGuardianRelationship = (value: unknown): value is GuardianRelationship =>
    typeof value === 'string' && Object.hasOwn(guardianRelationshipLabels, value);

export const GUARDIAN_CONSENT_VERSION = '2026-12-20';

export const guardianDeclarationText = `Declaro que soy su madre, padre o tutor legal, o que tengo la autorización de ellos para registrarlo, y acepto que ${BRAND_NAME} trate los datos de esta persona menor de edad según la política de privacidad.`;

export const HEALTH_CONSENT_VERSION = '2026-12-20';

export const healthConsentText = `Autorizo a ${BRAND_NAME} a guardar estos datos de salud, que son sensibles, solo para que el organizador de un evento en el que esté inscrito los consulte en caso de emergencia. Puedo retirar esta autorización cuando quiera y los datos se borran.`;

export const PARTICIPATION_AUTHORIZATION_VERSION = '2026-12-15';

/**
 * The guardian's authorization for a minor to take part (default text when the organizer has none
 * of its own).
 */
export const participationAuthorizationText = (
    participantName: string,
    eventTitle: string,
): string =>
    `Como su apoderado, autorizo a ${participantName} a participar en ${eventTitle}, declaro que está en condiciones de hacerlo y acepto las condiciones del evento.`;

export const guardianMessages = {
    declaration: 'Marca la declaración del apoderado para agregar a esta persona.',
    relationship: 'Elige tu relación con esta persona.',
    notMinor:
        'Solo puedes agregar como persona a tu cargo a alguien menor de 18 años. Si ya es mayor de edad, puede crear su propia cuenta.',
    documentTaken:
        'Esa persona ya está registrada por otro apoderado. Pídele que te invite como apoderado.',
    onlyPrimaryRemoves: 'Solo el apoderado principal puede quitar a otro apoderado.',
    turnedAdult: 'Ya cumplió 18 años: puede tener su propia cuenta.',
} as const;
