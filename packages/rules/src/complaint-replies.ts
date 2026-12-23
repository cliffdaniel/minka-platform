/**
 * Replies to the «Libro de Reclamaciones»: the provider answers each sheet within a fixed number of
 * business days, counted from the day after it was filed (Indecopi's deadline). The super
 * administrator marks a sheet as answered once the reply went out by e-mail; until then it is
 * pending, and overdue after its due date. The API, web and mobile apply these rules.
 *
 * Business days are Monday to Friday in Lima time (UTC−5 all year). Peru's national holidays are
 * not modeled: they are not skipped, so the due date can only come earlier than the legal one,
 * never later.
 */
import { DAYS_PER_WEEK, LIMA_UTC_OFFSET_MS, MILLISECONDS_PER_DAY } from './units.js';

/** Business days the provider has to answer a sheet (Indecopi). */
export const COMPLAINT_REPLY_BUSINESS_DAYS = 15;

export type ComplaintStatus = 'pending' | 'overdue' | 'answered';

export const COMPLAINT_STATUSES: readonly ComplaintStatus[] = ['pending', 'overdue', 'answered'];

export const complaintStatusLabels: Record<ComplaintStatus, string> = {
    pending: 'Por responder',
    overdue: 'Vencido',
    answered: 'Respondido',
};

/** A moment as given by the API (ISO text), a `Date` or milliseconds. */
export type ComplaintMoment = Date | number | string;

const SUNDAY = 0;
const SATURDAY = 6;

/** 1970-01-01, day 0 in Lima, was a Thursday. */
const THURSDAY = 4;

const timeOf = (moment: ComplaintMoment): number => {
    if (moment instanceof Date) {
        return moment.getTime();
    }

    return typeof moment === 'number' ? moment : Date.parse(moment);
};

/** The Lima calendar day of a moment, as a number of days since 1970-01-01. */
const limaDay = (time: number): number =>
    Math.floor((time + LIMA_UTC_OFFSET_MS) / MILLISECONDS_PER_DAY);

const isBusinessDay = (day: number): boolean => {
    const weekday = (day + THURSDAY) % DAYS_PER_WEEK;

    return weekday !== SUNDAY && weekday !== SATURDAY;
};

/** The last millisecond of a Lima calendar day. */
const endOfLimaDay = (day: number): Date =>
    new Date((day + 1) * MILLISECONDS_PER_DAY - LIMA_UTC_OFFSET_MS - 1);

/** The Lima day `count` business days after `day` (the day itself is not counted). */
const addBusinessDays = (day: number, count: number): number => {
    let current = day;
    let left = count;

    while (left > 0) {
        current += 1;

        if (isBusinessDay(current)) {
            left -= 1;
        }
    }

    return current;
};

/**
 * When the reply to a sheet is due: the end (23:59:59.999, Lima) of the 15th business day after the
 * Lima day it was filed. A sheet filed on a Saturday night counts from Monday like one filed on
 * Friday night.
 */
export const complaintReplyDueAt = (createdAt: ComplaintMoment): Date => {
    const time = timeOf(createdAt);

    if (!Number.isFinite(time)) {
        throw new RangeError('The complaint has no valid filing date.');
    }

    return endOfLimaDay(addBusinessDays(limaDay(time), COMPLAINT_REPLY_BUSINESS_DAYS));
};

/** What a sheet's status depends on. `dueAt`, when given, saves recomputing it. */
export interface ComplaintReplyState {
    createdAt: ComplaintMoment;
    answeredAt: ComplaintMoment | null;
    dueAt?: ComplaintMoment;
}

/** `answered` once marked as answered; otherwise `overdue` after its due date, else `pending`. */
export const complaintStatus = (
    complaint: ComplaintReplyState,
    now: ComplaintMoment = Date.now(),
): ComplaintStatus => {
    if (complaint.answeredAt !== null) {
        return 'answered';
    }

    const dueAt = timeOf(complaint.dueAt ?? complaintReplyDueAt(complaint.createdAt));

    return timeOf(now) > dueAt ? 'overdue' : 'pending';
};

/**
 * Business days left until the due date, counting the due day but not today: `0` on the due day
 * itself. After the due date, the calendar days since it went by, as a negative number.
 */
export const complaintReplyDaysLeft = (
    dueAt: ComplaintMoment,
    now: ComplaintMoment = Date.now(),
): number => {
    const dueDay = limaDay(timeOf(dueAt));
    const today = limaDay(timeOf(now));

    if (today > dueDay) {
        return dueDay - today;
    }

    let days = 0;

    for (let day = today + 1; day <= dueDay; day += 1) {
        if (isBusinessDay(day)) {
            days += 1;
        }
    }

    return days;
};

/** «en 12 días hábiles», «en 1 día hábil», «vence hoy», «venció ayer», «venció hace 3 días». */
export const complaintDueLabel = (
    dueAt: ComplaintMoment,
    now: ComplaintMoment = Date.now(),
): string => {
    const days = complaintReplyDaysLeft(dueAt, now);

    if (days > 1) {
        return `en ${days} días hábiles`;
    }

    if (days === 1) {
        return 'en 1 día hábil';
    }

    if (days === 0) {
        return 'vence hoy';
    }

    return days === -1 ? 'venció ayer' : `venció hace ${-days} días`;
};
