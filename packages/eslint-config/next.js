import nextPlugin from '@next/eslint-plugin-next';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import globals from 'globals';

import { base, NAMES } from './base.js';
import { COMPONENT_FILES } from './globs.js';
import { COMPONENT_FOLDERS, reactRules } from './react.js';

/** @typedef {import('eslint').Linter.Config} Config */
/** @typedef {import('./base.js').BaseOptions} BaseOptions */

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
];
