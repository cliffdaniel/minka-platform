/**
 * Who can take part in each modality: age and sex on the day of the event, read from the
 * modality's limits and its category names. Part of the athlete rules (see `athletes`).
 */
import { ADULT_AGE, ageOn, isSex } from './athletes.js';
import type { Sex } from './athletes.js';
import { categoryLooksMinor } from './face-search.js';

/** The oldest age an organizer can write as a modality limit. */
const MODALITY_MAX_AGE = 99;

const plain = (text: string) => text.toLowerCase().normalize('NFD').replaceAll(/[̀-ͯ]/g, '');

const FEMALE = /\b(damas?|mujer(es)?|femenin[oa]s?|women|female|chicas)\b/;
const MALE = /\b(varon(es)?|hombres?|masculin[oa]s?|caballeros?|men|male|chicos)\b/;

/** «30 a 39», also when the organizer writes the unit stuck to the number («30 a 39años»). */
const RANGE =
    /\b(\d{1,2})\s*(?:-|–|a|al)\s*(\d{1,2})(?:\b|(?=anos?\b))(?!\s*(?:k|km|m|mi|millas)\b)/;

/** «60+», «70 a más», «70 años a más». */
const PLUS = /\b(\d{1,2})\s*(?:anos?\s*)?(?:\+|a mas|y mas|o mas)(?=\s|$|\b)/;
const OVER = /\b(?:mayores de|desde|mas de)\s*(\d{1,2})\b(?!\s*(?:k|km|m|mi|millas)\b)/;
const UNDER = /\b(?:sub|u)[\s-]?(\d{1,2})\b/;
const UP_TO = /\b(?:hasta)\s*(\d{1,2})\b(?!\s*(?:k|km|m|mi|millas)\b)/;
const LESS_THAN = /\b(?:menores de|menos de)\s*(\d{1,2})\b(?!\s*(?:k|km|m|mi|millas)\b)/;
const KIDS = /\b(infantil(es)?|pre-?infantil(es)?|nin[oa]s?|kids?|ninos y ninas)\b/;

export interface CategoryRule {
    minAge?: number;
    maxAge?: number;
    sex?: 'female' | 'male';
}

/** The sex of a category: only when its name says one sex and not the other. */
const categorySex = (text: string): CategoryRule['sex'] => {
    if (FEMALE.test(text) && !MALE.test(text)) {
        return 'female';
    }

    if (MALE.test(text) && !FEMALE.test(text)) {
        return 'male';
    }

    return undefined;
};

/**
 * The ages of a category without a range: «60+», «Mayores de 40», «Sub-12», «Hasta 10», «Infantil».
 */
const openAges = (text: string): Pick<CategoryRule, 'minAge' | 'maxAge'> => {
    const ages: Pick<CategoryRule, 'minAge' | 'maxAge'> = {};
    const plus = PLUS.exec(text) ?? OVER.exec(text);

    if (plus) {
        ages.minAge = Number(plus[1]) + (/mayores de|mas de/.test(plus[0]) ? 1 : 0);
    }

    const under = UNDER.exec(text) ?? LESS_THAN.exec(text);

    if (under) {
        ages.maxAge = Number(under[1]) - 1;
    }

    const upTo = UP_TO.exec(text);

    if (upTo) {
        ages.maxAge = Number(upTo[1]);
    }

    if (ages.maxAge === undefined && ages.minAge === undefined && KIDS.test(text)) {
        ages.maxAge = ADULT_AGE - 1;
    }

    return ages;
};

/**
 * Age and sex read from a category's name: «Juvenil 16-19», «Máster 60+», «Sub-12», «Damas».
 */
export const categoryRule = (category: string): CategoryRule => {
    const text = plain(category);
    const rule: CategoryRule = {};
    const sex = categorySex(text);

    if (sex) {
        rule.sex = sex;
    }

    const range = RANGE.exec(text);

    if (range) {
        rule.minAge = Math.min(Number(range[1]), Number(range[2]));
        rule.maxAge = Math.max(Number(range[1]), Number(range[2]));

        return rule;
    }

    return Object.assign(rule, openAges(text));
};

export const categoryFits = (
    category: string,
    person: { age: number; sex: Sex | null },
): boolean => {
    const rule = categoryRule(category);

    if (rule.minAge !== undefined && person.age < rule.minAge) {
        return false;
    }

    if (rule.maxAge !== undefined && person.age > rule.maxAge) {
        return false;
    }

    // With «Prefiero no decir» no single-sex category is offered: the organizer places them later.
    if (rule.sex && person.sex !== rule.sex) {
        return false;
    }

    return true;
};

