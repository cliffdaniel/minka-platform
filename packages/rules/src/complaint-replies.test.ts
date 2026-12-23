import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
    COMPLAINT_REPLY_BUSINESS_DAYS,
    complaintDueLabel,
    complaintReplyDaysLeft,
    complaintReplyDueAt,
    complaintStatus,
    complaintStatusLabels,
} from './complaint-replies.js';

describe('complaintReplyDueAt', () => {
    it('gives the end of the 15th business day after the filing day, in Lima', () => {
        assert.equal(COMPLAINT_REPLY_BUSINESS_DAYS, 15);
        // Tuesday, December 1 at 10:00 in Lima: three weekends are skipped (December 8, a
        // national holiday, is not modeled and counts as a business day).
        const dueAt = complaintReplyDueAt('2026-12-01T15:00:00Z');

        assert.equal(dueAt.toISOString(), '2026-12-23T04:59:59.999Z');
    });

    it('takes the filing day from Lima time, not UTC', () => {
        // Friday 23:30 in Lima is already Saturday in UTC: it still counts from Monday.
        const fridayNight = complaintReplyDueAt('2026-12-05T04:30:00Z');
        // Saturday 00:30 in Lima: the weekend does not count either.
        const saturday = complaintReplyDueAt('2026-12-05T05:30:00Z');

        assert.equal(fridayNight.toISOString(), '2026-12-26T04:59:59.999Z');
        assert.equal(saturday.toISOString(), fridayNight.toISOString());
    });

    it('accepts a Date or milliseconds and refuses an invalid date', () => {
        const iso = '2026-12-01T15:00:00Z';

        assert.equal(
            complaintReplyDueAt(new Date(iso)).getTime(),
            complaintReplyDueAt(Date.parse(iso)).getTime(),
        );

        assert.throws(() => complaintReplyDueAt('no es fecha'), RangeError);
    });
});

describe('complaintStatus', () => {
    const createdAt = '2026-12-01T15:00:00Z';

    it('is pending until the due date ends and overdue right after', () => {
        assert.equal(
            complaintStatus({ createdAt, answeredAt: null }, '2026-12-23T04:59:59Z'),
            'pending',
        );

        assert.equal(
            complaintStatus({ createdAt, answeredAt: null }, '2026-12-23T05:00:00Z'),
            'overdue',
        );
    });

    it('is answered once marked, even after the due date', () => {
        assert.equal(
            complaintStatus(
                { createdAt, answeredAt: '2027-01-05T15:00:00Z' },
                '2027-02-01T00:00:00Z',
            ),
            'answered',
        );
    });

    it('uses the given due date instead of recomputing it', () => {
        assert.equal(
            complaintStatus(
                { createdAt, answeredAt: null, dueAt: '2026-12-02T00:00:00Z' },
                '2026-12-03T00:00:00Z',
            ),
            'overdue',
        );
    });

    it('has a Spanish label for every status', () => {
        assert.deepEqual(complaintStatusLabels, {
            pending: 'Por responder',
            overdue: 'Vencido',
            answered: 'Respondido',
        });
    });
});

describe('complaintReplyDaysLeft and complaintDueLabel', () => {
    // Due Tuesday, December 22, at the end of the day in Lima.
    const dueAt = '2026-12-23T04:59:59.999Z';

    it('counts business days up to the due day, without today', () => {
        // Friday the 18th: Monday the 21st and Tuesday the 22nd are left.
        assert.equal(complaintReplyDaysLeft(dueAt, '2026-12-18T15:00:00Z'), 2);
        // Saturday the 19th: the same two days.
        assert.equal(complaintReplyDaysLeft(dueAt, '2026-12-19T15:00:00Z'), 2);
        assert.equal(complaintDueLabel(dueAt, '2026-12-18T15:00:00Z'), 'en 2 días hábiles');
        assert.equal(complaintDueLabel(dueAt, '2026-12-21T15:00:00Z'), 'en 1 día hábil');
    });

    it('says the due day is today until Lima midnight', () => {
        assert.equal(complaintDueLabel(dueAt, '2026-12-22T14:00:00Z'), 'vence hoy');
        // 23:30 in Lima, already the 23rd in UTC.
        assert.equal(complaintDueLabel(dueAt, '2026-12-23T04:30:00Z'), 'vence hoy');
    });

    it('counts calendar days once it is overdue', () => {
        assert.equal(complaintReplyDaysLeft(dueAt, '2026-12-23T15:00:00Z'), -1);
        assert.equal(complaintDueLabel(dueAt, '2026-12-23T15:00:00Z'), 'venció ayer');
        assert.equal(complaintDueLabel(dueAt, '2026-12-26T15:00:00Z'), 'venció hace 4 días');
    });
});
