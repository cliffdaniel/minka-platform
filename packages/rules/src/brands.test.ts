import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
    BRAND_ACCENTS,
    BRAND_MAX_PER_ORGANIZER,
    BRAND_SLUG_MAX,
    brandMessages,
    brandSlugFromName,
    brandSlugPrefix,
    brandSlugProblem,
    canAddBrand,
    fitBrandDescription,
    isBrandAccent,
    isBrandStatus,
    isReservedBrandSlug,
    normalizeWebsite,
    RESERVED_BRAND_SLUGS,
    uniqueBrandSlug,
} from './brands.js';

describe('brand slugs', () => {
    it('derives the slug from the name without accents, symbols or case', () => {
        assert.equal(brandSlugFromName('Timón'), 'timon');
        assert.equal(brandSlugFromName('  Club Deportivo Ñandú  '), 'club-deportivo-nandu');
        assert.equal(brandSlugFromName('Run & Fun 2026!'), 'run-y-fun-2026');
        assert.equal(brandSlugFromName('---'), '');
    });

    it('cuts long names at the maximum without a trailing hyphen', () => {
        const slug = brandSlugFromName('Asociación de Corredores de Montaña del Sur del Perú');

        assert.ok(slug.length <= BRAND_SLUG_MAX);
        assert.ok(!slug.endsWith('-'));
    });

    it('accepts lower case letters, numbers and inner hyphens only', () => {
        assert.equal(brandSlugProblem('timon'), null);
        assert.equal(brandSlugProblem('peru-trail-series'), null);
        assert.equal(brandSlugProblem('x10'), null);

        for (const bad of [
            'ab',
            'Timon',
            '-timon',
            'timon-',
            'tim on',
            'timón',
            'a--b',
            'a'.repeat(BRAND_SLUG_MAX + 1),
        ]) {
            assert.equal(brandSlugProblem(bad), brandMessages.slugFormat, bad);
        }
    });

    it('refuses reserved slugs, including the ones for future subdomains', () => {
        for (const slug of [
            'www',
            'api',
            'admin',
            'app',
            'beta',
            'mail',
            'static',
            'media',
            'marcas',
            'eventos',
            'dashboard',
            'cdn',
            'assets',
            'staging',
            'dev',
            'test',
            'help',
            'soporte',
            'status',
            'runkay',
            'manage',
            'design',
            'storybook',
        ]) {
            assert.ok(RESERVED_BRAND_SLUGS.includes(slug), slug);
            assert.equal(brandSlugProblem(slug), brandMessages.slugReserved, slug);
        }

        assert.ok(isReservedBrandSlug('API'));
        assert.ok(!isReservedBrandSlug('timon'));
    });

    it('picks a free slug: the name, then -2, -3, never a reserved one', () => {
        assert.equal(uniqueBrandSlug('Timón', new Set()), 'timon');
        assert.equal(uniqueBrandSlug('Timón', new Set(['timon'])), 'timon-2');
        assert.equal(uniqueBrandSlug('Timón', new Set(['timon', 'timon-2'])), 'timon-3');
        assert.equal(uniqueBrandSlug('Admin', new Set()), 'admin-2');
        assert.equal(uniqueBrandSlug('!!', new Set()), 'mi-marca');
        assert.equal(uniqueBrandSlug('Yo', new Set()), 'yo-marca');
        const long = 'Asociación de Corredores de Montaña del Sur del Perú';
        const first = uniqueBrandSlug(long, new Set());
        const second = uniqueBrandSlug(long, new Set([first]));

        assert.notEqual(first, second);
        assert.ok(second.length <= BRAND_SLUG_MAX && second.endsWith('-2'));
    });
});

describe('brand limits and choices', () => {
    it('allows at most five brands per organizer', () => {
        assert.equal(BRAND_MAX_PER_ORGANIZER, 5);
        assert.ok(canAddBrand(0));
        assert.ok(canAddBrand(4));
        assert.ok(!canAddBrand(5));
        assert.ok(!canAddBrand(6));
    });

    it('accepts only the accents of the list and the two statuses', () => {
        assert.deepEqual([...BRAND_ACCENTS], ['brand', 'sky', 'sun', 'coral', 'violet', 'mint']);
        assert.ok(isBrandAccent('coral'));
        assert.ok(!isBrandAccent('#ff0000'));
        assert.ok(!isBrandAccent('red'));
        assert.ok(isBrandStatus('hidden'));
        assert.ok(!isBrandStatus('deleted'));
    });
});

describe('normalizeWebsite', () => {
    it('adds https:// and lowers the host', () => {
        assert.equal(normalizeWebsite('Timon.pe'), 'https://timon.pe');

        assert.equal(
            normalizeWebsite('https://WWW.Timon.pe/eventos?x=1'),
            'https://www.timon.pe/eventos?x=1',
        );

        assert.equal(normalizeWebsite('http://club.org.pe'), 'http://club.org.pe');
    });

    it('refuses what is not a web address', () => {
        for (const bad of [
            '',
            'timon',
            'javascript:alert(1)',
            'ftp://timon.pe',
            'https://timon .pe',
            'https://user@timon.pe',
            'mailto:a@b.pe',
        ]) {
            assert.equal(normalizeWebsite(bad), null, bad);
        }
    });
});

describe('brand slug prefix', () => {
    it('covers every candidate of uniqueBrandSlug, also cut or suffixed ones', () => {
        const long = 'Circuito de Carreras de Montaña del Sur Andino Peruano';
        const taken = new Set<string>();

        for (let index = 0; index < 12; index += 1) {
            taken.add(uniqueBrandSlug(long, taken));
        }

        for (const slug of taken) {
            assert.ok(slug.startsWith(brandSlugPrefix(long)), slug);
        }

        // A reserved name never gets its bare slug: the candidates start at «-2».
        assert.equal(uniqueBrandSlug('Admin', new Set()), 'admin-2');
        assert.ok('admin-2'.startsWith(brandSlugPrefix('Admin')));
        assert.equal(brandSlugPrefix('?'), 'mi-marca');
    });
});

describe('brand description', () => {
    it('keeps a short one and cuts a long one between words to the limit', () => {
        assert.equal(fitBrandDescription('  Carreras en Tacna.  '), 'Carreras en Tacna.');
        assert.equal(fitBrandDescription(''), null);
        assert.equal(fitBrandDescription(null), null);
        const long = 'palabra '.repeat(200);
        const cut = fitBrandDescription(long);

        assert.ok(cut);
        assert.ok(cut.length <= 800);
        assert.ok(cut.endsWith('palabra…'));
        assert.ok(long.startsWith(`${cut.slice(0, -1)} `));
        assert.equal(fitBrandDescription('x'.repeat(900))?.length, 800);
    });
});
