import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
    DISTANCE_BUCKETS,
    distanceBucket,
    distanceBucketLabels,
    formatPace,
    modalityDistanceKm,
    paceSecondsPerKm,
} from './distances.js';

const MINUTE_MS = 60_000;

describe('modality distances', () => {
    it('reads the kilometers a modality name states', () => {
        assert.equal(modalityDistanceKm('13K'), 13);
        assert.equal(modalityDistanceKm('13k running'), 13);
        assert.equal(modalityDistanceKm('7.7K'), 7.7);
        assert.equal(modalityDistanceKm('21,1 km'), 21.1);
        assert.equal(modalityDistanceKm('42.195 km'), 42.195);
        assert.equal(modalityDistanceKm('1K niños'), 1);
        assert.equal(modalityDistanceKm('10 kilómetros'), 10);
        assert.equal(modalityDistanceKm('Trail 25K (D+ 1500 m)'), 25);
    });

    it('reads meters, including a thousands separator', () => {
        assert.equal(modalityDistanceKm('1500 m'), 1.5);
        assert.equal(modalityDistanceKm('1,500 m'), 1.5);
        assert.equal(modalityDistanceKm('Natación 750m'), 0.75);
        assert.equal(modalityDistanceKm('5 millas'), null);
    });

    it('knows the half marathon and the marathon by name, but a written number wins', () => {
        assert.equal(modalityDistanceKm('Media maratón'), 21.0975);
        assert.equal(modalityDistanceKm('Maratón'), 42.195);
        assert.equal(modalityDistanceKm('Maratón de Lima 10K'), 10);
        assert.equal(modalityDistanceKm('Ultramaratón 50K'), 50);
        assert.equal(modalityDistanceKm('Ultramaratón'), null);
        assert.equal(modalityDistanceKm('Carrera infantil'), null);
    });
});

describe('distance buckets', () => {
    it('puts each distance in one range, the ends included in the shorter one', () => {
        assert.equal(distanceBucket(1), 'upTo5k');
        assert.equal(distanceBucket(5), 'upTo5k');
        assert.equal(distanceBucket(7.7), 'from5To10k');
        assert.equal(distanceBucket(10), 'from5To10k');
        assert.equal(distanceBucket(13), 'from10To21k');
        assert.equal(distanceBucket(21.0975), 'from10To21k');
        assert.equal(distanceBucket(21.1), 'from10To21k');
        assert.equal(distanceBucket(30), 'over21k');
        assert.equal(distanceBucket(42.195), 'over21k');
        assert.equal(distanceBucket(50), 'ultra');
    });

    it('matches no range for an unknown or impossible distance', () => {
        assert.equal(distanceBucket(null), null);
        assert.equal(distanceBucket(0), null);
        assert.equal(distanceBucket(-3), null);
        assert.equal(distanceBucket(Number.NaN), null);
    });

    it('has a Spanish label for every range', () => {
        assert.deepEqual(Object.keys(distanceBucketLabels), [...DISTANCE_BUCKETS]);
    });
});

describe('pace', () => {
    it('writes minutes and seconds per kilometer', () => {
        assert.equal(formatPace(52 * MINUTE_MS, 10), '5:12 /km');
        assert.equal(formatPace(MINUTE_MS * 105 + 30_000, 21.0975), '5:00 /km');
        assert.equal(paceSecondsPerKm(52 * MINUTE_MS, 10), 312);
    });

    it('adds the hours from an hour per kilometer up', () => {
        assert.equal(formatPace(125 * MINUTE_MS + 10_000, 2), '1:02:35 /km');
    });

    it('has no pace without a distance or a time', () => {
        assert.equal(formatPace(52 * MINUTE_MS, null), null);
        assert.equal(formatPace(0, 10), null);
        assert.equal(paceSecondsPerKm(52 * MINUTE_MS, 0), null);
    });
});
