import assert from 'node:assert/strict';
import { describe, it, test } from 'node:test';

import { PASSWORD_MAX_BYTES, passwordProblem, passwordStrength } from './password.js';

describe('password rule', () => {
    it('asks for at least 12 characters, counted as characters and not UTF-16 units', () => {
        assert.equal(passwordProblem('doce-letras!'), null);
        assert.match(passwordProblem('corta') ?? '', /al menos 12/);
        // Six emojis are 12 UTF-16 units but only 6 characters.
        assert.match(passwordProblem('🏃🚴🏊🏃🚴🏊') ?? '', /al menos 12/);
    });

    it('limits the password to 72 UTF-8 bytes, the part bcrypt uses', () => {
        assert.equal(passwordProblem('a'.repeat(PASSWORD_MAX_BYTES)), null);
        assert.match(passwordProblem('a'.repeat(PASSWORD_MAX_BYTES + 1)) ?? '', /demasiado larga/);
        // 60 accented characters: 60 UTF-16 units but 120 bytes.
        assert.match(passwordProblem('á'.repeat(60)) ?? '', /demasiado larga/);
    });
});

test('the strength bar measures the real sign-up rule', () => {
    assert.deepEqual(passwordStrength(''), { level: 0, hint: 'Usa al menos 12 caracteres.' });
    assert.equal(passwordStrength('abc').level, 1);
    assert.match(passwordStrength('abc').hint, /^Muy corta: usa al menos 12 caracteres\.$/);
    assert.equal(passwordStrength('abcdef').level, 2);
    assert.equal(passwordStrength('abcdefgh').hint, 'Casi lista: usa al menos 12 caracteres.');
    assert.equal(passwordStrength('abcdefghijkl').level, 3);
    assert.equal(passwordStrength('ñandú-correcaminos').level, 3);
    // Too long in bytes: it goes back to the first step, with the rule's message.
    const long = 'á'.repeat(40);

    assert.deepEqual(passwordStrength(long), { level: 1, hint: passwordProblem(long) });
});
