import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
    CIRCUIT_DEFAULT_RULES,
    CIRCUIT_MIN_STAGES_TO_PUBLISH,
    circuitCategoryKey,
    circuitGroupLabel,
    circuitPoints,
    circuitPointsSummary,
    circuitStageLabel,
    circuitStageStatus,
    circuitStandings,
    parseCircuitFirstStageNumber,
    parseCircuitPointsTable,
    parseCircuitRules,
    rankCircuitEntries,
    suggestCircuitGroup,
    circuitDocumentKey,
} from './circuits';
import type { CircuitRules, CircuitStandingsResult } from './circuits';

const stages = [
    { stageId: 's1', final: false },
    { stageId: 's2', final: false },
    { stageId: 's3', final: true },
];

const result = (
    personKey: string,
    stageId: string,
    position: number,
    name = personKey,
): CircuitStandingsResult => ({
    personKey,
    name,
    stageId,
    position,
});

const rules = (changes: Partial<CircuitRules> = {}): CircuitRules => ({
    ...CIRCUIT_DEFAULT_RULES,
    ...changes,
});

describe('circuit points table', () => {
    it('gives the default points for the first ten places', () => {
        assert.deepEqual(
            Array.from({ length: 10 }, (_, index) => circuitPoints(index + 1)),
            [100, 90, 80, 72, 65, 59, 54, 50, 46, 43],
        );
    });

    it('takes 2 points per place after the 10th, never below 1 for a finisher', () => {
        assert.equal(circuitPoints(11), 41);
        assert.equal(circuitPoints(12), 39);
        assert.equal(circuitPoints(31), 1);
        assert.equal(circuitPoints(32), 1);
        assert.equal(circuitPoints(500), 1);
        assert.equal(circuitPoints(0), 0);
        assert.equal(circuitPoints(1.5), 0);
    });

    it('extends a custom table the same way', () => {
        assert.equal(circuitPoints(1, [10, 6, 4]), 10);
        assert.equal(circuitPoints(4, [10, 6, 4]), 2);
        assert.equal(circuitPoints(9, [10, 6, 4]), 1);
    });

    it('reads a points table from text or a list', () => {
        assert.deepEqual(parseCircuitPointsTable('100, 80 60'), [100, 80, 60]);
        assert.deepEqual(parseCircuitPointsTable([50, 50, 40]), [50, 50, 40]);
        assert.equal(parseCircuitPointsTable(''), null);
        assert.equal(parseCircuitPointsTable(null), null);
        assert.equal(parseCircuitPointsTable([]), null);
        assert.equal(parseCircuitPointsTable('60, 80'), 'invalid');
        assert.equal(parseCircuitPointsTable('100, 0'), 'invalid');
        assert.equal(parseCircuitPointsTable('100, 9.5'), 'invalid');
        assert.equal(parseCircuitPointsTable('1001'), 'invalid');
        assert.equal(parseCircuitPointsTable(Array.from({ length: 51 }, () => 1)), 'invalid');
        assert.equal(parseCircuitPointsTable({}), 'invalid');
    });

    it('validates the rules and keeps what is not changed', () => {
        assert.deepEqual(parseCircuitRules({ bestStages: '3', minStages: 2 }), {
            rules: rules({ bestStages: 3, minStages: 2 }),
        });
        assert.deepEqual(parseCircuitRules({ bestStages: '' }, rules({ bestStages: 2 })), {
            rules: rules(),
        });
        assert.equal('error' in parseCircuitRules({ bestStages: 0 }), true);
        assert.equal('error' in parseCircuitRules({ minStages: null }), true);
        assert.equal('error' in parseCircuitRules({ minStages: 21 }), true);
        assert.equal('error' in parseCircuitRules({ doubleFinal: 'yes' }), true);
        assert.equal('error' in parseCircuitRules({ pointsTable: '10, 20' }), true);
    });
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
            [result('k2', 's1', 2, 'Zoe'), result('k1', 's2', 2, 'Ana')],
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

describe('circuit helpers', () => {
    it('ranks a stage group by official position, then by time', () => {
        const entries = [
            { id: 'a', position: 2, timeMs: 100 },
            { id: 'b', position: null, timeMs: 90 },
            { id: 'c', position: 1, timeMs: 120 },
        ];
        assert.deepEqual(
            rankCircuitEntries(entries).map((entry) => [entry.id, entry.rank]),
            [
                ['c', 1],
                ['a', 2],
                ['b', 3],
            ],
        );
        assert.deepEqual(
            rankCircuitEntries(entries, true).map((entry) => entry.id),
            ['b', 'a', 'c'],
        );
    });

    it('suggests the group whose label names the modality and category', () => {
        const groups = [
            { id: 'g24', label: '24K · General' },
            { id: 'g24d', label: '24K · Damas 30-39' },
            { id: 'g12', label: '12K · General' },
            { id: 'kids', label: '2K Kids' },
        ];
        assert.equal(suggestCircuitGroup('24K', null, groups), 'g24');
        assert.equal(suggestCircuitGroup('24 km', null, groups), 'g24');
        assert.equal(suggestCircuitGroup('24K', 'damas 30-39', groups), 'g24d');
        assert.equal(suggestCircuitGroup('24K', 'Varones 30-39', groups), null);
        assert.equal(suggestCircuitGroup('2K Kids', null, groups), 'kids');
        assert.equal(suggestCircuitGroup('42K', null, groups), null);
    });

    it('never suggests a group of another known distance because one label contains the other', () => {
        const groups = [
            { id: 'g1', label: '1K · General' },
            { id: 'g21', label: '21K · General' },
        ];
        assert.equal(suggestCircuitGroup('21K', null, [groups[0]]), null);
        assert.equal(suggestCircuitGroup('21K', null, groups), 'g21');
        assert.equal(suggestCircuitGroup('Trail 21K', null, [{ id: 't', label: 'Trail' }]), 't');
    });

    it('only takes documents that look like real IDs as a runner key', () => {
        assert.equal(circuitDocumentKey(' 4567 8912 '), '45678912');
        assert.equal(circuitDocumentKey('ab-123.456'), 'AB123456');
        [
            '',
            '-',
            '0',
            'S/D',
            'SD',
            'N/A',
            '12345',
            'ABCDEFG',
            '000000',
            '11111111',
            null,
            undefined,
        ].forEach((value) => assert.equal(circuitDocumentKey(value), null, String(value)));
    });

    it('labels groups, stages and their status', () => {
        assert.equal(circuitGroupLabel('24K', null), '24K · General');
        assert.equal(circuitGroupLabel('24K', 'Damas 30-39'), '24K · Damas 30-39');
        assert.equal(
            circuitStageLabel(2, 'Perú Trail Series 2025-2026'),
            'Fecha 2 de Perú Trail Series 2025-2026',
        );
        const now = new Date('2026-12-19T12:00:00Z');
        assert.equal(circuitStageStatus('2026-04-24T10:00:00Z', now), 'done');
        assert.equal(circuitStageStatus('2027-01-17T10:00:00Z', now), 'upcoming');
        assert.equal(circuitCategoryKey('  Damas  30-39 '), 'damas 30-39');
        assert.equal(circuitCategoryKey(null), '');
        assert.equal(CIRCUIT_MIN_STAGES_TO_PUBLISH, 2);
        assert.equal(parseCircuitFirstStageNumber('2'), 2);
        assert.equal(parseCircuitFirstStageNumber(1), 1);
        assert.equal(parseCircuitFirstStageNumber(''), 'invalid');
        assert.equal(parseCircuitFirstStageNumber(0), 'invalid');
    });

    it('explains how the points are counted', () => {
        const lines = circuitPointsSummary(rules({ bestStages: 3, minStages: 2 }), true);
        assert.match(lines[0], /100 puntos/);
        assert.ok(lines.includes('La fecha final vale el doble.'));
        assert.ok(lines.some((line) => line.includes('3 mejores fechas')));
        assert.ok(lines.some((line) => line.includes('al menos 2 fechas')));
        assert.ok(!circuitPointsSummary(rules(), false).includes('La fecha final vale el doble.'));
    });
});
