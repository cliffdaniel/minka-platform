import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
    canAddSponsor,
    isSponsorLogoType,
    isSponsorOrder,
    isSponsorTier,
    normalizeSponsorUrl,
    sortSponsors,
    SPONSOR_MAX_PER_EVENT,
    SPONSOR_NAME_MAX,
    SPONSOR_TIERS,
    SPONSOR_URL_MAX,
    sponsorKey,
    sponsorMessages,
    sponsorNameProblem,
    sponsorsByTier,
    sponsorTierLabels,
    sponsorUrlProblem,
    uniqueSponsors,
} from './sponsors.js';
import type { SponsorTier } from './sponsors.js';

const sponsor = (name: string, tier: SponsorTier, position: number) => ({ name, tier, position });

describe('sponsor tiers', () => {
    it('has the three tiers with their Spanish labels, principal first', () => {
        assert.deepEqual([...SPONSOR_TIERS], ['principal', 'official', 'collaborator']);
        assert.equal(sponsorTierLabels.principal, 'Auspiciador principal');
        assert.equal(sponsorTierLabels.official, 'Auspiciador oficial');
        assert.equal(sponsorTierLabels.collaborator, 'Colaborador');
        assert.ok(isSponsorTier('official'));
        assert.ok(!isSponsorTier('gold'));
        assert.ok(!isSponsorTier(undefined));
    });

    it('sorts by tier and then by the organizer order', () => {
        const sorted = sortSponsors([
            sponsor('C', 'collaborator', 0),
            sponsor('B', 'official', 1),
            sponsor('A2', 'principal', 2),
            sponsor('A1', 'principal', 0),
            sponsor('B0', 'official', 0),
        ]);

        assert.deepEqual(
            sorted.map((item) => item.name),
            ['A1', 'A2', 'B0', 'B', 'C'],
        );
    });

    it('groups by tier and leaves empty tiers out', () => {
        const groups = sponsorsByTier([
            sponsor('C', 'collaborator', 1),
            sponsor('A', 'principal', 0),
        ]);

        assert.deepEqual(
            groups.map((group) => group.tier),
            ['principal', 'collaborator'],
        );
    });
});

describe('sponsor limits', () => {
    it('allows up to 30 sponsors per event', () => {
        assert.equal(SPONSOR_MAX_PER_EVENT, 30);
        assert.ok(canAddSponsor(0));
        assert.ok(canAddSponsor(29));
        assert.ok(!canAddSponsor(30));
        assert.ok(!canAddSponsor(31));
        assert.match(sponsorMessages.limit, /30 auspiciadores/);
    });

    it('requires a name up to the maximum', () => {
        assert.equal(sponsorNameProblem('Agua Andina'), null);
        assert.equal(sponsorNameProblem('   '), sponsorMessages.name);
        assert.equal(sponsorNameProblem('x'.repeat(SPONSOR_NAME_MAX)), null);
        assert.equal(sponsorNameProblem('x'.repeat(SPONSOR_NAME_MAX + 1)), sponsorMessages.name);
    });

    it('accepts PNG, JPEG and SVG logos only', () => {
        assert.ok(isSponsorLogoType('image/png'));
        assert.ok(isSponsorLogoType('image/jpeg'));
        assert.ok(isSponsorLogoType('image/svg+xml'));
        assert.ok(!isSponsorLogoType('image/gif'));
        assert.ok(!isSponsorLogoType('text/html'));
    });

    it('accepts an order only with every sponsor once', () => {
        assert.ok(isSponsorOrder(['b', 'a', 'c'], ['a', 'b', 'c']));
        assert.ok(!isSponsorOrder(['a', 'b'], ['a', 'b', 'c']));
        assert.ok(!isSponsorOrder(['a', 'a', 'b'], ['a', 'b', 'c']));
        assert.ok(!isSponsorOrder(['a', 'b', 'x'], ['a', 'b', 'c']));
    });
});