export interface EligibilityModality {
    name?: string;
    date?: string | null;
    categories?: readonly string[];
    includesMinors?: boolean;
    minAge?: number | null;
    maxAge?: number | null;
}

const isMinorAgeLimit = (age: number | null | undefined): boolean =>
    age !== undefined && age !== null && age < ADULT_AGE;

/**
 * Whether the modality admits minors under 18: when it says so, when its age range includes them or
 * when its categories look like it.
 */
export const modalityAdmitsMinors = (modality: EligibilityModality): boolean =>
    modality.includesMinors === true ||
    isMinorAgeLimit(modality.minAge) ||
    isMinorAgeLimit(modality.maxAge) ||
    (modality.categories ?? []).some(categoryLooksMinor) ||
    (modality.name ? categoryLooksMinor(modality.name) : false);

export type EligibilityRefusal =
    'missing_birth_date' | 'too_young' | 'too_old' | 'minors_not_allowed' | 'no_category';

export const eligibilityMessages: Record<EligibilityRefusal, string> = {
    missing_birth_date: 'Falta la fecha de nacimiento para saber qué modalidades le corresponden.',
    too_young: 'No tiene la edad mínima de esta modalidad al día del evento.',
    too_old: 'Pasa la edad máxima de esta modalidad al día del evento.',
    minors_not_allowed: 'Esta modalidad no admite menores de 18 años.',
    no_category: 'Ninguna categoría de esta modalidad corresponde a su edad o sexo.',
};

export type Eligibility =
    | { eligible: true; age: number; minor: boolean; categories: string[] }
    | { eligible: false; reason: EligibilityRefusal; age: number | null };

/** Why the age keeps a person out of a modality, or `null` when it fits. */
const ageRefusal = (modality: EligibilityModality, age: number): EligibilityRefusal | null => {
    const { minAge, maxAge } = modality;

    if (minAge !== undefined && minAge !== null && age < minAge) {
        return 'too_young';
    }

    if (maxAge !== undefined && maxAge !== null && age > maxAge) {
        return 'too_old';
    }

    if (age < ADULT_AGE && !modalityAdmitsMinors(modality)) {
        return 'minors_not_allowed';
    }

    return null;
};

/** The day the age counts: the modality's own date, or the event's when it has none. */
const eligibilityDate = (modality: EligibilityModality, eventDate: string | Date): string | Date =>
    modality.date === undefined || modality.date === null || modality.date === ''
        ? eventDate
        : modality.date;

/**
 * Whether a person can register for a modality, with their age **on the day of the modality** (or
 * of the event) and the categories that fit them. The API checks it again at registration.
 */
export const modalityEligibility = (
    modality: EligibilityModality,
    eventDate: string | Date,
    person: { birthDate: string | null | undefined; sex: string | null | undefined },
): Eligibility => {
    const age = ageOn(person.birthDate, eligibilityDate(modality, eventDate));

    if (age === null) {
        return { eligible: false, reason: 'missing_birth_date', age: null };
    }

    const refusal = ageRefusal(modality, age);

    if (refusal) {
        return { eligible: false, reason: refusal, age };
    }

    const sex = isSex(person.sex) ? person.sex : null;
    const all = modality.categories ?? [];
    const categories = all.filter((category) => categoryFits(category, { age, sex }));

    if (all.length && !categories.length) {
        return { eligible: false, reason: 'no_category', age };
    }

    return { eligible: true, age, minor: age < ADULT_AGE, categories };
};

/** A modality's minimum and maximum age, as the organizer writes them (empty = no limit). */
export const modalityAgeProblem = (
    minAge: number | null | undefined,
    maxAge: number | null | undefined,
): string | null => {
    const valid = (value: number | null | undefined): boolean =>
        value === undefined ||
        value === null ||
        (Number.isInteger(value) && value >= 0 && value <= MODALITY_MAX_AGE);

    if (!valid(minAge) || !valid(maxAge)) {
        return 'La edad mínima y la máxima son números enteros de 0 a 99.';
    }

    if (
        minAge !== undefined &&
        minAge !== null &&
        maxAge !== undefined &&
        maxAge !== null &&
        minAge > maxAge
    ) {
        return 'La edad mínima no puede ser mayor que la máxima.';
    }

    return null;
};

/** Short text for a modality's age: «De 6 a 12 años», «Desde 18 años». */
export const modalityAgeLabel = (
    minAge: number | null | undefined,
    maxAge: number | null | undefined,
): string | null => {
    const min = minAge ?? null;
    const max = maxAge ?? null;

    if (min !== null && max !== null) {
        return `De ${min} a ${max} años`;
    }

    if (min !== null) {
        return `Desde ${min} años`;
    }

    if (max !== null) {
        return `Hasta ${max} años`;
    }

    return null;
};
