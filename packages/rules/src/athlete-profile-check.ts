/**
 * `checkAthleteProfile`: validates and normalizes the fields of the athlete profile form, field by
 * field, with the shared messages. Part of the athlete rules (see `athletes`).
 */
import { clean, isIsoDate, textBetween } from './athlete-fields.js';
import { athleteProfileMessages } from './athlete-profile.js';
import type {
    AthleteProfileField,
    AthleteProfileInput,
    AthleteProfileValues,
    CheckProfileOptions,
} from './athlete-profile.js';
import { isPeruRegion } from './athlete-regions.js';
import { parseDisciplineList, parsePersonalBestList } from './athlete-sport-check.js';
import { guardianMessages, isMinorOn, isSex, isShirtSize } from './athletes.js';
import type { FieldErrors, FormCheck } from './form-check.js';
import { isDocumentType, normalizeDocument, normalizePhone } from './participants.js';
import { MILLISECONDS_PER_DAY } from './units.js';

const NAME_MIN_LENGTH = 2;
const NAME_MAX_LENGTH = 80;
const EMERGENCY_NAME_MIN_LENGTH = 2;
const EMERGENCY_NAME_MAX_LENGTH = 120;

/** A birth date is at most 110 years back. */
const MAX_AGE_YEARS = 110;
const DAYS_PER_YEAR = 365.25;
const OLDEST_BIRTH_DATE_MS = MAX_AGE_YEARS * DAYS_PER_YEAR * MILLISECONDS_PER_DAY;

/** The country of residence when the field is sent empty. */
const DEFAULT_COUNTRY = 'PE';

/** The longest text of each optional free-text field. */
const optionalTextLimits = {
    province: 60,
    district: 60,
    club: 120,
    emergencyRelationship: 40,
} as const satisfies Partial<Record<AthleteProfileField, number>>;

type OptionalTextField = keyof typeof optionalTextLimits;

/** The form being checked: each field check reads `input` and writes `errors` or `values`. */
interface ProfileCheck {
    input: Partial<AthleteProfileInput>;
    options: CheckProfileOptions;
    errors: FieldErrors<AthleteProfileInput>;
    values: AthleteProfileValues;
}

/** Only the fields sent are checked. JSON may send `null` where the type says `string`. */
const has = (input: Partial<AthleteProfileInput>, field: AthleteProfileField): boolean =>
    input[field] !== undefined;

const checkNames = ({ input, errors, values }: ProfileCheck): void => {
    for (const field of ['firstName', 'lastName'] as const) {
        if (!has(input, field)) {
            continue;
        }

        const text = textBetween(input[field] ?? '', NAME_MIN_LENGTH, NAME_MAX_LENGTH);

        if (text) {
            values[field] = text;
        } else {
            errors[field] = athleteProfileMessages[field];
        }
    }
};

const checkDocument = ({ input, errors, values }: ProfileCheck): void => {
    if (!has(input, 'documentType') && !has(input, 'documentNumber')) {
        return;
    }

    const typeRaw = input.documentType ?? '';
    const numberRaw = input.documentNumber ?? '';

    if (!typeRaw && !numberRaw.trim()) {
        values.documentType = null;
        values.documentNumber = null;

        return;
    }

    if (!isDocumentType(typeRaw)) {
        errors.documentType = athleteProfileMessages.documentType;

        return;
    }

    const number = normalizeDocument(typeRaw, numberRaw);

    if (number) {
        values.documentType = typeRaw;
        values.documentNumber = number;
    } else {
        errors.documentNumber = athleteProfileMessages.documentNumber;
    }
};

/** A real day in the past, at most 110 years back. */
const isPlausibleBirthDate = (value: string, now: number): boolean => {
    const time = Date.parse(`${value}T00:00:00Z`);

    return isIsoDate(value) && time < now && time >= now - OLDEST_BIRTH_DATE_MS;
};

/** What is wrong with a birth date for this kind of profile, or `null`. */
const birthDateProblem = (value: string, options: CheckProfileOptions): string | null => {
    if (!isPlausibleBirthDate(value, options.now)) {
        return athleteProfileMessages.birthDate;
    }

    const minor = isMinorOn(value, options.now);

    if (options.kind === 'minor' && !minor) {
        return guardianMessages.notMinor;
    }

    if (options.kind === 'adult' && minor) {
        return athleteProfileMessages.adultOnly;
    }

    return null;
};

const checkBirthDate = ({ input, options, errors, values }: ProfileCheck): void => {
    if (!has(input, 'birthDate')) {
        return;
    }

    const value = (input.birthDate ?? '').trim();
    const problem = birthDateProblem(value, options);

    if (problem) {
        errors.birthDate = problem;
    } else {
        values.birthDate = value;
    }
};

const checkSex = ({ input, errors, values }: ProfileCheck): void => {
    if (!has(input, 'sex')) {
        return;
    }

    const value = input.sex ?? '';

    if (!value) {
        values.sex = null;
    } else if (isSex(value)) {
        values.sex = value;
    } else {
        errors.sex = athleteProfileMessages.sex;
    }
};

