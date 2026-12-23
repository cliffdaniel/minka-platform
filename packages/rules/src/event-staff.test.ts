import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
    canAddEventStaff,
    canUndoKitDelivery,
    EVENT_STAFF_LIMIT,
    eventStaffStatus,
    isEventStaffPermission,
    parseStaffAccessDays,
    STAFF_ACCESS_DAYS_DEFAULT,
    STAFF_KIT_SEARCH_LIMIT,
    staffAccessEndsAt,
    staffKitSearch,
} from './event-staff.js';

describe('event staff', () => {
    it('allows only the kit pickup permission', () => {
        assert.equal(isEventStaffPermission('kit_delivery'), true);
        assert.equal(isEventStaffPermission('bibs'), false);
        assert.equal(isEventStaffPermission(undefined), false);
    });

    it('caps the staff of an event at 50', () => {
        assert.equal(EVENT_STAFF_LIMIT, 50);
        assert.equal(canAddEventStaff(0), true);
        assert.equal(canAddEventStaff(49), true);
        assert.equal(canAddEventStaff(50), false);
    });

    it('reads the access days after the event', () => {
        assert.equal(STAFF_ACCESS_DAYS_DEFAULT, 2);
        assert.equal(parseStaffAccessDays('0'), 0);
        assert.equal(parseStaffAccessDays(2), 2);
        assert.equal(parseStaffAccessDays('30'), 30);
        assert.equal(parseStaffAccessDays('31'), null);
        assert.equal(parseStaffAccessDays('-1'), null);
        assert.equal(parseStaffAccessDays('1.5'), null);
        assert.equal(parseStaffAccessDays(''), null);
    });

    it('ends access at the end of the Lima day, the given days after the event', () => {
        // 7:00 in Lima on March 14 (12:00 UTC).
        const event = { date: '2027-03-14T12:00:00.000Z' };

        assert.equal(staffAccessEndsAt(event, 0).toISOString(), '2027-03-15T04:59:59.999Z');
        assert.equal(staffAccessEndsAt(event, 2).toISOString(), '2027-03-17T04:59:59.999Z');

        // 22:00 in Lima is still the same Lima day, although UTC is the next day.
        assert.equal(
            staffAccessEndsAt({ date: '2027-03-15T03:00:00.000Z' }, 0).toISOString(),
            '2027-03-15T04:59:59.999Z',
        );

        // The end date counts when there is one.
        assert.equal(
            staffAccessEndsAt(
                { date: event.date, endDate: '2027-03-16T12:00:00.000Z' },
                1,
            ).toISOString(),
            '2027-03-18T04:59:59.999Z',
        );
    });

    it('tells the state of a staff member', () => {
        const now = new Date('2027-03-10T12:00:00.000Z');
        const later = new Date('2027-03-20T00:00:00.000Z');
        const before = new Date('2027-03-01T00:00:00.000Z');
        const base = { acceptedAt: null, revokedAt: null, expiresAt: later };

        assert.equal(eventStaffStatus(base, later, now), 'pending');
        assert.equal(eventStaffStatus({ ...base, expiresAt: before }, later, now), 'expired');
        assert.equal(eventStaffStatus({ ...base, acceptedAt: before }, later, now), 'active');
        assert.equal(eventStaffStatus({ ...base, acceptedAt: before }, before, now), 'ended');

        assert.equal(
            eventStaffStatus({ ...base, acceptedAt: before, revokedAt: now }, later, now),
            'revoked',
        );
    });

    it('lets only whoever delivered, or the organizer, undo within 5 minutes', () => {
        const deliveredAt = new Date('2027-03-14T12:00:00.000Z');
        const delivery = { deliveredAt, deliveredBy: 'staff-1' };
        const in4 = new Date(deliveredAt.getTime() + 4 * 60_000);
        const in6 = new Date(deliveredAt.getTime() + 6 * 60_000);

        assert.equal(
            canUndoKitDelivery(delivery, { id: 'staff-1', managesEvent: false }, in4),
            true,
        );

        assert.equal(
            canUndoKitDelivery(delivery, { id: 'staff-2', managesEvent: false }, in4),
            false,
        );

        assert.equal(
            canUndoKitDelivery(delivery, { id: 'organizer', managesEvent: true }, in4),
            true,
        );

        assert.equal(
            canUndoKitDelivery(delivery, { id: 'staff-1', managesEvent: false }, in6),
            false,
        );

        assert.equal(
            canUndoKitDelivery(delivery, { id: 'organizer', managesEvent: true }, in6),
            false,
        );

        assert.equal(
            canUndoKitDelivery(
                { deliveredAt: null, deliveredBy: null },
                { id: 'organizer', managesEvent: true },
                in4,
            ),
            false,
        );
    });
});

describe('staffKitSearch', () => {
    const people = [
        { fullName: 'Lucía Paredes Ríos', bib: '8' },
        { fullName: 'Martín Salazar Torres', bib: null },
        { fullName: 'Luis Ríos', bib: '18' },
    ];

    it('returns nobody until staff searches', () => {
        assert.deepEqual(staffKitSearch(people, ''), []);
        assert.deepEqual(staffKitSearch(people, '   '), []);
        assert.deepEqual(staffKitSearch(people, null), []);
        assert.deepEqual(staffKitSearch(people, 'l'), []);
    });

    it('finds names without accents and the exact bib', () => {
        assert.deepEqual(
            staffKitSearch(people, 'rios').map(({ bib }) => bib),
            ['8', '18'],
        );

        assert.deepEqual(
            staffKitSearch(people, 'LUCIA').map(({ bib }) => bib),
            ['8'],
        );

        assert.deepEqual(
            staffKitSearch(people, '#008').map(({ bib }) => bib),
            ['8'],
        );

        assert.deepEqual(
            staffKitSearch(people, '18').map(({ bib }) => bib),
            ['18'],
        );
    });

    it('returns at most the limit', () => {
        const many = Array.from({ length: 30 }, (_, index) => ({
            fullName: `Ana ${index}`,
            bib: null,
        }));

        assert.equal(staffKitSearch(many, 'ana').length, STAFF_KIT_SEARCH_LIMIT);
    });
});
