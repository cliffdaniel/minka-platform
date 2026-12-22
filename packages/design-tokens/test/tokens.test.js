import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';

const dist = path.resolve(import.meta.dirname, '..', 'dist');
const css = readFileSync(path.join(dist, 'css', 'tokens.css'), 'utf8');

/** @type {{ tokens: { name: string; cssVariable: string | null; css: unknown; value: unknown; deprecated: string | null; aliasOf: string | null }[]; values: Record<string, Record<string, unknown>> }} */
const json = JSON.parse(readFileSync(path.join(dist, 'json', 'tokens.json'), 'utf8'));

const { tokens } = await import(path.join(dist, 'js', 'tokens.js'));

/** @param {string} name */
const declared = (name) => new RegExp(`${name}:\\s*([^;]+);`, 'u').exec(css)?.[1]?.trim();

/** Section 3.1 of the web redesign: the canonical tokens and their CSS values. */
const REDESIGN = {
    '--runkay-color-cream': '#FFFBF2',
    '--runkay-color-paper': '#FFFFFF',
    '--runkay-color-sand': '#E7E2D3',
    '--runkay-color-soft': '#F4F0E4',
    '--runkay-color-panel-bg': '#F6F2E7',
    '--runkay-color-ink': '#14231C',
    '--runkay-color-muted': '#5E6B64',
    '--runkay-color-green': '#265846',
    '--runkay-color-lime': '#C6F135',
    '--runkay-color-success': '#2F7A2A',
    '--runkay-color-success-bg': '#E6F4DF',
    '--runkay-color-warning': '#7A5200',
    '--runkay-color-warning-bg': '#FFF1D6',
    '--runkay-color-danger': '#B4402A',
    '--runkay-color-danger-bg': '#FDE3DC',
    '--runkay-color-info': '#2F5C80',
    '--runkay-color-info-bg': '#E4EEF6',
    '--runkay-gradient-photo-scrim':
        'linear-gradient(180deg, rgba(8, 20, 14, 0) 0%, rgba(8, 20, 14, 0.85) 100%)',
    '--runkay-text-display-xl-line': '0.9',
    '--runkay-text-display-xl-tracking': '-0.065em',
    '--runkay-text-h1-tracking': '-0.055em',
    '--runkay-text-h4-line': '1.15',
    '--runkay-text-body-size': '16px',
    '--runkay-text-small-size': '13px',
    '--runkay-text-eyebrow-tracking': '0.1em',
    '--runkay-space-7': '28px',
    '--runkay-space-14': '56px',
    '--runkay-space-20': '80px',
    '--runkay-space-section': '110px',
    '--runkay-layout-page-width': '1280px',
    '--runkay-layout-gutter': '80px',
    '--runkay-radius-10': '10px',
    '--runkay-radius-40': '40px',
    '--runkay-radius-pill': '999px',
    '--runkay-duration-fast': '120ms',
    '--runkay-duration-base': '220ms',
    '--runkay-duration-slow': '420ms',
    '--runkay-duration-hero': '700ms',
    '--runkay-ease-out': 'cubic-bezier(0.2, 0.8, 0.2, 1)',
    '--runkay-ease-in-out': 'cubic-bezier(0.65, 0, 0.35, 1)',
    '--runkay-spring-bounce-stiffness': '380',
    '--runkay-spring-bounce-damping': '14',
    '--runkay-z-toast': '50',
    '--runkay-breakpoint-mobile': '390px',
    '--runkay-breakpoint-max': '1440px',
    '--runkay-border-hairline': '1px',
    '--runkay-border-strong': '2px',
};

/** Variables the web used before the redesign: they stay until blocks B and C stop using them. */
const LEGACY = [
    '--runkay-color-canvas',
    '--runkay-color-surface',
    '--runkay-color-surface-subtle',
    '--runkay-color-brand',
    '--runkay-color-chip-bg',
    '--runkay-color-dune-mint-3',
    '--runkay-space-18',
    '--runkay-radius-compact',
    '--runkay-radius-md',
    '--runkay-type-display-hero',
    '--runkay-line-display',
    '--runkay-tracking-label',
    '--runkay-weight-display',
    '--runkay-layout-sidebar-width',
    '--runkay-motion-standard',
    '--runkay-layer-popover',
    '--runkay-shadow-raised',
    '--runkay-shadow-float',
    '--runkay-focus-width',
];

describe('tokens.css', () => {
    it('declares the redesign tokens with their values', () => {
        for (const [name, value] of Object.entries(REDESIGN)) {
            assert.equal(declared(name), value, name);
        }
    });

    it('scales the display and heading sizes with clamp()', () => {
        assert.equal(
            declared('--runkay-text-h1-size'),
            'clamp(34px, calc(26.1124px + 2.0225vw), 52px)',
        );

        assert.match(
            declared('--runkay-text-display-xl-size') ?? '',
            /^clamp\(56px, .+, 118px\)$/u,
        );
    });

    it('keeps the variables of before the redesign', () => {
        for (const name of LEGACY) {
            assert.ok(declared(name), name);
        }
    });

    it('points the retired names at their replacement', () => {
        assert.equal(declared('--runkay-color-canvas'), declared('--runkay-color-cream'));
        assert.equal(declared('--runkay-color-brand'), declared('--runkay-color-green'));
    });

    it('never emits the illustration colors, which are not UI colors', () => {
        assert.doesNotMatch(css, /illustration|vicuna/u);
    });

    it('declares each variable once', () => {
        const names = [...css.matchAll(/^\s*(--runkay-[\w-]+):/gmu)].map(([, name]) => name);

        assert.equal(new Set(names).size, names.length);
    });
});

describe('tokens.json and tokens.js', () => {
    it('list every CSS variable', () => {
        const variables = json.tokens.flatMap(({ cssVariable }) => cssVariable ?? []);

        for (const variable of variables) {
            assert.ok(declared(variable), variable);
        }
    });

    it('give px lengths and ms durations as numbers', () => {
        assert.equal(tokens.space['4'], 16);
        assert.equal(tokens.duration.base, 220);
        assert.equal(json.values.space['4'], 16);
        assert.equal(json.values.layout['sidebar-width'], 232);
    });

    it('use camelCase keys in JavaScript and the source keys in JSON', () => {
        assert.equal(tokens.color.panelBg, '#F6F2E7');
        assert.equal(json.values.color['panel-bg'], '#F6F2E7');
        assert.equal(tokens.illustration.vicunaFur, '#C8894F');
    });

    it('record what a deprecated token is replaced by and what an alias points to', () => {
        const canvas = json.tokens.find(({ name }) => name === 'color.canvas');

        assert.equal(canvas?.aliasOf, 'color.cream');
        assert.equal(canvas?.deprecated, 'Use color.cream.');
    });

    it('keep the illustration-only colors of Wiku, the summit rock included', () => {
        assert.deepEqual(tokens.illustration, {
            vicunaFur: '#C8894F',
            vicunaFurShade: '#A56E3C',
            vicunaFurLight: '#F4E6D3',
            vicunaFurDark: '#6B4426',
            rock: '#3B4A42',
            rockLight: '#55665C',
            highlight: '#FFFFFF',
        });
    });

    it('keep the springs for the motion library', () => {
        assert.deepEqual(tokens.spring.snappy, { stiffness: 500, damping: 32 });
        assert.deepEqual(tokens.easing.out, [0.2, 0.8, 0.2, 1]);
    });
});
