import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
    csvDocumentNumber,
    kitMessages,
    nextBibs,
    normalizeDeliveredTo,
    normalizeKitCode,
    normalizeRegistrationBib,
    parseBibsCsv,
    parseBibStart,
    planBibImport,
} from './kits.js';
import type { BibsCsvRow } from './kits.js';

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

    const row = ({
        line,
        documentNumber,
        bib,
        modality = null,
    }: Omit<BibsCsvRow, 'modality'> & { modality?: string | null }): BibsCsvRow => ({
        line,
        documentNumber,
        modality,
        bib,
    });

    const registration = ({
        id,
        documentNumber,
        modalityName,
        bib = null,
    }: {
        id: string;
        documentNumber: string;
        modalityName: string;
        bib?: string | null;
    }) => ({ id, documentNumber, modalityName, bib });

    it('links by document and modality, and lets bibs move between people in the same file', () => {
        const active = [
            registration({ id: 'a', documentNumber: '40000001', modalityName: '10K', bib: '5' }),
            registration({ id: 'b', documentNumber: '40000002', modalityName: '10K', bib: '7' }),
            registration({ id: 'c', documentNumber: '40000003', modalityName: '10K' }),
            registration({
                id: 'c2',
                documentNumber: '40000003',
                modalityName: 'Carrera infantil',
            }),
        ];

        const plan = planBibImport(
            [
                row({ line: 2, documentNumber: '40000001', bib: '7' }),
                row({ line: 3, documentNumber: '40000002', bib: '5' }),
                row({
                    line: 4,
                    documentNumber: '40000003',
                    bib: '9',
                    modality: 'carrera   INFANTIL',
                }),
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
            registration({ id: 'a', documentNumber: '40000001', modalityName: '10K', bib: '5' }),
            registration({ id: 'b', documentNumber: '40000002', modalityName: '10K' }),
            registration({ id: 'c', documentNumber: '40000003', modalityName: '10K', bib: '9' }),
            registration({ id: 'c2', documentNumber: '40000003', modalityName: '5K' }),
        ];

        const plan = planBibImport(
            [
                row({ line: 2, documentNumber: '49999999', bib: '1' }),
                row({ line: 3, documentNumber: '40000003', bib: '2' }),
                row({ line: 4, documentNumber: '40000002', bib: '9' }),
                row({ line: 5, documentNumber: '40000002', bib: '3' }),
                row({ line: 6, documentNumber: '40000001', bib: '9', modality: '10K' }),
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
            registration({ id: 'a', documentNumber: '01234567', modalityName: '10K', bib: '3' }),
            registration({ id: 'b', documentNumber: '40000002', modalityName: '10K', bib: '8' }),
        ];

        const plan = planBibImport(
            [
                row({ line: 2, documentNumber: csvDocumentNumber('1234567'), bib: '4' }),
                row({ line: 3, documentNumber: csvDocumentNumber('40.000.002'), bib: '8' }),
            ],
            active,
        );

        assert.deepEqual(plan.problems, []);
        assert.deepEqual(plan.assignments, [{ line: 2, registrationId: 'a', bib: '4' }]);
    });

    it('gives a repeated bib to the first row that has a registration', () => {
        const active = [
            registration({ id: 'a', documentNumber: '40000001', modalityName: '10K' }),
            registration({ id: 'b', documentNumber: '40000002', modalityName: '10K' }),
        ];

        const plan = planBibImport(
            [
                row({ line: 2, documentNumber: '49999999', bib: '7' }),
                row({ line: 3, documentNumber: '40000001', bib: '7' }),
                row({ line: 4, documentNumber: '40000002', bib: '7' }),
            ],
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
        // A (5) asks for 7, which C has and does not change: A keeps 5, so B cannot take it.
        const active = [
            registration({ id: 'a', documentNumber: '1', modalityName: '10K', bib: '5' }),
            registration({ id: 'b', documentNumber: '2', modalityName: '10K' }),
            registration({ id: 'c', documentNumber: '3', modalityName: '10K', bib: '7' }),
        ];

        const plan = planBibImport(
            [
                row({ line: 2, documentNumber: '1', bib: '7' }),
                row({ line: 3, documentNumber: '2', bib: '5' }),
            ],
            active,
        );

        assert.deepEqual(plan.assignments, []);

        assert.deepEqual(
            plan.problems.map((problem) => problem.line),
            [2, 3],
        );
    });
});
