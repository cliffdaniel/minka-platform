import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';

import { NAMES } from './base.js';
import { COMPONENT_FILES, STORY_FILES, TEST_FILES } from './globs.js';
import { NAMING } from './rules.js';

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
            // `noopener` protects the page; links may keep the referrer on purpose (a sponsor sees the
            // visit came from us), so `noreferrer` is not required and the fix never adds it.
            'react/jsx-no-target-blank': ['error', { allowReferrer: true }],
            // `!!value && <X />` first: it keeps a boolean prop boolean, where a ternary adds null.
            'react/jsx-no-leaked-render': ['error', { validStrategies: ['coerce', 'ternary'] }],
            // A component passed in (the story a decorator wraps, the element to render as) or declared
            // inside a function is used as a JSX tag, and JSX reads a lowercase tag as an HTML element.
            '@typescript-eslint/naming-convention': [
                'error',
                ...NAMING,
                {
                    selector: 'parameter',
                    format: ['camelCase', 'PascalCase'],
                    leadingUnderscore: 'allow',
                },
                {
                    selector: 'variable',
                    modifiers: ['const'],
                    format: ['camelCase', 'PascalCase'],
                    leadingUnderscore: 'allow',
                },
            ],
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
