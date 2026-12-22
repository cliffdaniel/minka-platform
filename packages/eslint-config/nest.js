import globals from 'globals';

import { base } from './base.js';

/** @typedef {import('eslint').Linter.Config} Config */
/** @typedef {import('./base.js').BaseOptions} BaseOptions */

/**
 * The backend preset (NestJS): the base rules on Node and Jest. Modules and DTOs are classes with
 * decorators, and constructors filled by dependency injection do not count towards `max-params`.
 *
 * @param {BaseOptions} options
 * @returns {Config[]}
 */
export const nest = (options) => [
    ...base(options),
    {
        name: 'runkay/nest',
        files: ['**/*.ts'],
        languageOptions: { globals: { ...globals.node, ...globals.jest } },
        rules: {
            '@typescript-eslint/no-extraneous-class': ['error', { allowWithDecorator: true }],
        },
    },
];