describe('sponsor links', () => {
    it('keeps https addresses and adds https:// when the protocol is missing', () => {
        assert.equal(
            normalizeSponsorUrl('https://Agua-Andina.pe/promo?x=1'),
            'https://agua-andina.pe/promo?x=1',
        );

        assert.equal(normalizeSponsorUrl('aguaandina.pe'), 'https://aguaandina.pe');

        assert.equal(
            normalizeSponsorUrl(' https://www.ejemplo.com.pe:8443/a#b '),
            'https://www.ejemplo.com.pe:8443/a#b',
        );
    });

    it('reads host:port without a protocol as an address, not as a protocol', () => {
        assert.equal(
            normalizeSponsorUrl('auspiciador.pe:8443/promo'),
            'https://auspiciador.pe:8443/promo',
        );

        assert.equal(normalizeSponsorUrl('auspiciador.pe:8443'), 'https://auspiciador.pe:8443');

        assert.equal(
            normalizeSponsorUrl('Auspiciador.pe:443?x=1'),
            'https://auspiciador.pe:443?x=1',
        );

        // Still refused: a real protocol, or a "host" without a domain.
        assert.equal(normalizeSponsorUrl('javascript:1'), null);
        assert.equal(normalizeSponsorUrl('mailto:hola@auspiciador.pe'), null);
    });

    it('accepts international and punycode hosts', () => {
        assert.equal(normalizeSponsorUrl('https://www.ñandú.pe'), 'https://www.ñandú.pe');
        assert.equal(normalizeSponsorUrl('WWW.ÑANDÚ.PE/tienda'), 'https://www.ñandú.pe/tienda');
        // The same host typed with a combining accent is stored composed.
        assert.equal(normalizeSponsorUrl('https://n\u0303andu\u0301.pe'), 'https://ñandú.pe');
        assert.equal(normalizeSponsorUrl('https://xn--and-6ma2c.pe'), 'https://xn--and-6ma2c.pe');
        assert.equal(normalizeSponsorUrl('https://例え.テスト'), 'https://例え.テスト');
    });

    it('never returns an address longer than the column', () => {
        // 300 characters without the protocol: valid input length, but 308 once https:// is added.
        const long = `auspiciador.pe/${'a'.repeat(SPONSOR_URL_MAX - 'auspiciador.pe/'.length)}`;

        assert.equal(long.length, SPONSOR_URL_MAX);
        assert.equal(normalizeSponsorUrl(long), null);
        assert.equal(sponsorUrlProblem(long), sponsorMessages.url);
        const fits = `auspiciador.pe/${'a'.repeat(SPONSOR_URL_MAX - 'https://auspiciador.pe/'.length)}`;

        assert.equal(normalizeSponsorUrl(fits)?.length, SPONSOR_URL_MAX);
    });

    it('refuses anything that is not https', () => {
        for (const value of [
            'http://aguaandina.pe',
            'javascript:alert(1)',
            'JAVASCRIPT:alert(1)',
            'data:text/html,<script>alert(1)</script>',
            'ftp://aguaandina.pe',
            '//evil.example',
            'https://user:pass@evil.example',
            'https://evil.example@aguaandina.pe',
            'https://localhost',
            'https://127.0.0.1',
            'https://agua andina.pe',
            'https://aguaandina.pe/"onmouseover="x',
            'https://aguaandina.pe/<script>',
            'https://aguaandina.pe\\@evil.example',
            'https://aguaandina.pe/\u0000',
            `https://${'a'.repeat(300)}.pe`,
            'https://aguaandina.pe/\u202Egnp.exe',
            'https://agua\u200Bandina.pe',
            'https://aguaandina.p3',
            'https://-agua.pe',
            'https://agua..pe',
        ]) {
            assert.equal(normalizeSponsorUrl(value), null, value);
        }
    });

    it('says what is wrong with an optional link', () => {
        assert.equal(sponsorUrlProblem(''), null);
        assert.equal(sponsorUrlProblem(null), null);
        assert.equal(sponsorUrlProblem('https://aguaandina.pe'), null);
        assert.equal(sponsorUrlProblem('http://aguaandina.pe'), sponsorMessages.url);
    });
});

describe('sponsors across events', () => {
    it('matches names without case, accents or symbols', () => {
        assert.equal(sponsorKey('Café Ñandú S.A.C.'), sponsorKey('cafe nandu sac'));
    });

    it('keeps names in other scripts or only with symbols apart', () => {
        assert.notEqual(sponsorKey('日本茶'), sponsorKey('中国茶'));
        assert.notEqual(sponsorKey('★★★'), sponsorKey('♥♥'));
        assert.notEqual(sponsorKey('🏃'), '');
        assert.equal(sponsorKey('Агуа Анд'), sponsorKey('агуа-анд'));

        const list = uniqueSponsors([
            sponsor('★★★', 'official', 0),
            sponsor('♥♥', 'official', 1),
            sponsor('日本茶', 'collaborator', 2),
            sponsor('中国茶', 'collaborator', 3),
            sponsor('★★★', 'principal', 4),
        ]);

        assert.deepEqual(
            list.map((item) => [item.name, item.tier]),
            [
                ['★★★', 'principal'],
                ['♥♥', 'official'],
                ['日本茶', 'collaborator'],
                ['中国茶', 'collaborator'],
            ],
        );
    });

    it('removes repeats keeping the highest tier and the most recent event', () => {
        const list = uniqueSponsors([
            // Most recent event first.
            { ...sponsor('Agua Andina', 'official', 0), event: 'new' },
            { ...sponsor('Pan del Valle', 'collaborator', 1), event: 'new' },
            { ...sponsor('agua andina', 'principal', 0), event: 'old' },
            { ...sponsor('Pan del Valle', 'collaborator', 0), event: 'old' },
            { ...sponsor('Ruta Sur', 'principal', 1), event: 'old' },
        ]);

        assert.deepEqual(
            list.map((item) => [item.name, item.tier, item.event]),
            [
                ['agua andina', 'principal', 'old'],
                ['Ruta Sur', 'principal', 'old'],
                ['Pan del Valle', 'collaborator', 'new'],
            ],
        );
    });

    it('stops at the limit', () => {
        const many = Array.from({ length: 40 }, (_, index) =>
            sponsor(`S${index}`, 'official', index),
        );

        assert.equal(uniqueSponsors(many).length, SPONSOR_MAX_PER_EVENT);
        assert.equal(uniqueSponsors(many, 5).length, 5);
    });
});
