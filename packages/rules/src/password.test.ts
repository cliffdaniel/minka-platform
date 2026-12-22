import assert from 'node:assert/strict';
import { describe, it, test } from 'node:test';

import { PASSWORD_MAX_BYTES, passwordProblem, passwordStrength } from './password';

describe('password rule', () => {
    it('asks for at least 12 characters, counted as characters and not UTF-16 units', () => {
        assert.equal(passwordProblem('doce-letras!'), null);
        assert.match(passwordProblem('corta') ?? '', /al menos 12/);
        // Seis emojis son 12 unidades UTF-16 pero solo 6 caracteres.
        assert.match(passwordProblem('🏃🚴🏊🏃🚴🏊') ?? '', /al menos 12/);
    });

    it('limits the password to 72 UTF-8 bytes, the part bcrypt uses', () => {
        assert.equal(passwordProblem('a'.repeat(PASSWORD_MAX_BYTES)), null);
        assert.match(passwordProblem('a'.repeat(PASSWORD_MAX_BYTES + 1)) ?? '', /demasiado larga/);
        // 60 caracteres con tilde: 60 unidades UTF-16 pero 120 bytes.
        assert.match(passwordProblem('á'.repeat(60)) ?? '', /demasiado larga/);
    });
});

test('la barra de seguridad mide la regla real del registro', () => {
    assert.deepEqual(passwordStrength(''), { level: 0, hint: 'Usa al menos 12 caracteres.' });
    assert.equal(passwordStrength('abc').level, 1);
    assert.match(passwordStrength('abc').hint, /^Muy corta: usa al menos 12 caracteres\.$/);
    assert.equal(passwordStrength('abcdef').level, 2);
    assert.equal(passwordStrength('abcdefgh').hint, 'Casi lista: usa al menos 12 caracteres.');
    assert.equal(passwordStrength('abcdefghijkl').level, 3);
    assert.equal(passwordStrength('ñandú-correcaminos').level, 3);
    // Demasiado larga en bytes: vuelve al primer tramo con el mensaje de la regla.
    const long = 'á'.repeat(40);

    assert.deepEqual(passwordStrength(long), { level: 1, hint: passwordProblem(long) });
});
