import nextPlugin from '@next/eslint-plugin-next';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import globals from 'globals';

import { base, NAMES } from './base.js';
import { COMPONENT_FILES, TEST_FILES } from './globs.js';
import { COMPONENT_FOLDERS, reactRules } from './react.js';

/** @typedef {import('eslint').Linter.Config} Config */
/** @typedef {import('./base.js').BaseOptions} BaseOptions */

/**
 * The design system's rules (owner, 2026-12-22): no native select, date, time or range controls in
 * any screen, test or story, and no hard-coded colors or pixel lengths in the presentation layer.
 * `src/presentation/theme/` reads and checks the tokens themselves, so it may name their values, and
 * `src/presentation/og/` draws the share images with Satori, which reads no CSS variables: its colors
 * come from the JavaScript build of `@runkay/design-tokens` and its lengths are image pixels.
 * `src/presentation/fixtures/` holds fake API responses for the stories: the colors there are data
 * (a sponsor's brand color), not styles.
 *
 * @type {Config[]}
 */
const DESIGN_SYSTEM_CONFIGS = [
    {
        name: 'runkay/design-system/controls',
        files: ['src/presentation/**/*.tsx', 'app/**/*.tsx'],
        rules: { 'runkay/no-native-controls': 'error' },
    },
    {
        name: 'runkay/design-system/tokens',
        files: ['src/presentation/**/*.{ts,tsx}'],
        ignores: [
            ...TEST_FILES,
            'src/presentation/theme/**',
            'src/presentation/og/**',
            'src/presentation/fixtures/**',
        ],
        rules: { 'runkay/no-hard-coded-values': 'error' },
    },
];

/**
 * The web preset (Next.js App Router): the base rules, React with the React Compiler rules, Next's
 * Core Web Vitals and strict accessibility.
 *
 * @param {BaseOptions} options
 * @returns {Config[]}
 */
export const next = (options) => [
    ...base({
        ...options,
        fileNames: {
            'src/**/*.tsx': NAMES.PASCAL_CASE,
            'app/**/*.tsx': NAMES.KEBAB_CASE,
            ...options.fileNames,
        },
        folderNames: options.folderNames ?? {
            ...COMPONENT_FOLDERS,
            'app/**/': NAMES.NEXT_JS_APP_ROUTER_CASE,
        },
    }),
    ...reactRules(),
    { ...jsxA11y.flatConfigs.strict, name: 'jsx-a11y/strict', files: COMPONENT_FILES },
    {
        ...nextPlugin.configs['core-web-vitals'],
        name: 'next/core-web-vitals',
        files: ['**/*.{ts,tsx,js,mjs}'],
    },
    {
        name: 'runkay/next',
        files: ['**/*.{ts,tsx}'],
        languageOptions: { globals: { ...globals.browser, ...globals.node } },
    },
    ...DESIGN_SYSTEM_CONFIGS,
];
