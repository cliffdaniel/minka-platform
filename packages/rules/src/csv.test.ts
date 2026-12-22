import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { csvHeaderKey, csvSeparator, splitCsvLine } from './csv';

describe('csv', () => {
    it('picks the separator Excel used in the header', () => {
        assert.equal(csvSeparator('Documento;Modalidad;Dorsal'), ';');
        assert.equal(csvSeparator('documento,dorsal'), ',');
        assert.equal(csvSeparator('"Apellido, nombre";Dorsal;Modalidad'), ';');
    });

    it('splits quoted cells with separators and escaped quotes', () => {
        assert.deepEqual(splitCsvLine('"Ríos; Ana";40000001; "10K" ', ';'), [
            'Ríos; Ana',
            '40000001',
            '10K',
        ]);

        assert.deepEqual(splitCsvLine('"Club ""Los Andes""",,7', ','), [
            'Club "Los Andes"',
            '',
            '7',
        ]);
    });

    it('turns headers into keys without accents, case or spaces', () => {
        assert.equal(csvHeaderKey('Posición categoría'), 'posicioncategoria');
        assert.equal(csvHeaderKey(' DORSAL '), 'dorsal');
        assert.equal(csvHeaderKey('Tipo de documento'), 'tipodedocumento');
    });
});
