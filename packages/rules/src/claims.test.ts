import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { checkCompanion, companionMessages, normalizeEmail } from './claims.js';

const now = Date.parse('2026-12-16T12:00:00Z');

const andrea = {
    firstName: 'Andrea',
    lastName: 'Mendoza Rivas',
    documentType: 'dni',
    documentNumber: '45678912',
    birthDate: '1994-03-02',
    phone: '987654321',
    email: ' Andrea.Mendoza@Example.com ',
};

describe('claims', () => {
    it('accepts an adult with document, phone and email, and normalizes the email', () => {
        const { errors, values, minor } = checkCompanion(andrea, { now });

        assert.deepEqual(errors, {});
        assert.equal(minor, false);
        assert.equal(values.email, 'andrea.mendoza@example.com');
        assert.equal(values.documentNumber, '45678912');
    });

    it('sends a minor to «Personas a mi cargo»', () => {
        const { errors, minor } = checkCompanion({ ...andrea, birthDate: '2010-01-01' }, { now });

        assert.equal(minor, true);
        assert.equal(errors.birthDate, companionMessages.minor);
    });

    it('requires document, phone and an email that is not the payer’s', () => {
        const { errors } = checkCompanion(
            {
                ...andrea,
                documentType: '',
                documentNumber: '',
                phone: '',
                email: 'carlos@example.com',
            },
            { now, accountEmail: 'Carlos@example.com' },
        );

        assert.equal(errors.documentNumber, companionMessages.document);
        assert.equal(errors.phone, companionMessages.phone);
        assert.equal(errors.email, companionMessages.ownEmail);

        assert.equal(
            checkCompanion({ ...andrea, email: 'sin-arroba' }, { now }).errors.email,
            companionMessages.email,
        );
    });

    it('normalizes emails', () => {
        assert.equal(normalizeEmail(' A@B.co '), 'a@b.co');
        assert.equal(normalizeEmail('a@b'), null);
        assert.equal(normalizeEmail(undefined), null);
    });
});
