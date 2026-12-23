import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { isDashboardPeriod, isLegacyDashboardPeriod, parsePeriod } from './dashboard-periods.js';

describe('dashboard periods', () => {
    it('reads the period, defaulting to the next 30 days', () => {
        assert.equal(parsePeriod('30d'), '30d');
        assert.equal(parsePeriod('year'), 'year');
        assert.equal(parsePeriod('all'), 'all');
        assert.equal(parsePeriod(undefined), '30d');
        assert.equal(parsePeriod('hackeo'), '30d');
        assert.equal(parsePeriod('toString'), '30d');
    });

    it('takes the values from before block N as aliases', () => {
        assert.equal(parsePeriod('30'), '30d');
        assert.equal(parsePeriod('ano'), 'year');
        assert.equal(parsePeriod('todo'), 'all');
        assert.equal(isLegacyDashboardPeriod('ano'), true);
        assert.equal(isLegacyDashboardPeriod('year'), false);
        assert.equal(isDashboardPeriod('ano'), false);
        assert.equal(isDashboardPeriod('year'), true);
    });
});
