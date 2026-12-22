import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
    accountActivity,
    breakdown,
    dashboardStats,
    eventActivity,
    eventsByMonth,
    inPeriod,
    nextScheduledStart,
    parsePeriod,
    profileCompleteness,
    recentActivity,
    trend,
    upcomingEvents,
} from './dashboard';
import type { DashboardEvent } from './dashboard';

const now = Date.parse('2027-03-01T15:00:00Z');

const event = (id: string, date: string, extra: Partial<DashboardEvent> = {}): DashboardEvent => ({
    id,
    title: `Evento ${id}`,
    date,
    status: 'published',
    ...extra,
});

describe('dashboard metrics', () => {
    it('reads the period, defaulting to the next 30 days', () => {
        assert.equal(parsePeriod('ano'), 'ano');
        assert.equal(parsePeriod('todo'), 'todo');
        assert.equal(parsePeriod(undefined), '30');
        assert.equal(parsePeriod('hackeo'), '30');
    });

    it('keeps events of the period: next 30 days, this year in Peru, or all', () => {
        const soon = event('a', '2027-03-10T12:00:00Z');
        const later = event('b', '2027-06-10T12:00:00Z');
        const nextYear = event('c', '2028-01-02T12:00:00Z');

        const ids = (period: '30' | 'ano' | 'todo') =>
            [soon, later, nextYear]
                .filter((item) => inPeriod(item, period, now))
                .map(({ id }) => id);

        assert.deepEqual(ids('30'), ['a']);
        assert.deepEqual(ids('ano'), ['a', 'b']);
        // 2028-01-01T04:00Z is still December 31, 2027 in Lima.
        assert.equal(inPeriod(event('d', '2028-01-01T04:00:00Z'), 'ano', now), true);
        assert.deepEqual(ids('todo'), ['a', 'b', 'c']);
    });

    it('takes the next start among the event and its modalities', () => {
        const program = event('p', '2027-02-01T12:00:00Z', {
            modalities: [{ date: '2027-03-05T12:00:00Z' }, {}],
        });

        assert.equal(nextScheduledStart(program, now), Date.parse('2027-03-05T12:00:00Z'));

        assert.equal(
            Number.isFinite(nextScheduledStart(event('x', '2027-01-01T12:00:00Z'), now)),
            false,
        );
    });

    it('lists only published events with a start ahead, nearest first', () => {
        const list = upcomingEvents(
            [
                event('far', '2027-05-01T12:00:00Z'),
                event('past', '2027-01-01T12:00:00Z'),
                event('near', '2027-03-02T12:00:00Z'),
                event('draft', '2027-03-03T12:00:00Z', { status: 'draft' }),
            ],
            now,
        );

        assert.deepEqual(
            list.map(({ event: item }) => item.id),
            ['near', 'far'],
        );
    });

    it('counts by key with percentages and groups the tail in «Otros»', () => {
        const cities = ['Arequipa', 'Arequipa', 'Cusco', 'Puno', 'Tacna', ' ', undefined];
        const result = breakdown(cities, (city) => city, { limit: 3 });

        assert.deepEqual(
            result.map(({ label, count }) => [label, count]),
            [
                ['Arequipa', 2],
                ['Cusco', 1],
                ['Otros', 2],
            ],
        );

        assert.ok(Math.abs(result.reduce((sum, item) => sum + item.percent, 0) - 100) < 1e-9);

        assert.deepEqual(
            breakdown([], (item: string) => item),
            [],
        );
    });

    it('counts events per month for the next months, including empty ones', () => {
        const months = eventsByMonth(
            [
                event('a', '2027-03-20T12:00:00Z'),
                event('b', '2027-05-02T12:00:00Z'),
                event('c', '2027-05-03T12:00:00Z'),
            ],
            now,
        );

        assert.deepEqual(
            months.map(({ label, count }) => [label, count]),
            [
                ['Marzo de 2027', 1],
                ['Abril de 2027', 0],
                ['Mayo de 2027', 2],
            ],
        );
    });

    it('starts the months from the Lima month, also in the Lima evening', () => {
        // December 15, 21:00 in Lima = December 16, 02:00 UTC.
        const evening = Date.parse('2027-12-16T02:00:00Z');

        assert.deepEqual(
            eventsByMonth([], evening).map(({ id }) => id),
            ['2027-12', '2028-01', '2028-02'],
        );

        // January 31, 22:00 in Lima: the next month is February, even though in UTC it is already
        // February 1.
        assert.deepEqual(
            eventsByMonth([], Date.parse('2028-02-01T03:00:00Z'), 2).map(({ id }) => id),
            ['2028-01', '2028-02'],
        );
    });

    it('turns what is missing into a completeness percentage', () => {
        assert.equal(profileCompleteness([]), 100);
        assert.equal(profileCompleteness(['logo']), 75);
        assert.equal(profileCompleteness(['description', 'city', 'logo', 'contact']), 0);
    });

    it('merges activity sources newest first, at most six', () => {
        const events = Array.from({ length: 5 }, (_, index) =>
            event(`e${index}`, '2027-04-01T12:00:00Z', {
                createdAt: `2027-02-0${index + 1}T12:00:00Z`,
                city: 'Arequipa',
            }),
        );

        const users = [
            {
                id: 'u1',
                name: 'Ana',
                role: 'organizer',
                createdAt: '2027-02-28T12:00:00Z',
                organizationName: 'Club',
            },
        ];

        const activity = recentActivity([
            ...eventActivity(events, 'Publicaste'),
            ...accountActivity(users, () => 'Organizador'),
        ]);

        assert.equal(activity.length, 6);
        assert.equal(activity[0].title, 'Nueva cuenta: Ana');
        assert.equal(activity[0].description, 'Organizador · Club');
        assert.equal(activity[1].title, 'Publicaste «Evento e4»');
    });

    it('compares the period with the previous one of the same length', () => {
        const events = [
            event('a', '2027-03-05T12:00:00Z', {
                city: 'Cusco',
                organizer: { id: 'o1', name: 'Club A' },
            }),
            event('b', '2027-03-20T12:00:00Z', {
                city: 'cusco ',
                organizer: { id: 'o2', name: 'Club B' },
            }),
            event('c', '2027-02-10T12:00:00Z', {
                city: 'Piura',
                organizer: { id: 'o1', name: 'Club A' },
            }),
            event('d', '2026-06-10T12:00:00Z', {
                city: 'Lima',
                organizer: { id: 'o3', name: 'Club C' },
            }),
        ];

        assert.deepEqual(dashboardStats(events, '30', now), {
            events: { current: 2, previous: 1 },
            organizers: { current: 2, previous: 1 },
            cities: { current: 1, previous: 1 },
        });

        assert.deepEqual(dashboardStats(events, 'ano', now).events, { current: 3, previous: 1 });

        assert.deepEqual(dashboardStats(events, 'todo', now).events, {
            current: 4,
            previous: null,
        });
    });

    it('leaves cancelled events out of the figures', () => {
        const events = [
            event('a', '2027-03-05T12:00:00Z', {
                city: 'Cusco',
                organizer: { id: 'o1', name: 'Club A' },
            }),
            event('b', '2027-03-06T12:00:00Z', {
                city: 'Tacna',
                organizer: { id: 'o2', name: 'Club B' },
                status: 'cancelled',
            }),
        ];

        assert.deepEqual(dashboardStats(events, '30', now), {
            events: { current: 1, previous: 0 },
            organizers: { current: 1, previous: 0 },
            cities: { current: 1, previous: 0 },
        });
    });

    it('turns two values into a trend label', () => {
        assert.deepEqual(trend({ current: 5, previous: 4 }), { direction: 'up', label: '+25 %' });
        assert.deepEqual(trend({ current: 3, previous: 4 }), { direction: 'down', label: '−25 %' });
        assert.deepEqual(trend({ current: 2, previous: 2 }), { direction: 'flat', label: '0 %' });
        assert.deepEqual(trend({ current: 4, previous: 0 }), { direction: 'up', label: '+4' });
        assert.equal(trend({ current: 4, previous: null }), null);
    });
});
