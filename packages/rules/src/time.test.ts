import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { daysUntil, timeAgo } from './time.js';

// March 15, 2027, 10:00 in Lima.
const now = Date.parse('2027-03-15T15:00:00Z');

describe('relative time', () => {
    it('describes the past in short Spanish', () => {
        assert.equal(timeAgo('2027-03-15T14:59:30Z', now), 'hace un momento');
        assert.equal(timeAgo('2027-03-15T14:20:00Z', now), 'hace 40 min');
        assert.equal(timeAgo('2027-03-15T06:00:00Z', now), 'hace 9 h');
        assert.equal(timeAgo('2027-03-14T20:00:00Z', now), 'ayer');
        assert.equal(timeAgo('2027-03-11T15:00:00Z', now), 'hace 4 días');
        assert.equal(timeAgo('2027-03-01T15:00:00Z', now), 'hace 2 semanas');
        assert.equal(timeAgo('2026-12-10T15:00:00Z', now), 'hace 3 meses');
        assert.equal(timeAgo('2026-03-01T15:00:00Z', now), 'hace 1 año');
        assert.equal(timeAgo('not a date', now), '');
    });

    it('counts calendar days in Lima, not 24-hour blocks', () => {
        // March 14 at 23:30 in Lima: it is «ayer» even though less than 24 h have passed.
        assert.equal(timeAgo('2027-03-15T04:30:00Z', now), 'ayer');
        assert.equal(daysUntil('2027-03-16T04:30:00Z', now), 'Hoy');
        assert.equal(daysUntil('2027-03-16T05:30:00Z', now), 'Mañana');
        assert.equal(daysUntil('2027-03-27T12:00:00Z', now), 'En 12 días');
        assert.equal(daysUntil('2027-03-10T12:00:00Z', now), 'Ya pasó');
    });
});
