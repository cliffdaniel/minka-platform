/**
 * The checks of the disciplines and personal bests of an athlete profile. Internal to the rules:
 * `checkAthleteProfile` uses them and gives the messages.
 */
import { isIsoDate, limaDate, textBetween } from './athlete-fields.js';
import { parseDuration } from './athlete-sport.js';
import type {
    DisciplineInput,
    DisciplineValue,
    PersonalBestInput,
    PersonalBestValue,
} from './athlete-sport.js';
import { isAthleteDiscipline, isSportLevel } from './athletes.js';

/** What a list item may really be: JSON can send `null` items or leave a field out. */
type Untrusted<T> = { [K in keyof T]?: T[K] | null } | null | undefined;

type MarkInput = NonNullable<Untrusted<PersonalBestInput>>;

const MAX_DISCIPLINES = 8;
const DISCIPLINE_NAME_MIN_LENGTH = 2;
const DISCIPLINE_NAME_MAX_LENGTH = 40;

const MAX_PERSONAL_BESTS = 20;
const DISTANCE_MAX_LENGTH = 40;
const EVENT_NAME_MIN_LENGTH = 2;
const EVENT_NAME_MAX_LENGTH = 120;
const URL_MAX_LENGTH = 500;

/** Random IDs use digits and letters (base 36). */
const ALPHANUMERIC_RADIX = 36;
/** `Math.random()` in base 36 starts with «0.»: the ID starts after it. */
const RANDOM_FRACTION_START = 2;
const RANDOM_ID_LENGTH = 10;

/** Whether the list is really an array: JSON may send anything. Keeps the item type. */
const isList = <T>(list: readonly T[] | undefined): list is readonly T[] => Array.isArray(list);

const randomId = (): string =>
    Math.random()
        .toString(ALPHANUMERIC_RADIX)
        .slice(RANDOM_FRACTION_START, RANDOM_FRACTION_START + RANDOM_ID_LENGTH);

/** One discipline of the list, or `null` when it is not valid (an «Otra» needs its name). */
const parseDiscipline = (item: Untrusted<DisciplineInput>): DisciplineValue | null => {
    if (!item || !isAthleteDiscipline(item.discipline) || !isSportLevel(item.level)) {
        return null;
    }

    if (item.discipline !== 'other') {
        return { discipline: item.discipline, level: item.level };
    }

    const name = textBetween(
        item.name ?? '',
        DISCIPLINE_NAME_MIN_LENGTH,
        DISCIPLINE_NAME_MAX_LENGTH,
    );

    return name ? { discipline: item.discipline, level: item.level, name } : null;
};

const isRepeatedDiscipline = (
    parsed: readonly DisciplineValue[],
    discipline: DisciplineValue,
): boolean =>
    parsed.some(
        (existing) =>
            existing.discipline === discipline.discipline && existing.name === discipline.name,
    );

/** The disciplines of a profile (up to 8, without repeats), or `null` when any is not valid. */
export const parseDisciplineList = (
    list: readonly Untrusted<DisciplineInput>[] | undefined,
): DisciplineValue[] | null => {
    if (!isList(list) || list.length > MAX_DISCIPLINES) {
        return null;
    }

    const parsed: DisciplineValue[] = [];

    for (const item of list) {
        const discipline = parseDiscipline(item);

        if (!discipline || isRepeatedDiscipline(parsed, discipline)) {
            return null;
        }

        parsed.push(discipline);
    }

    return parsed;
};

/** An `http` or `https` link without spaces (up to 500 characters); `null` if it is not one. */
const httpUrl = (value: string): string | null => {
    const url = value.trim();

    return url.length <= URL_MAX_LENGTH && /^https?:\/\/[^\s/$.?#][^\s]*$/i.test(url) ? url : null;
};

const eventNameText = (value: string): string | null =>
    textBetween(value, EVENT_NAME_MIN_LENGTH, EVENT_NAME_MAX_LENGTH);

/** An optional text of a mark: `undefined` when it is empty, `null` when it is not valid. */
const optionalMarkText = (
    value: string | null | undefined,
    parse: (text: string) => string | null,
): string | null | undefined => (value?.trim() ? parse(value) : undefined);

/** Distance, time and date of a mark; `null` when one is missing, not valid or in the future. */
const markResult = (
    item: MarkInput,
    today: string,
): Pick<PersonalBestValue, 'distance' | 'seconds' | 'date'> | null => {
    const distance = textBetween(item.distance ?? '', 1, DISTANCE_MAX_LENGTH);
    const seconds = parseDuration(item.time ?? '');
    const date = (item.date ?? '').trim();

    if (!distance || !seconds || !isIsoDate(date) || date > today) {
        return null;
    }

    return { distance, seconds, date };
};

/** Event name and link of a mark, both optional; `null` when one is written but not valid. */
const markDetails = (item: MarkInput): Pick<PersonalBestValue, 'eventName' | 'url'> | null => {
    const eventName = optionalMarkText(item.eventName, eventNameText);

    if (eventName === null) {
        return null;
    }

    const url = optionalMarkText(item.url, httpUrl);

    if (url === null) {
        return null;
    }

    return { ...(eventName ? { eventName } : {}), ...(url ? { url } : {}) };
};

/** A mark keeps the ID it already has; a new one gets a new ID. */
const markId = (id: string | null | undefined, newId: () => string): string =>
    typeof id === 'string' && /^[a-z0-9-]{4,40}$/i.test(id) ? id : newId();

interface MarkContext {
    /** Lima's day: a mark cannot be later. */
    today: string;
    newId: () => string;
}

const parsePersonalBest = (
    item: Untrusted<PersonalBestInput>,
    context: MarkContext,
): PersonalBestValue | null => {
    if (!item || !isAthleteDiscipline(item.discipline)) {
        return null;
    }

    const result = markResult(item, context.today);

    if (!result) {
        return null;
    }

    const details = markDetails(item);

    if (!details) {
        return null;
    }

    return {
        id: markId(item.id, context.newId),
        discipline: item.discipline,
        ...result,
        ...details,
    };
};

/**
 * The personal bests of a profile (up to 20, none in the future), or `null` when any is not valid.
 * A mark without a valid ID gets one from `newId`.
 */
export const parsePersonalBestList = (
    list: readonly Untrusted<PersonalBestInput>[] | undefined,
    options: { now: number; newId?: () => string },
): PersonalBestValue[] | null => {
    if (!isList(list) || list.length > MAX_PERSONAL_BESTS) {
        return null;
    }

    const context: MarkContext = { today: limaDate(options.now), newId: options.newId ?? randomId };
    const parsed: PersonalBestValue[] = [];

    for (const item of list) {
        const mark = parsePersonalBest(item, context);

        if (!mark) {
            return null;
        }

        parsed.push(mark);
    }

    return parsed;
};
