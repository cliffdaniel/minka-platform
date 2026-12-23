/**
 * The payment date of a Yape capture, read from the text of the OCR. Yape shows Lima's time, to the
 * minute. Internal to `payment-proofs.ts`; not part of the package's API.
 */
import { LIMA_UTC_OFFSET_MS } from './units.js';

/** Bounds of a valid clock and calendar: months are counted from 0, like `Date` does. */
const LAST_MONTH_INDEX = 11;
const LAST_HOUR = 23;
const LAST_MINUTE = 59;

/** Hours on a 12-hour clock: 12 a. m. is midnight and 12 p. m. is noon. */
const HOURS_PER_HALF_DAY = 12;

/** `10:35`, `10.35` or `10:35 a. m.`: the hour, the minutes and the meridiem, if there is one. */
const CLOCK_TIME = /(\d{1,2})\s*[:.]\s*(\d{2})\s*(a\.?\s*m\.?|p\.?\s*m\.?)?/;

/** `17 dic. 2026` or `17 de diciembre de 2026`. */
const NAMED_DATE =
    /(\d{1,2})\s*(?:de\s+)?(ene|feb|mar|abr|may|jun|jul|ago|set|sep|oct|nov|dic)[a-z]*\.?\s*(?:de\s+)?(\d{4})/;

/** `17/12/2026`. */
const NUMERIC_DATE = /(\d{1,2})\/(\d{1,2})\/(\d{4})/;

const months: Record<string, number> = {
    ene: 0,
    feb: 1,
    mar: 2,
    abr: 3,
    may: 4,
    jun: 5,
    jul: 6,
    ago: 7,
    set: 8,
    sep: 8,
    oct: 9,
    nov: 10,
    dic: 11,
};

/** A day of the calendar; `month` is counted from 0. */
interface CalendarDay {
    year: number;
    month: number;
    day: number;
}

/** A moment on Lima's clock. */
interface LimaClock extends CalendarDay {
    hours: number;
    minutes: number;
}

/** Lima's time (UTC−5, no daylight saving) as an instant; `null` if the date does not exist. */
const limaTime = ({ year, month, day, hours, minutes }: LimaClock): Date | null => {
    if (month < 0 || month > LAST_MONTH_INDEX || hours > LAST_HOUR || minutes > LAST_MINUTE) {
        return null;
    }

    const calendar = new Date(Date.UTC(year, month, day));

    if (calendar.getUTCMonth() !== month || calendar.getUTCDate() !== day) {
        return null;
    }

    return new Date(Date.UTC(year, month, day, hours, minutes) - LIMA_UTC_OFFSET_MS);
};

/** The hour on a 24-hour clock; `meridiem` is `am`, `pm` or empty for a 24-hour time. */
const to24h = (hours: number, meridiem: string): number => {
    if (!meridiem) {
        return hours;
    }

    const pm = meridiem.startsWith('p');

    if (hours === HOURS_PER_HALF_DAY) {
        return pm ? HOURS_PER_HALF_DAY : 0;
    }

    return pm ? hours + HOURS_PER_HALF_DAY : hours;
};

/** The day of a line, written with the month's name or with numbers; `null` if it has none. */
const calendarDay = (text: string): CalendarDay | null => {
    const named = NAMED_DATE.exec(text);

    if (named) {
        return { day: Number(named[1]), month: months[named[2]], year: Number(named[3]) };
    }

    const numeric = NUMERIC_DATE.exec(text);

    if (numeric) {
        return { day: Number(numeric[1]), month: Number(numeric[2]) - 1, year: Number(numeric[3]) };
    }

    return null;
};

/**
 * The payment moment of a line of the screenshot, with its day and its time; `null` if it lacks
 * either.
 */
export const parseYapeDate = (text: string): Date | null => {
    const day = calendarDay(text);
    const time = CLOCK_TIME.exec(text);

    // Without the time it cannot be compared with the order: the date stays unread.
    if (!day || !time) {
        return null;
    }

    const [, hours, minutes, meridiem = ''] = time;

    return limaTime({
        ...day,
        hours: to24h(Number(hours), meridiem.replaceAll(/[\s.]/g, '')),
        minutes: Number(minutes),
    });
};
