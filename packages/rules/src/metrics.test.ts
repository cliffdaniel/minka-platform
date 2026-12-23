import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
    capacityText,
    capacityUse,
    dailySeries,
    isActiveRegistration,
    limaDay,
    limaMonthKey,
    MAX_SERIES_DAYS,
    monthLabel,
    rankModalities,
    registrationMetrics,
    seriesEnd,
    shortDayLabel,
    sumSoles,
    totalCapacity,
} from './metrics.js';

describe('registration metrics', () => {
    it('counts pending and confirmed as registered, never cancelled', () => {
        assert.equal(isActiveRegistration('pending'), true);
        assert.equal(isActiveRegistration('confirmed'), true);
        assert.equal(isActiveRegistration('cancelled'), false);
    });

    it('builds the six figures from SQL totals, with numeric text amounts', () => {
        assert.deepEqual(
            registrationMetrics([
                { status: 'confirmed', count: '3', amount: '160.10' },
                { status: 'pending', count: 2, amount: '80.50' },
                { status: 'cancelled', count: '4', amount: '999.00' },
                { status: 'other', count: '7', amount: '1' },
            ]),
            {
                registered: 5,
                confirmed: 3,
                pending: 2,
                cancelled: 4,
                confirmedIncome: 160.1,
                pendingIncome: 80.5,
            },
        );

        assert.deepEqual(registrationMetrics([]), {
            registered: 0,
            confirmed: 0,
            pending: 0,
            cancelled: 0,
            confirmedIncome: 0,
            pendingIncome: 0,
        });
    });

    it('adds soles in cents', () => {
        assert.equal(sumSoles([0.1, 0.2]), 0.3);
        assert.equal(sumSoles(['19.99', 4.35, '0.07']), 24.41);
    });
});

describe('capacity', () => {
    it('reports use with and without a maximum', () => {
        assert.deepEqual(capacityUse(150, 42), {
            taken: 42,
            capacity: 150,
            left: 108,
            percent: 28,
        });

        assert.deepEqual(capacityUse(null, 42), {
            taken: 42,
            capacity: null,
            left: null,
            percent: null,
        });

        assert.equal(capacityUse(10, 12).percent, 100);
        assert.equal(capacityText(0, 0), '0 de 0 cupos (100 %)');
        assert.equal(capacityText(150, 42), '42 de 150 cupos (28 %)');
        assert.equal(capacityText(undefined, 1), '1 inscrito, sin cupo máximo');
    });

    it('adds the capacity of every modality, unless one has no maximum', () => {
        assert.equal(totalCapacity([{ capacity: 100 }, { capacity: 50 }]), 150);
        assert.equal(totalCapacity([{ capacity: 100 }, {}]), null);
        assert.equal(totalCapacity([]), null);
    });

    it('ranks modalities by registrations with their share', () => {
        assert.deepEqual(
            rankModalities([
                { id: 'a', registered: 1 },
                { id: 'b', registered: 3 },
                { id: 'c', registered: 0 },
            ]).map(({ id, percent }) => [id, percent]),
            [
                ['b', 75],
                ['a', 25],
                ['c', 0],
            ],
        );

        assert.equal(rankModalities([{ id: 'a', registered: 0 }])[0].percent, 0);
    });
});

describe('days and months in Peru time', () => {
    it('uses the Lima day, not the UTC one', () => {
        // 2026-12-07 03:00 UTC is still December 6 in Lima (UTC−5).
        assert.equal(limaDay('2026-12-07T03:00:00Z'), '2026-12-06');
        assert.equal(limaMonthKey('2027-01-01T04:59:00Z'), '2026-12');
        assert.match(monthLabel('2026-12'), /dic/);
        assert.equal(monthLabel(''), '');
        assert.equal(monthLabel('2026-13'), '2026-13');
        assert.equal(shortDayLabel('mañana'), 'mañana');
    });

    it('fills every day of the series with zero when empty', () => {
        assert.deepEqual(
            dailySeries([{ day: '2027-03-02', count: '2' }], '2027-03-01', '2027-03-03'),
            [
                { day: '2027-03-01', count: 0 },
                { day: '2027-03-02', count: 2 },
                { day: '2027-03-03', count: 0 },
            ],
        );

        assert.deepEqual(dailySeries([], '2027-03-03', '2027-03-01'), []);
        // It crosses a month end, and the series never goes past a year.
        assert.equal(dailySeries([], '2027-02-27', '2027-03-02').length, 4);
        assert.equal(dailySeries([], '2020-01-01', '2027-03-02').length, MAX_SERIES_DAYS);
    });

    it('ends the series today, or on the event day, never before the last registration', () => {
        assert.equal(seriesEnd('2027-03-02', '2027-03-05', '2027-04-01'), '2027-03-05');
        assert.equal(seriesEnd('2027-03-02', '2027-05-01', '2027-04-01'), '2027-04-01');
        assert.equal(seriesEnd('2027-04-03', '2027-05-01', '2027-04-01'), '2027-04-03');
    });
});
