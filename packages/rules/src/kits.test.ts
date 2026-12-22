import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
    csvDocumentNumber,
    kitMessages,
    nextBibs,
    normalizeDeliveredTo,
    normalizeKitCode,
    normalizeRegistrationBib,
    parseBibStart,
    parseBibsCsv,
    planBibImport,
} from './kits';
import type { BibsCsvRow } from './kits';

describe('kits and bibs', () => {
    it('normalizes bibs like the photo search', () => {
        assert.equal(normalizeRegistrationBib(' #008 '), '8');
        assert.equal(normalizeRegistrationBib('a12'), 'A12');
        assert.equal(normalizeRegistrationBib('ABC'), null);
        assert.equal(normalizeRegistrationBib(null), null);
    });

    it('numbers a modality skipping the bibs already used', () => {
        assert.deepEqual(nextBibs(new Set(['2', '3', '7']), 4, 1), ['1', '4', '5', '6']);
        assert.deepEqual(nextBibs(new Set(), 2, 100), ['100', '101']);
        assert.deepEqual(nextBibs(new Set(), 0, 1), []);
    });

    it('reads the start number', () => {
        assert.equal(parseBibStart(''), 1);
        assert.equal(parseBibStart('100'), 100);
        assert.equal(parseBibStart('0'), null);
        assert.equal(parseBibStart('1e3'), null);
    });

    it('takes the code from the QR address or from what was typed', () => {
        const code = 'Ab_cd-0123456789xyzABCDEF';
        assert.equal(normalizeKitCode(code), code);
        assert.equal(
            normalizeKitCode(`http://192.168.1.20:3000/dashboard/eventos/e1/kits?codigo=${code}`),
            code,
        );
        assert.equal(normalizeKitCode('corto'), null);
        assert.equal(normalizeKitCode('%E0%A4%A' + code), null);
        assert.equal(normalizeKitCode(''), null);
    });

    it('keeps who received the kit short', () => {
        assert.equal(normalizeDeliveredTo('  Ana   Torres '), 'Ana Torres');
        assert.equal(normalizeDeliveredTo(''), null);
        assert.equal(normalizeDeliveredTo('x'.repeat(121)), false);
    });
});

describe('bibs from a CSV', () => {
    it('reads the registrants list with the Dorsal column filled, skipping empty bibs', () => {
        const csv =
            '\uFEFFParticipante;Tipo de documento;Documento;Modalidad;Dorsal\nAna Ríos;DNI;4000 0001;10K;#015\nLuis Paz;DNI;40000002;5K;\nEva Sol;DNI;;5K;20\nJuan Li;DNI;40000004;5K;15\nRoy Ma;DNI;40000005;5K;sin';
        const parsed = parseBibsCsv(csv);
        assert.ok('rows' in parsed);
        assert.deepEqual(parsed.rows, [
            { line: 2, documentNumber: '40000001', modality: '10K', bib: '15' },
            { line: 5, documentNumber: '40000004', modality: '5K', bib: '15' },
        ]);
        assert.deepEqual(
            parsed.problems.map((problem) => problem.line),
            [4, 6],
        );
    });

    it('asks for the headers and for at least one bib', () => {
        assert.deepEqual(parseBibsCsv('nombre,dorsal\nAna,1'), { error: kitMessages.csvHeader });
        assert.ok('error' in parseBibsCsv('documento,dorsal\n40000001,\n'));
    });

    const row = (
        line: number,
        documentNumber: string,
        bib: string,
        modality: string | null = null,
    ): BibsCsvRow => ({ line, documentNumber, modality, bib });
    const registration = (
        id: string,
        documentNumber: string,
        modalityName: string,
        bib: string | null = null,
    ) => ({ id, documentNumber, modalityName, bib });

    it('links by document and modality, and lets bibs move between people in the same file', () => {
        const active = [
            registration('a', '40000001', '10K', '5'),
            registration('b', '40000002', '10K', '7'),
            registration('c', '40000003', '10K'),
            registration('c2', '40000003', 'Carrera infantil'),
        ];
        const plan = planBibImport(
            [
                row(2, '40000001', '7'),
                row(3, '40000002', '5'),
                row(4, '40000003', '9', 'carrera   INFANTIL'),
            ],
            active,
        );
        assert.deepEqual(plan.problems, []);
        assert.deepEqual(
            plan.assignments.map(({ registrationId, bib }) => [registrationId, bib]),
            [
                ['a', '7'],
                ['b', '5'],
                ['c2', '9'],
            ],
        );
    });

    it('reports unknown, ambiguous, repeated and taken bibs without touching those people', () => {
        const active = [
            registration('a', '40000001', '10K', '5'),
            registration('b', '40000002', '10K'),
            registration('c', '40000003', '10K', '9'),
            registration('c2', '40000003', '5K'),
        ];
        const plan = planBibImport(
            [
                row(2, '49999999', '1'),
                row(3, '40000003', '2'),
                row(4, '40000002', '9'),
                row(5, '40000002', '3'),
                row(6, '40000001', '9', '10K'),
            ],
            active,
        );
        assert.deepEqual(plan.assignments, []);
        assert.deepEqual(
            plan.problems.map((problem) => problem.line),
            [2, 3, 4, 5, 6],
        );
    });

    it('matches documents typed with dots or without the zeros Excel drops, and skips unchanged bibs', () => {
        const active = [
            registration('a', '01234567', '10K', '3'),
            registration('b', '40000002', '10K', '8'),
        ];
        const plan = planBibImport(
            [
                row(2, csvDocumentNumber('1234567'), '4'),
                row(3, csvDocumentNumber('40.000.002'), '8'),
            ],
            active,
        );
        assert.deepEqual(plan.problems, []);
        assert.deepEqual(plan.assignments, [{ line: 2, registrationId: 'a', bib: '4' }]);
    });

    it('gives a repeated bib to the first row that has a registration', () => {
        const active = [registration('a', '40000001', '10K'), registration('b', '40000002', '10K')];
        const plan = planBibImport(
            [row(2, '49999999', '7'), row(3, '40000001', '7'), row(4, '40000002', '7')],
            active,
        );
        assert.deepEqual(plan.assignments, [{ line: 3, registrationId: 'a', bib: '7' }]);
        assert.deepEqual(
            plan.problems.map((problem) => [problem.line, problem.message]),
            [
                [2, kitMessages.csvNoMatch],
                [4, kitMessages.csvRepeated(3)],
            ],
        );
    });

    it('keeps the old bib of a discarded row occupied for the others', () => {
        // A (5) pide el 7, que tiene C y no cambia: A conserva el 5, así que B no puede tomarlo.
        const active = [
            registration('a', '1', '10K', '5'),
            registration('b', '2', '10K'),
            registration('c', '3', '10K', '7'),
        ];
        const plan = planBibImport([row(2, '1', '7'), row(3, '2', '5')], active);
        assert.deepEqual(plan.assignments, []);
        assert.deepEqual(
            plan.problems.map((problem) => problem.line),
            [2, 3],
        );
    });
});
