import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
    checkComplaint,
    companyFromEnv,
    companyText,
    complaintCode,
    complaintErrorMessages,
    LEGAL_VERSION,
    legalChanges,
    legalChangesSince,
    legalConsentProblem,
    missingCompanyEnv,
    needsLegalAcceptance,
    PENDING_LEGAL_DATA,
} from './legal.js';
import type { ComplaintInput } from './legal.js';

const complaint: ComplaintInput = {
    kind: 'claim',
    fullName: '  Ana   Quispe ',
    documentType: 'dni',
    documentNumber: '12345678',
    address: 'Av. Siempre Viva 123, Lima',
    phone: '987 654 321',
    email: ' Ana@Correo.PE ',
    minor: '',
    guardianName: '',
    service: 'Inscripción a la Media Maratón',
    amount: '80,50',
    detail: 'No recibí la confirmación de mi inscripción.',
    request: 'Que revisen mi inscripción.',
};

describe('legal consent', () => {
    it('accepts only the current version and tells a missing box from an old page', () => {
        assert.equal(legalConsentProblem(LEGAL_VERSION), null);
        assert.equal(legalConsentProblem(undefined), 'missing');
        assert.equal(legalConsentProblem(''), 'missing');
        assert.equal(legalConsentProblem('2020-01-01'), 'outdated');
        assert.equal(legalConsentProblem(true), 'outdated');
    });

    it('asks every account but the super admin to accept the current version', () => {
        assert.equal(needsLegalAcceptance({ role: 'athlete', legalVersion: null }), true);
        assert.equal(needsLegalAcceptance({ role: 'organizer', legalVersion: '2020-01-01' }), true);
        assert.equal(needsLegalAcceptance({ role: 'athlete', legalVersion: LEGAL_VERSION }), false);
        assert.equal(needsLegalAcceptance({ role: 'super_admin' }), false);
    });
});

describe('what changed in the legal texts', () => {
    it('lists every version, the current one last, with points for all but the first', () => {
        const versions = Object.keys(legalChanges);

        assert.equal(versions.at(-1), LEGAL_VERSION);
        assert.deepEqual(versions, [...versions].sort());
        assert.deepEqual(legalChanges[versions[0] ?? ''], []);

        for (const version of versions.slice(1)) {
            assert.ok((legalChanges[version] ?? []).length > 0, version);
        }
    });

    it('lists the points newer than the accepted version, the newest first', () => {
        assert.deepEqual(legalChangesSince('2026-12-16'), legalChanges[LEGAL_VERSION]);

        assert.deepEqual(legalChangesSince('2026-12-06'), [
            ...(legalChanges[LEGAL_VERSION] ?? []),
            ...(legalChanges['2026-12-16'] ?? []),
        ]);
    });

    it('lists nothing for the current version, no version or a version it does not know', () => {
        assert.deepEqual(legalChangesSince(LEGAL_VERSION), []);
        assert.deepEqual(legalChangesSince(null), []);
        assert.deepEqual(legalChangesSince(undefined), []);
        assert.deepEqual(legalChangesSince(''), []);
        assert.deepEqual(legalChangesSince('2026-12-10'), []);
        assert.deepEqual(legalChangesSince('toString'), []);
    });
});

describe('company data', () => {
    it('reads the company from the environment and lists what is missing', () => {
        const company = companyFromEnv({
            RUNKAY_COMPANY_LEGAL_NAME: ' Runkay S.A.C. ',
            RUNKAY_COMPANY_RUC: '',
        });

        assert.deepEqual(company, {
            legalName: 'Runkay S.A.C.',
            ruc: null,
            address: null,
            privacyEmail: null,
        });

        assert.deepEqual(missingCompanyEnv(company), [
            'RUNKAY_COMPANY_RUC',
            'RUNKAY_COMPANY_ADDRESS',
            'RUNKAY_PRIVACY_EMAIL',
        ]);

        assert.equal(companyText(company.ruc), PENDING_LEGAL_DATA);
        assert.equal(companyText(company.legalName), 'Runkay S.A.C.');
    });
});

describe('complaints book', () => {
    it('normalizes a valid complaint', () => {
        const { errors, values } = checkComplaint(complaint);

        assert.deepEqual(errors, {});
        assert.equal(values.fullName, 'Ana Quispe');
        assert.equal(values.email, 'ana@correo.pe');
        assert.equal(values.phone, '+51987654321');
        assert.equal(values.amount, 80.5);
        assert.equal(values.minor, false);
        assert.equal(values.guardianName, null);
    });

    it('leaves the amount optional and refuses a malformed one', () => {
        assert.equal(checkComplaint({ ...complaint, amount: '' }).values.amount, null);

        assert.equal(
            checkComplaint({ ...complaint, amount: '-3' }).errors.amount,
            complaintErrorMessages.amount,
        );

        assert.equal(
            checkComplaint({ ...complaint, amount: '1.999' }).errors.amount,
            complaintErrorMessages.amount,
        );
    });

    it('refuses document types inherited from Object, like constructor', () => {
        for (const documentType of ['constructor', 'toString', '__proto__', 'hasOwnProperty']) {
            assert.equal(
                checkComplaint({ ...complaint, documentType }).errors.documentType,
                complaintErrorMessages.documentType,
                documentType,
            );
        }
    });

    it('asks a minor for the name of a parent or guardian', () => {
        assert.equal(
            checkComplaint({ ...complaint, minor: '1' }).errors.guardianName,
            complaintErrorMessages.guardianName,
        );

        const { errors, values } = checkComplaint({
            ...complaint,
            minor: '1',
            guardianName: 'Luis Quispe',
        });

        assert.deepEqual(errors, {});
        assert.equal(values.guardianName, 'Luis Quispe');
    });

    it('flags every missing field', () => {
        const empty = Object.fromEntries(
            Object.keys(complaint).map((key) => [key, '']),
        ) as unknown as ComplaintInput;

        const { errors } = checkComplaint(empty);

        assert.deepEqual(Object.keys(errors).sort(), [
            'address',
            'detail',
            'documentType',
            'email',
            'fullName',
            'kind',
            'phone',
            'request',
            'service',
        ]);
    });

    it('numbers complaints by their year in Peru', () => {
        assert.equal(complaintCode(12, '2026-05-01T10:00:00Z'), 'LR-2026-000012');
        // January 1 at 02:00 UTC is still December 31 in Peru.
        assert.equal(complaintCode(3, '2027-01-01T02:00:00Z'), 'LR-2026-000003');
    });
});
