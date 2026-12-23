/**
 * Health data of an athlete: optional and sensitive, saved apart and only with its own consent.
 * Part of the athlete rules (see `athletes`).
 */
import { clean } from './athlete-fields.js';
import type { FormCheck } from './form-check.js';

export const BLOOD_TYPES = ['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'] as const;

/** Each health text is at most this long. */
const HEALTH_TEXT_MAX_LENGTH = 300;

export interface HealthInput {
    bloodType: string;
    allergies: string;
    conditions: string;
    medications: string;
    insurance: string;
}

export type HealthField = keyof HealthInput;

export const healthFieldLabels: Record<HealthField, string> = {
    bloodType: 'Grupo sanguíneo',
    allergies: 'Alergias',
    conditions: 'Condiciones médicas relevantes',
    medications: 'Medicamentos',
    insurance: 'Seguro médico',
};

export const healthMessages = {
    consent: 'Para guardar datos de salud, marca la autorización.',
    bloodType: 'Elige un grupo sanguíneo de la lista.',
    text: 'Cada dato de salud tiene hasta 300 caracteres.',
    empty: 'Escribe al menos un dato de salud o retira la autorización.',
} as const;

export type HealthValues = Partial<Record<HealthField, string>>;

/** The health form checked: `empty` when nothing would be saved. */
export interface HealthCheck extends FormCheck<HealthInput, HealthValues> {
    empty: boolean;
}

/** Normalized health data; empty values are not saved. */
export const checkHealth = (input: Partial<HealthInput>): HealthCheck => {
    const errors: Partial<Record<HealthField, string>> = {};
    const values: HealthValues = {};
    const blood = (input.bloodType ?? '').trim().toUpperCase();

    if (blood) {
        if ((BLOOD_TYPES as readonly string[]).includes(blood)) {
            values.bloodType = blood;
        } else {
            errors.bloodType = healthMessages.bloodType;
        }
    }

    for (const field of ['allergies', 'conditions', 'medications', 'insurance'] as const) {
        const text = clean(input[field] ?? '');

        if (!text) {
            continue;
        }

        if (text.length > HEALTH_TEXT_MAX_LENGTH) {
            errors[field] = healthMessages.text;
        } else {
            values[field] = text;
        }
    }

    return { errors, values, empty: Object.keys(values).length === 0 };
};
