import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { PASSWORD_MAX_BYTES, passwordProblem } from './password';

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
