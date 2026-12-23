import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { circuitStandings } from './circuit-standings.js';
import type { CircuitStandingsResult } from './circuit-standings.js';
import { CIRCUIT_DEFAULT_RULES } from './circuits.js';
import type { CircuitRules } from './circuits.js';

const stages = [
    { stageId: 's1', final: false },
    { stageId: 's2', final: false },
    { stageId: 's3', final: true },
];

const result = (personKey: string, stageId: string, position: number): CircuitStandingsResult => ({
    personKey,
    name: personKey,
    stageId,
    position,
});

const rules = (changes: Partial<CircuitRules> = {}): CircuitRules => ({
    ...CIRCUIT_DEFAULT_RULES,
    ...changes,
});

describe('circuit standings', () => {
    it('adds the points of every stage and orders by total', () => {
        const rows = circuitStandings(
            stages,
            [
                result('ana', 's1', 1),
                result('ana', 's2', 2),
                result('bea', 's1', 2),
                result('bea', 's2', 1),
                result('bea', 's3', 3),
            ],
            rules({ doubleFinal: false }),
        );

        assert.deepEqual(
            rows.map((row) => [row.name, row.position, row.total, row.stagesRun]),
            [
                ['bea', 1, 90 + 100 + 80, 3],
                ['ana', 2, 190, 2],
            ],
        );

        assert.deepEqual(rows[1].stages, [
            { stageId: 's1', position: 1, points: 100, counted: true },
            { stageId: 's2', position: 2, points: 90, counted: true },
            { stageId: 's3', position: null, points: null, counted: false },
        ]);
    });

    it('counts the final double when the rules say so', () => {
        const runs = [result('ana', 's1', 1), result('ana', 's2', 1), result('bea', 's3', 1)];
        const double = circuitStandings(stages, runs, rules());

        assert.deepEqual(
            double.map((row) => [row.name, row.total]),
            [
                ['ana', 200],
                ['bea', 200],
            ],
        );

        assert.equal(double.find((row) => row.name === 'bea')?.stages[2].points, 200);
        const single = circuitStandings(stages, runs, rules({ doubleFinal: false }));

        assert.equal(single.find((row) => row.name === 'bea')?.total, 100);
    });

    it('keeps only the best N stages in the total', () => {
        const [row] = circuitStandings(
            stages,
            [result('ana', 's1', 1), result('ana', 's2', 5), result('ana', 's3', 10)],
            rules({ bestStages: 2 }),
        );

        // Final: 43 × 2 = 86, more than the 65 of the 5th place.
        assert.equal(row.total, 100 + 86);
        assert.equal(row.stagesCounted, 2);
        assert.equal(row.stagesRun, 3);

        assert.deepEqual(
            row.stages.map((stage) => stage.counted),
            [true, false, true],
        );
    });

    it('leaves out people below the minimum stages', () => {
        const rows = circuitStandings(
            stages,
            [result('ana', 's1', 1), result('ana', 's2', 1), result('bea', 's1', 2)],
            rules({ minStages: 2 }),
        );

        assert.deepEqual(
            rows.map((row) => row.name),
            ['ana'],
        );
    });

    it('breaks ties by stage wins, then the final, then the best place, then the name', () => {
        const flat = rules({ doubleFinal: false, pointsTable: [10, 10, 10, 10] });

        // Same total (20): ana has a win.
        assert.deepEqual(
            circuitStandings(
                stages,
                [
                    result('bea', 's1', 2),
                    result('bea', 's2', 2),
                    result('ana', 's1', 1),
                    result('ana', 's2', 3),
                ],
                flat,
            ).map((row) => row.name),
            ['ana', 'bea'],
        );

        // Same total and wins: the better place in the final.
        assert.deepEqual(
            circuitStandings(
                stages,
                [
                    result('bea', 's1', 2),
                    result('bea', 's3', 3),
                    result('ana', 's1', 3),
                    result('ana', 's3', 2),
                ],
                flat,
            ).map((row) => row.name),
            ['ana', 'bea'],
        );

        // Same total, wins and final: the best single place.
        assert.deepEqual(
            circuitStandings(
                stages,
                [
                    result('bea', 's1', 3),
                    result('bea', 's2', 4),
                    result('ana', 's1', 4),
                    result('ana', 's2', 2),
                ],
                flat,
            ).map((row) => row.name),
            ['ana', 'bea'],
        );

        // Everything equal: by name.
        const rows = circuitStandings(
            stages,
            [
                { ...result('k2', 's1', 2), name: 'Zoe' },
                { ...result('k1', 's2', 2), name: 'Ana' },
            ],
            flat,
        );

        assert.deepEqual(
            rows.map((row) => [row.name, row.position]),
            [
                ['Ana', 1],
                ['Zoe', 2],
            ],
        );
    });

    it('keeps the best place when a person appears twice in a stage and ignores unknown stages', () => {
        const [row] = circuitStandings(
            stages,
            [result('ana', 's1', 4), result('ana', 's1', 2), result('ana', 'other', 1)],
            rules(),
        );

        assert.equal(row.total, 90);
        assert.equal(row.stagesRun, 1);
    });
});
