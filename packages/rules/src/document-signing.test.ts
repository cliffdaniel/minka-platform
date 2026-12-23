import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
    deviceSummary,
    formatVerificationCode,
    guardianSignatureLabel,
    isDocumentSignerKind,
    limaDateTime,
    maskEmail,
    normalizeVerificationCode,
    registrationNeedsDocument,
    signerInitials,
    signerRoleFor,
} from './document-signing.js';

describe('document signing', () => {
    it('asks adults, guardians of minors or both, as the organizer chose', () => {
        assert.equal(registrationNeedsDocument('adults', false), true);
        assert.equal(registrationNeedsDocument('adults', true), false);
        assert.equal(registrationNeedsDocument('guardians', true), true);
        assert.equal(registrationNeedsDocument('guardians', false), false);
        assert.equal(registrationNeedsDocument('both', true), true);
        assert.equal(registrationNeedsDocument('both', false), true);
        assert.equal(signerRoleFor(true), 'guardian');
        assert.equal(signerRoleFor(false), 'participant');
        assert.equal(isDocumentSignerKind('both'), true);
        assert.equal(isDocumentSignerKind('everyone'), false);

        assert.equal(
            guardianSignatureLabel('Mateo Mendoza'),
            'Firmo como apoderado de Mateo Mendoza',
        );
    });

    it('masks the email and keeps only initials for the public page', () => {
        assert.equal(maskEmail('jdaniel@gmail.com'), 'j•••@gmail.com');
        assert.equal(maskEmail('sin-arroba'), '•••');
        assert.equal(signerInitials('  maría luisa Quispe  '), 'M. L. Q.');
    });

    it('reads a verification code typed with spaces, dashes or lowercase', () => {
        assert.equal(normalizeVerificationCode('abcde-23456'), 'ABCDE23456');
        assert.equal(normalizeVerificationCode(' ABCDE 23456 '), 'ABCDE23456');
        assert.equal(normalizeVerificationCode('ABCDE2345O'), null);
        assert.equal(normalizeVerificationCode('ABC'), null);
        assert.equal(formatVerificationCode('ABCDE23456'), 'ABCDE-23456');
    });

    it('writes the Lima date and time the same everywhere', () => {
        assert.equal(limaDateTime('2026-12-17T14:11:00Z'), '17 dic. 2026, 9:11 a. m.');
        assert.equal(limaDateTime(new Date('2026-12-17T17:05:00Z')), '17 dic. 2026, 12:05 p. m.');
        assert.equal(limaDateTime('2027-01-01T04:30:00Z'), '31 dic. 2026, 11:30 p. m.');
    });

    it('sums up the device without keeping the whole user agent', () => {
        assert.equal(
            deviceSummary(
                'Mozilla/5.0 (Linux; Android 14; SM-A546E) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36',
            ),
            'Chrome en Android',
        );

        assert.equal(
            deviceSummary(
                'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1',
            ),
            'Safari en iOS',
        );

        assert.equal(deviceSummary('RunkayApp (Android 14)'), 'App de Runkay en Android');
        assert.equal(deviceSummary('RunkayApp (iPhone; iOS 18.1)'), 'App de Runkay en iOS');
        assert.equal(deviceSummary(undefined), 'Desconocido');
    });
});