const checkPhones = ({ input, errors, values }: ProfileCheck): void => {
    for (const field of ['phone', 'emergencyPhone'] as const) {
        if (!has(input, field)) {
            continue;
        }

        const raw = input[field] ?? '';

        if (!raw.trim()) {
            values[field] = null;

            continue;
        }

        const phone = normalizePhone(raw);

        if (phone) {
            values[field] = phone;
        } else {
            errors[field] = athleteProfileMessages[field];
        }
    }
};

const checkCountry = ({ input, errors, values }: ProfileCheck): void => {
    if (!has(input, 'country')) {
        return;
    }

    const value = (input.country ?? '').trim().toUpperCase() || DEFAULT_COUNTRY;

    if (/^[A-Z]{2}$/.test(value)) {
        values.country = value;
    } else {
        errors.country = athleteProfileMessages.country;
    }
};

const checkRegion = ({ input, errors, values }: ProfileCheck): void => {
    if (!has(input, 'region')) {
        return;
    }

    const value = (input.region ?? '').trim();

    if (!value) {
        values.region = null;
    } else if (isPeruRegion(value)) {
        values.region = value;
    } else {
        errors.region = athleteProfileMessages.region;
    }
};

/** An optional free text: empty clears it (`null`), longer than its limit is an error. */
const checkOptionalText = (check: ProfileCheck, field: OptionalTextField): void => {
    const { input, errors, values } = check;

    if (!has(input, field)) {
        return;
    }

    const raw = input[field] ?? '';

    if (!raw.trim()) {
        values[field] = null;
    } else if (clean(raw).length > optionalTextLimits[field]) {
        errors[field] = athleteProfileMessages[field];
    } else {
        values[field] = clean(raw);
    }
};

const checkOptionalTexts = (check: ProfileCheck): void => {
    for (const field of Object.keys(optionalTextLimits) as OptionalTextField[]) {
        checkOptionalText(check, field);
    }
};

const checkEmergencyName = ({ input, errors, values }: ProfileCheck): void => {
    if (!has(input, 'emergencyName')) {
        return;
    }

    const raw = input.emergencyName ?? '';

    if (!raw.trim()) {
        values.emergencyName = null;

        return;
    }

    const text = textBetween(raw, EMERGENCY_NAME_MIN_LENGTH, EMERGENCY_NAME_MAX_LENGTH);

    if (text) {
        values.emergencyName = text;
    } else {
        errors.emergencyName = athleteProfileMessages.emergencyName;
    }
};

const checkShirtSize = ({ input, errors, values }: ProfileCheck): void => {
    if (!has(input, 'shirtSize')) {
        return;
    }

    const value = (input.shirtSize ?? '').trim().toUpperCase();

    if (!value) {
        values.shirtSize = null;
    } else if (isShirtSize(value)) {
        values.shirtSize = value;
    } else {
        errors.shirtSize = athleteProfileMessages.shirtSize;
    }
};

const checkShoeSize = ({ input, errors, values }: ProfileCheck): void => {
    if (!has(input, 'shoeSize')) {
        return;
    }

    const value = (input.shoeSize ?? '').trim().replace(',', '.');

    if (!value) {
        values.shoeSize = null;
    } else if (/^\d{1,2}(\.5)?$/.test(value)) {
        values.shoeSize = value;
    } else {
        errors.shoeSize = athleteProfileMessages.shoeSize;
    }
};

const checkDisciplines = ({ input, errors, values }: ProfileCheck): void => {
    if (!has(input, 'disciplines')) {
        return;
    }

    const disciplines = parseDisciplineList(input.disciplines);

    if (disciplines) {
        values.disciplines = disciplines;
    } else {
        errors.disciplines = athleteProfileMessages.disciplines;
    }
};

const checkPersonalBests = ({ input, options, errors, values }: ProfileCheck): void => {
    if (!has(input, 'personalBests')) {
        return;
    }

    const personalBests = parsePersonalBestList(input.personalBests, options);

    if (personalBests) {
        values.personalBests = personalBests;
    } else {
        errors.personalBests = athleteProfileMessages.personalBests;
    }
};

/** The field checks, in the order the errors and values are listed. */
const profileChecks: readonly ((check: ProfileCheck) => void)[] = [
    checkNames,
    checkDocument,
    checkBirthDate,
    checkSex,
    checkPhones,
    checkCountry,
    checkRegion,
    checkOptionalTexts,
    checkEmergencyName,
    checkShirtSize,
    checkShoeSize,
    checkDisciplines,
    checkPersonalBests,
];

/**
 * Validates and normalizes only the fields sent. An empty optional field is saved as `null` (so
 * it can be cleared); first names, last names and birth date cannot be emptied.
 */
export const checkAthleteProfile = (
    input: Partial<AthleteProfileInput>,
    options: CheckProfileOptions,
): FormCheck<AthleteProfileInput, AthleteProfileValues> => {
    const check: ProfileCheck = { input, options, errors: {}, values: {} };

    for (const fieldCheck of profileChecks) {
        fieldCheck(check);
    }

    return { errors: check.errors, values: check.values };
};
