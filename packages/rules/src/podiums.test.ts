import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
    buildPodiums,
    FEATURED_PODIUMS_LIMIT_DEFAULT,
    FEATURED_PODIUMS_LIMIT_MAX,
    FEATURED_PODIUMS_MAX_PER_EVENT,
    featuredPodiumMessages,
    PODIUM_PLACES,
    podiumPlaces,
} from './podiums.js';
import type { PodiumCandidate } from './podiums.js';

type Row = PodiumCandidate & { id: string };

const row = (id: string, timeMs: number, fields: Partial<Row> = {}): Row => ({
    id,
    timeMs,
    overallPosition: null,
    categoryPosition: null,
    category: null,
    sex: null,
    ...fields,
});

const summary = (places: { position: number; result: Row }[]) =>
    places.map((place) => [place.position, place.result.id]);

describe('podiums', () => {
    it('builds «General Damas», «General Varones» and each category, generals first and categories by name', () => {
        const podiums = buildPodiums([
            row('a', 1000, {
                overallPosition: 1,
                sex: 'male',
                category: 'Senior',
                categoryPosition: 1,
            }),
            row('b', 1100, {
                overallPosition: 2,
                sex: 'female',
                category: 'Master A (40 a 49 años)',
                categoryPosition: 1,
            }),
            row('c', 1200, {
                overallPosition: 3,
                sex: 'male',
                category: 'Senior',
                categoryPosition: 2,
            }),
            row('d', 1300, {
                overallPosition: 4,
                sex: 'female',
                category: 'Senior',
                categoryPosition: 3,
            }),
            row('e', 1400, {
                overallPosition: 5,
                sex: 'male',
                category: 'Senior',
                categoryPosition: 4,
            }),
            row('f', 1500, { overallPosition: 6, sex: 'male' }),
            row('g', 1600, { overallPosition: 7, sex: 'male' }),
        ]);

        assert.deepEqual(
            podiums.map((podium) => [podium.key, podium.title, podium.kind]),
            [
                ['general-damas', 'General Damas', 'female'],
                ['general-varones', 'General Varones', 'male'],
                ['categoria-master-a-40-a-49-anos', 'Master A (40 a 49 años)', 'category'],
                ['categoria-senior', 'Senior', 'category'],
            ],
        );

        assert.deepEqual(summary(podiums[0].places), [
            [1, 'b'],
            [2, 'd'],
        ]);

        assert.deepEqual(summary(podiums[1].places), [
            [1, 'a'],
            [2, 'c'],
            [3, 'e'],
        ]);

        assert.deepEqual(summary(podiums[3].places), [
            [1, 'a'],
            [2, 'c'],
            [3, 'd'],
        ]);
    });

    it('falls back to «General» when no result carries a sex, and has nothing without results', () => {
        const podiums = buildPodiums([
            row('a', 2000),
            row('b', 1000),
            row('c', 3000),
            row('d', 4000),
        ]);

        assert.deepEqual(
            podiums.map((podium) => podium.title),
            ['General'],
        );

        assert.deepEqual(summary(podiums[0].places), [
            [1, 'b'],
            [2, 'a'],
            [3, 'c'],
        ]);

        assert.deepEqual(buildPodiums([]), []);
    });

    it('keeps a single «General» when only some results carry a sex, so nobody without one vanishes', () => {
        // A CSV without «sexo»: only linked profiles bring one, the unlinked winner has none.
        const podiums = buildPodiums([
            row('guest', 1000, { overallPosition: 1 }),
            row('b', 1100, { overallPosition: 2, sex: 'female' }),
            row('c', 1200, { overallPosition: 3, sex: 'male' }),
        ]);

        assert.deepEqual(
            podiums.map((podium) => podium.key),
            ['general'],
        );

        assert.deepEqual(summary(podiums[0].places), [
            [1, 'guest'],
            [2, 'b'],
            [3, 'c'],
        ]);
    });

    it('gives the same position to the same time, as the official positions say', () => {
        // Two runners tied for first: no second place, then a third.
        assert.deepEqual(
            summary(
                podiumPlaces(
                    [
                        row('a', 1000, { overallPosition: 1 }),
                        row('b', 1000, { overallPosition: 1 }),
                        row('c', 1200, { overallPosition: 3 }),
                        row('d', 1300, { overallPosition: 4 }),
                    ],
                    (item) => item.overallPosition,
                ),
            ),
            [
                [1, 'a'],
                [1, 'b'],
                [3, 'c'],
            ],
        );

        // A tie for third keeps both on the podium.
        assert.deepEqual(
            summary(
                podiumPlaces(
                    [row('a', 900), row('b', 1000), row('c', 1100), row('d', 1100), row('e', 1200)],
                    () => null,
                ),
            ),
            [
                [1, 'a'],
                [2, 'b'],
                [3, 'c'],
                [3, 'd'],
            ],
        );

        // Same time but the official positions tell them apart (photo finish): they keep their order.
        assert.deepEqual(
            summary(
                podiumPlaces(
                    [
                        row('b', 1000, { overallPosition: 2 }),
                        row('a', 1000, { overallPosition: 1 }),
                    ],
                    (item) => item.overallPosition,
                ),
            ),
            [
                [1, 'a'],
                [2, 'b'],
            ],
        );

        assert.equal(PODIUM_PLACES, 3);
    });

    it('orders a category by its official category position, then by time', () => {
        const [, category] = buildPodiums([
            row('a', 1000, { category: 'Libre', categoryPosition: 2 }),
            row('b', 1100, { category: 'Libre', categoryPosition: 1 }),
            row('c', 900, { category: 'Libre' }),
        ]);

        assert.deepEqual(summary(category.places), [
            [1, 'b'],
            [2, 'a'],
            [3, 'c'],
        ]);
    });

    it('keeps category keys unique when two names read the same', () => {
        const keys = buildPodiums([
            row('a', 1000, { category: 'Senior' }),
            row('b', 1000, { category: 'SENIOR' }),
        ]).map((podium) => podium.key);

        assert.deepEqual(keys, ['general', 'categoria-senior', 'categoria-senior-2']);
    });

    it('features up to 3 podiums per event and lists 3 by default, 6 at most', () => {
        assert.equal(FEATURED_PODIUMS_MAX_PER_EVENT, 3);
        assert.equal(FEATURED_PODIUMS_LIMIT_DEFAULT, 3);
        assert.equal(FEATURED_PODIUMS_LIMIT_MAX, 6);
    });

    it('explains why a podium cannot be featured', () => {
        assert.deepEqual(featuredPodiumMessages, {
            limit: 'Puedes destacar hasta 3 podios por evento.',
            noResults: 'Este podio todavía no tiene resultados oficiales.',
            hidden: 'Muestra el podio antes de destacarlo.',
        });
    });
});
