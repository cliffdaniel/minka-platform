import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';

import { NAMES } from './base.js';
import { COMPONENT_FILES, STORY_FILES, TEST_FILES } from './globs.js';

/** @typedef {import('eslint').Linter.Config} Config */
/** @typedef {import('eslint').Linter.RulesRecord} RulesRecord */

/**
 * Folders under `src/`: kebab-case, except a component's own folder under
 * `src/presentation/components/`, which carries the component's PascalCase name.
 */
export const COMPONENT_FOLDERS = {
    'src/!(presentation)/**/': NAMES.KEBAB_CASE,
    'src/presentation/!(components)/**/': NAMES.KEBAB_CASE,
    'src/presentation/components/**/': NAMES.KEBAB_OR_PASCAL_CASE,
};

/** Every React Hooks rule, the React Compiler ones included, as an error. */
const hooksRules = /** @type {RulesRecord} */ (
    Object.fromEntries(
        Object.keys(reactHooks.configs.flat['recommended-latest'].rules ?? {}).map((rule) => [
            rule,
            'error',
        ]),
    )
);

/**
 * React rules shared by web (Next) and mobile (React Native).
 *
 * @returns {Config[]}
 */
export const reactRules = () => [
    { ...react.configs.flat.recommended, name: 'react/recommended', files: COMPONENT_FILES },
    { ...react.configs.flat['jsx-runtime'], name: 'react/jsx-runtime', files: COMPONENT_FILES },
    {
        name: 'runkay/react-hooks',
        files: ['**/*.{ts,tsx}'],
        plugins: { 'react-hooks': reactHooks },
        rules: hooksRules,
    },
    {
        name: 'runkay/react',
        files: COMPONENT_FILES,
        settings: { react: { version: 'detect' } },
        rules: {
            // TypeScript checks the props; prop-types would repeat it at run time.
            'react/prop-types': 'off',
            'react/self-closing-comp': 'error',
            'react/jsx-no-useless-fragment': ['error', { allowExpressions: true }],
            'react/jsx-curly-brace-presence': [
                'error',
                { props: 'never', children: 'never', propElementValues: 'always' },
            ],
            'react/destructuring-assignment': ['error', 'always'],
            'react/jsx-boolean-value': ['error', 'never'],
            'react/jsx-no-leaked-render': 'error',
        },
    },
    {
        name: 'runkay/components',
        files: COMPONENT_FILES,
        ignores: [...TEST_FILES, ...STORY_FILES],
        rules: {
            'runkay/one-component-per-file': 'error',
            'max-lines-per-function': [
                'error',
                { max: 120, skipBlankLines: true, skipComments: true },
            ],
        },
    },
];
