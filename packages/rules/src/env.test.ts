import assert from 'node:assert/strict';
import { beforeEach, describe, it } from 'node:test';
import { betaAccessCode, isBetaMode } from './beta';
import { brandRootDomain } from './brand-hosts';
import { ENV_PREFIX, LEGACY_ENV_PREFIX, legacyEnvName, readEnv, resetLegacyEnvWarnings } from './env';
import { faceSearchSettings } from './face-search';
import { companyFromEnv } from './legal';
import { photoCommissionPercent } from './photo-orders';
import { phoneCodeDailyLimit } from './usage-limits';

describe('readEnv', () => {
    beforeEach(() => resetLegacyEnvWarnings());

    it('maps a RUNKAY_ name to its old MINKA_ name', () => {
        assert.equal(ENV_PREFIX, 'RUNKAY_');
        assert.equal(LEGACY_ENV_PREFIX, 'MINKA_');
        assert.equal(legacyEnvName('RUNKAY_SITE_URL'), 'MINKA_SITE_URL');
        assert.equal(legacyEnvName('DATABASE_URL'), null);
        assert.equal(legacyEnvName('NEXT_PUBLIC_API_URL'), null);
    });

    it('reads the new name and ignores the old one when both are set', () => {
        const warnings: string[] = [];
        const env = { RUNKAY_SITE_URL: 'https://nuevo.pe', MINKA_SITE_URL: 'https://viejo.pe' };
        assert.equal(readEnv(env, 'RUNKAY_SITE_URL', (m) => warnings.push(m)), 'https://nuevo.pe');
        assert.deepEqual(warnings, []);
    });

    it('falls back to the old name when the new one is missing or blank, and warns once per name', () => {
        const warnings: string[] = [];
        const warn = (message: string) => warnings.push(message);
        assert.equal(readEnv({ MINKA_PROXY_KEY: 'k' }, 'RUNKAY_PROXY_KEY', warn), 'k');
        assert.equal(readEnv({ RUNKAY_PROXY_KEY: '  ', MINKA_PROXY_KEY: 'k2' }, 'RUNKAY_PROXY_KEY', warn), 'k2');
        assert.equal(readEnv({ MINKA_SITE_URL: 'https://viejo.pe' }, 'RUNKAY_SITE_URL', warn), 'https://viejo.pe');
        assert.equal(warnings.length, 2);
        assert.match(warnings[0], /^MINKA_PROXY_KEY is deprecated: rename it to RUNKAY_PROXY_KEY/);
        assert.match(warnings[1], /^MINKA_SITE_URL is deprecated: rename it to RUNKAY_SITE_URL/);
    });

    it('never puts the value in the warning', () => {
        const warnings: string[] = [];
        readEnv({ MINKA_DOWNLOAD_SECRET: 'super-secreto-123' }, 'RUNKAY_DOWNLOAD_SECRET', (m) => warnings.push(m));
        assert.equal(warnings.length, 1);
        assert.doesNotMatch(warnings[0], /super-secreto-123/);
    });

    it('returns what is there when neither name has a value', () => {
        const warn = () => assert.fail('no warning expected');
        assert.equal(readEnv({}, 'RUNKAY_SITE_URL', warn), undefined);
        assert.equal(readEnv({ RUNKAY_SITE_URL: '' }, 'RUNKAY_SITE_URL', warn), '');
        assert.equal(readEnv({ RUNKAY_SITE_URL: '', MINKA_SITE_URL: ' ' }, 'RUNKAY_SITE_URL', warn), '');
        assert.equal(readEnv({ DATABASE_URL: 'postgres://x' }, 'DATABASE_URL', warn), 'postgres://x');
    });

    it('is what the shared rules use to read their variables', () => {
        const quiet = () => undefined;
        const original = console.warn;
        console.warn = quiet;
        try {
            const env = {
                MINKA_BETA_MODE: 'true',
                MINKA_BETA_ACCESS_CODE: 'codigo-viejo-1',
                MINKA_BRAND_ROOT_DOMAIN: 'runkay.pe',
                MINKA_FACE_RETENTION_DAYS: '15',
                MINKA_COMPANY_RUC: '20123456789',
                MINKA_PHOTO_COMMISSION_PERCENT: '12.5',
                MINKA_PHONE_CODE_DAILY_LIMIT: '7',
            };
            assert.equal(isBetaMode(env), true);
            assert.equal(betaAccessCode(env), 'codigo-viejo-1');
            assert.equal(brandRootDomain(env), 'runkay.pe');
            assert.equal(faceSearchSettings(env).retentionDays, 15);
            assert.equal(companyFromEnv(env).ruc, '20123456789');
            assert.equal(photoCommissionPercent(env), 12.5);
            assert.equal(phoneCodeDailyLimit(env), 7);
        } finally {
            console.warn = original;
        }
    });
});
