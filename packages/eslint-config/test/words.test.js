import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { hasNonAscii, nameWords, spanishWordsOf } from '../plugin/words.js';

describe('nameWords', () => {
    it('splits camelCase, PascalCase, acronyms and separators', () => {
        assert.deepEqual(nameWords('EventoCard.tsx'), ['evento', 'card', 'tsx']);
        assert.deepEqual(nameWords('MAX_CUPOS'), ['max', 'cupos']);
        assert.deepEqual(nameWords('parseHTTPResponse'), ['parse', 'http', 'response']);
        assert.deepEqual(nameWords('kit-pickup'), ['kit', 'pickup']);
    });
});

describe('spanishWordsOf', () => {
    it('finds the Spanish words of a name', () => {
        assert.deepEqual(spanishWordsOf('nombreEvento'), ['nombre', 'evento']);
    });

    it('leaves out words that are English too', () => {
        assert.deepEqual(spanishWordsOf('demoPlanTotal'), []);
    });
});

describe('hasNonAscii', () => {
    it('detects accents and «ñ»', () => {
        assert.equal(hasNonAscii('año'), true);
        assert.equal(hasNonAscii('year'), false);
    });
});
