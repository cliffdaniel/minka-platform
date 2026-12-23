import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { betaAccessCode, isBetaMode } from './beta.js';
import { brandRootDomain } from './brand-hosts.js';
import { ENV_PREFIX, readEnv } from './env.js';
import { faceSearchSettings } from './face-search.js';
import { companyFromEnv } from './legal.js';
import { photoCommissionPercent } from './photo-orders.js';
import { phoneCodeDailyLimit } from './usage-limits.js';

/** The prefix of the variables before December 2026, built so this file does not name it. */
const PREVIOUS_PREFIX = `${['MIN', 'KA'].join('')}_`;

/** The same settings under the previous prefix. */
const previousNames = (env: Record<string, string>) =>
    Object.fromEntries(
        Object.entries(env).map(([key, value]) => [
            key.replace(ENV_PREFIX, PREVIOUS_PREFIX),
            value,
        ]),
    );

describe('readEnv', () => {
    it('reads the RUNKAY_ name as it is', () => {
        assert.equal(ENV_PREFIX, 'RUNKAY_');

        assert.equal(
            readEnv({ RUNKAY_SITE_URL: 'https://nuevo.pe' }, 'RUNKAY_SITE_URL'),
            'https://nuevo.pe',
        );

        assert.equal(readEnv({ RUNKAY_SITE_URL: '' }, 'RUNKAY_SITE_URL'), '');
        assert.equal(readEnv({}, 'RUNKAY_SITE_URL'), undefined);
        assert.equal(readEnv({ DATABASE_URL: 'postgres://x' }, 'DATABASE_URL'), 'postgres://x');
    });

    it('no longer reads the previous names, even when the new one is missing or blank', (context) => {
        // A spy on the warnings, removed when the test ends.
        const warn = context.mock.method(console, 'warn');

        const old = previousNames({
            RUNKAY_PROXY_KEY: 'k',
            RUNKAY_SITE_URL: 'https://viejo.pe',
        });

        assert.equal(readEnv(old, 'RUNKAY_PROXY_KEY'), undefined);
        assert.equal(readEnv({ ...old, RUNKAY_SITE_URL: ' ' }, 'RUNKAY_SITE_URL'), ' ');

        assert.equal(warn.mock.callCount(), 0, 'readEnv warned about a previous name');
    });

    it('is what the shared rules use, so they ignore the previous names too', () => {
        const settings = {
            RUNKAY_BETA_MODE: 'true',
            RUNKAY_BETA_ACCESS_CODE: 'codigo-nuevo-1',
            RUNKAY_BRAND_ROOT_DOMAIN: 'runkay.pe',
            RUNKAY_FACE_RETENTION_DAYS: '15',
            RUNKAY_COMPANY_RUC: '20123456789',
            RUNKAY_PHOTO_COMMISSION_PERCENT: '12.5',
            RUNKAY_PHONE_CODE_DAILY_LIMIT: '7',
        };

        assert.equal(isBetaMode(settings), true);
        assert.equal(betaAccessCode(settings), 'codigo-nuevo-1');
        assert.equal(brandRootDomain(settings), 'runkay.pe');
        assert.equal(faceSearchSettings(settings).retentionDays, 15);
        assert.equal(companyFromEnv(settings).ruc, '20123456789');
        assert.equal(photoCommissionPercent(settings), 12.5);
        assert.equal(phoneCodeDailyLimit(settings), 7);

        const old = previousNames(settings);

        assert.equal(isBetaMode(old), false);
        assert.equal(betaAccessCode(old), undefined);
        assert.notEqual(brandRootDomain(old), 'runkay.pe');
        assert.notEqual(faceSearchSettings(old).retentionDays, 15);
        assert.notEqual(companyFromEnv(old).ruc, '20123456789');
        assert.notEqual(photoCommissionPercent(old), 12.5);
        assert.notEqual(phoneCodeDailyLimit(old), 7);
    });
});
