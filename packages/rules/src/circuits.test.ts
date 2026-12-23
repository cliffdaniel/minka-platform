import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
    circuitCategoryKey,
    circuitDocumentKey,
    circuitGroupLabel,
    suggestCircuitGroup,
} from './circuit-matching.js';
import { rankCircuitEntries } from './circuit-standings.js';
import {
    CIRCUIT_DEFAULT_RULES,
    CIRCUIT_MIN_STAGES_TO_PUBLISH,
    circuitPoints,
    circuitPointsSummary,
    circuitStageLabel,
    circuitStageStatus,
    parseCircuitFirstStageNumber,
    parseCircuitPointsTable,
    parseCircuitRules,
} from './circuits.js';
import type { CircuitRules } from './circuits.js';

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

        for (const value of [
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
        ]) {
            assert.equal(circuitDocumentKey(value), null, String(value));
        }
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
