import globals from 'globals';

import { base, NAMES } from './base.js';
import { COMPONENT_FOLDERS, reactRules } from './react.js';

/** @typedef {import('eslint').Linter.Config} Config */
/** @typedef {import('./base.js').BaseOptions} BaseOptions */

/**
 * The mobile preset (React Native): the base rules and React with the React Compiler rules, on the
 * React Native and Jest globals.
 *
 * @param {BaseOptions} options
 * @returns {Config[]}
 */
export const reactNative = (options) => [
    ...base({
        ...options,
        fileNames: {
            'src/**/*.tsx': NAMES.PASCAL_CASE,
            '*.tsx': NAMES.PASCAL_CASE,
            '__tests__/**/*.tsx': NAMES.KEBAB_CASE,
            ...options.fileNames,
        },
        folderNames: options.folderNames ?? COMPONENT_FOLDERS,
    }),
    ...reactRules(),
    {
        name: 'runkay/react-native',
        files: ['**/*.{ts,tsx,js}'],
        languageOptions: {
            globals: { ...globals.jest, __DEV__: 'readonly', fetch: 'readonly' },
        },
    },
];
