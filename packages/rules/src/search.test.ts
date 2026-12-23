import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { matchesQuery, normalizeText } from './search.js';

describe('search', () => {
    it('ignores accents and case', () => {
        assert.equal(normalizeText('  Camaná '), 'camana');
        assert.equal(matchesQuery('camana', 'Triatlón de Camaná'), true);
        assert.equal(matchesQuery('PUNO', undefined, 'Asociación Puno'), true);
    });

    it('matches everything with an empty query and nothing when no field contains it', () => {
        assert.equal(matchesQuery('', null), true);
        assert.equal(matchesQuery('cusco', 'Arequipa', null), false);
    });
});
