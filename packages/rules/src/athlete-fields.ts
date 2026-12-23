/**
 * Text and date helpers the athlete rules share (profile, sport history, health, public names and
 * the passport). Internal to the rules: not part of the package's API.
 */
import { LIMA_UTC_OFFSET_MS } from './units.js';

/** `AAAA-MM-DD`: the date part of an ISO timestamp. */
export const ISO_DATE_LENGTH = 10;

/** Trimmed, with inner runs of spaces as one space. */
export const clean = (value: string): string => value.trim().replaceAll(/\s+/g, ' ');

/** The cleaned text when its length is between `min` and `max`, or `null`. */
export const textBetween = (value: string, min: number, max: number): string | null => {
    const text = clean(value);

    return text.length >= min && text.length <= max ? text : null;
};

/** Whether the value is a real calendar day written `AAAA-MM-DD`. */
export const isIsoDate = (value: string): boolean => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
        return false;
    }

    const time = Date.parse(`${value}T00:00:00Z`);

    return (
        Number.isFinite(time) && new Date(time).toISOString().slice(0, ISO_DATE_LENGTH) === value
    );
};

/** The day of a moment in Lima (UTC−5 all year), `AAAA-MM-DD`. */
export const limaDate = (time: number): string =>
    new Date(time + LIMA_UTC_OFFSET_MS).toISOString().slice(0, ISO_DATE_LENGTH);
