import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { distanceLabel, modalityDistanceKm } from './distances.js';
import {
    bestTimes,
    entryTime,
    isPublicPassportSlug,
    passportAchievements,
    passportKilometers,
} from './passport.js';
import type { PassportEntry } from './passport.js';

const entry = (overrides: Partial<PassportEntry>): PassportEntry => ({
    eventId: 'e1',
    eventTitle: 'Evento',
    date: '2026-01-10T11:00:00.000Z',
    sport: 'running',
    modalityName: '10K',
    results: [],
    ...overrides,
});

describe('passport', () => {
    it('reads the distance from the modality name', () => {
        assert.equal(modalityDistanceKm('21K'), 21);
        assert.equal(modalityDistanceKm('Ruta familiar 15K'), 15);
        assert.equal(modalityDistanceKm('10 km'), 10);
        assert.equal(modalityDistanceKm('1500 m'), 1.5);
        assert.equal(modalityDistanceKm('Media Maratón'), 21.0975);
        assert.equal(modalityDistanceKm('Carrera infantil'), null);
        assert.equal(distanceLabel(21.0975), 'Media maratón');
        assert.equal(distanceLabel(21), 'Media maratón');
        assert.equal(distanceLabel(1.5), '1500 m');
        assert.equal(distanceLabel(7.5), '7,5K');
    });

    it('prefers the official time and ignores a hidden self-reported one', () => {
        assert.deepEqual(
            entryTime({
                results: [
                    { source: 'self_reported', timeMs: 10 },
                    { source: 'official', timeMs: 20 },
                ],
            }),
            { source: 'official', timeMs: 20 },
        );

        assert.equal(
            entryTime({ results: [{ source: 'self_reported', timeMs: 10, hidden: true }] }),
            null,
        );
    });

    it('keeps the best time per discipline and distance', () => {
        const best = bestTimes([
            entry({ eventId: 'a', results: [{ source: 'official', timeMs: 3_000_000 }] }),
            entry({
                eventId: 'b',
                date: '2026-03-01T11:00:00.000Z',
                results: [{ source: 'self_reported', timeMs: 2_900_000 }],
            }),
            entry({
                eventId: 'c',
                sport: 'swimming',
                modalityName: '1500 m',
                results: [{ source: 'official', timeMs: 1_900_000 }],
            }),
            entry({
                eventId: 'd',
                modalityName: 'Carrera infantil',
                results: [{ source: 'official', timeMs: 100 }],
            }),
        ]);

        assert.deepEqual(
            best.map((item) => [item.discipline, item.label, item.eventId, item.source]),
            [
                ['running', '10K', 'b', 'self_reported'],
                ['swimming', '1500 m', 'c', 'official'],
            ],
        );
    });

    it('treats 21K and a half marathon as the same distance', () => {
        const best = bestTimes([
            entry({
                eventId: 'a',
                modalityName: '21K',
                results: [{ source: 'official', timeMs: 6_000_000 }],
            }),
            entry({
                eventId: 'b',
                modalityName: 'Media maratón',
                results: [{ source: 'official', timeMs: 5_900_000 }],
            }),
        ]);

        assert.deepEqual(
            best.map((item) => item.eventId),
            ['b'],
        );
    });

    it('computes achievements with their dates and progress', () => {
        const achievements = passportAchievements(
            [
                entry({
                    eventId: 'swim',
                    sport: 'swimming',
                    modalityName: '1500 m',
                    date: '2026-10-18T13:00:00.000Z',
                    results: [{ source: 'official', timeMs: 1_910_000 }],
                }),
                entry({
                    eventId: 'half',
                    modalityName: '21K',
                    date: '2026-11-25T11:30:00.000Z',
                    results: [{ source: 'official', timeMs: 6_310_000 }],
                }),
            ],
            [{ discipline: 'running', distance: '21K', seconds: 7090, date: '2026-05-24' }],
        );

        const byKey = Object.fromEntries(achievements.map((item) => [item.key, item]));

        assert.equal(byKey.first_event.earnedAt, '2026-10-18T13:00:00.000Z');
        assert.equal(byKey.first_half_marathon.earnedAt, '2026-11-25T11:30:00.000Z');
        assert.equal(byKey.personal_best.earnedAt, '2026-11-25T11:30:00.000Z');
        assert.equal(byKey.first_marathon.earnedAt, null);
        assert.deepEqual(byKey.three_disciplines.progress, { current: 2, goal: 3 });
        assert.deepEqual(byKey.five_events.progress, { current: 2, goal: 5 });
        assert.equal(byKey.five_events.earnedAt, null);
    });

    it('does not count a mark declared after the event, nor an event without a time', () => {
        const achievements = passportAchievements(
            [entry({ modalityName: '21K', date: '2026-01-10T11:00:00.000Z', results: [] })],
            [{ discipline: 'running', distance: '21K', seconds: 9000, date: '2026-05-24' }],
        );

        const byKey = Object.fromEntries(achievements.map((item) => [item.key, item]));

        assert.equal(byKey.first_event.earnedAt, '2026-01-10T11:00:00.000Z');
        assert.equal(byKey.first_half_marathon.earnedAt, null);
        assert.equal(byKey.personal_best.earnedAt, null);

        assert.deepEqual(
            passportAchievements([]).filter((item) => item.earnedAt),
            [],
        );
    });

    it('accepts only clean public slugs', () => {
        assert.ok(isPublicPassportSlug('lucia-quispe-mamani-1a2b'));
        assert.ok(!isPublicPassportSlug('Lucia'));
        assert.ok(!isPublicPassportSlug('../x'));
    });
});

describe('passport kilometers', () => {
    it('adds the distance of each finished modality and skips the ones without one', () => {
        assert.equal(
            passportKilometers([
                { modalityName: '13K' },
                { modalityName: 'Media maratón' },
                { modalityName: 'Carrera infantil' },
                { modalityName: '1500 m' },
            ]),
            35.6,
        );

        assert.equal(passportKilometers([]), 0);
    });
});
