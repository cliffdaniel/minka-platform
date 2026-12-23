import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
    BRAND_ROOT_DOMAIN_ENV,
    brandHostOf,
    brandRootDomain,
    brandRootDomainProblem,
    hostNameOf,
} from './brand-hosts.js';
import { RESERVED_BRAND_SLUGS } from './brands.js';

const env = (value?: string) => ({ [BRAND_ROOT_DOMAIN_ENV]: value });

describe('brand root domain', () => {
    it('is off without the variable (the default and the beta)', () => {
        assert.equal(brandRootDomain({}), undefined);
        assert.equal(brandRootDomain(env('')), undefined);
        assert.equal(brandRootDomain(env('   ')), undefined);
        assert.equal(brandRootDomainProblem({}), null);
    });

    it('takes a bare domain, lower case, without a trailing dot', () => {
        assert.equal(brandRootDomain(env(' Runkay.PE. ')), 'runkay.pe');
        assert.equal(brandRootDomain(env('localhost')), 'localhost');
        assert.equal(brandRootDomainProblem(env('runkay.pe')), null);
    });

    it('refuses a URL, a port, a path or a wildcard, and stays off', () => {
        for (const bad of [
            'https://runkay.pe',
            'runkay.pe:3000',
            'runkay.pe/',
            '*.runkay.pe',
            'runkay..pe',
            '-runkay.pe',
            'mín ka.pe',
        ]) {
            assert.ok(brandRootDomainProblem(env(bad))?.startsWith(BRAND_ROOT_DOMAIN_ENV), bad);
            assert.equal(brandRootDomain(env(bad)), undefined, bad);
        }
    });
});

describe('host names', () => {
    it('drops the port, the case and a trailing dot', () => {
        assert.equal(hostNameOf('Timon.Localhost:3200'), 'timon.localhost');
        assert.equal(hostNameOf('timon.runkay.pe.'), 'timon.runkay.pe');
    });

    it('gives nothing for empty values, IPv6 literals or junk', () => {
        for (const bad of [undefined, null, '', '[::1]:3000', 'a b', 'timon_x.runkay.pe']) {
            assert.equal(hostNameOf(bad), undefined, String(bad));
        }
    });
});

describe('brand hosts', () => {
    const root = 'runkay.pe';

    it('tells the root domain and www apart', () => {
        assert.deepEqual(brandHostOf('runkay.pe', root), { kind: 'root' });
        assert.deepEqual(brandHostOf('RUNKAY.pe:443', root), { kind: 'root' });
        assert.deepEqual(brandHostOf('www.runkay.pe', root), { kind: 'www' });
    });

    it('reads a brand slug from its subdomain', () => {
        assert.deepEqual(brandHostOf('timon.runkay.pe', root), { kind: 'brand', slug: 'timon' });

        assert.deepEqual(brandHostOf('peru-trail-series.runkay.pe', root), {
            kind: 'brand',
            slug: 'peru-trail-series',
        });

        assert.deepEqual(brandHostOf('timon.localhost:3200', 'localhost'), {
            kind: 'brand',
            slug: 'timon',
        });
    });

    it('refuses reserved slugs, malformed slugs and deeper subdomains', () => {
        for (const slug of RESERVED_BRAND_SLUGS.filter((reserved) => reserved !== 'www')) {
            assert.deepEqual(brandHostOf(`${slug}.runkay.pe`, root), { kind: 'refused' }, slug);
        }

        for (const host of [
            'ab.runkay.pe',
            'a--b.runkay.pe',
            'x.timon.runkay.pe',
            'www.timon.runkay.pe',
        ]) {
            assert.deepEqual(brandHostOf(host, root), { kind: 'refused' }, host);
        }
    });

    it('leaves any other host alone (preview URLs, IPs, look-alike domains)', () => {
        for (const host of [
            'runkay-beta.vercel.app',
            '127.0.0.1:3000',
            'notrunkay.pe',
            'timon.runkay.pe.evil.com',
            '[::1]:3000',
            undefined,
        ]) {
            assert.deepEqual(brandHostOf(host, root), { kind: 'outside' }, String(host));
        }
    });
});
