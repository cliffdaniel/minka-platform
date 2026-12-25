import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
    companyFromEnv,
    companyText,
    LEGAL_VERSION,
    legalChanges,
    legalChangesSince,
    legalConsentProblem,
    missingCompanyEnv,
    needsLegalAcceptance,
    PENDING_LEGAL_DATA,
} from './legal.js';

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
        assert.deepEqual(legalChangesSince('2026-12-20'), legalChanges[LEGAL_VERSION]);

        assert.deepEqual(legalChangesSince('2026-12-06'), [
            ...(legalChanges[LEGAL_VERSION] ?? []),
            ...(legalChanges['2026-12-20'] ?? []),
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
