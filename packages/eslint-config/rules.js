/** The rule records the presets share, grouped as section 1c of the web redesign lists them. */

/** @typedef {import('eslint').Linter.RulesRecord} RulesRecord */

const BLOCKS = ['if', 'for', 'while', 'do', 'switch', 'try'];

const MULTILINE = [
    'multiline-block-like',
    'multiline-expression',
    'multiline-const',
    'multiline-let',
];

/** Blank lines that let the code breathe (owner, 2026-12-22): see section 1c of the redesign. */
const PADDING = [
    { blankLine: 'always', prev: 'directive', next: '*' },
    { blankLine: 'any', prev: 'directive', next: 'directive' },
    { blankLine: 'always', prev: 'import', next: '*' },
    { blankLine: 'any', prev: 'import', next: 'import' },
    { blankLine: 'always', prev: ['const', 'let', 'var'], next: '*' },
    { blankLine: 'any', prev: ['const', 'let', 'var'], next: ['const', 'let', 'var'] },
    { blankLine: 'always', prev: '*', next: BLOCKS },
    { blankLine: 'always', prev: BLOCKS, next: '*' },
    { blankLine: 'always', prev: '*', next: MULTILINE },
    { blankLine: 'always', prev: MULTILINE, next: '*' },
    // Grouped labels (`case A:` `case B: { … }`) stay together: a blank line reads as a fallthrough.
    { blankLine: 'any', prev: ['case', 'default'], next: ['case', 'default'] },
    { blankLine: 'always', prev: '*', next: 'return' },
];

/** The four layers, inner to outer; `interfaces` is the backend's name for `presentation`. */
export const LAYERS = ['domain', 'application', 'infrastructure', 'presentation', 'interfaces'];

/** @param {string} layer */
const layerPattern = (layer) => `^@/src/(?:.+/)?${layer}(?:/|$)`;

export const CLIMBING = {
    group: ['../../*', '../../**'],
    message: 'Use an alias (@/…) instead of climbing more than one folder.',
};

/** @param {string[]} outer */
export const layerRestriction = (outer) => ({
    group: outer.flatMap((layer) => [`**/${layer}`, `**/${layer}/**`]),
    message: 'An inner layer does not import an outer one: depend on a contract instead.',
});

/**
 * A custom import group that leaves side-effect imports alone. Perfectionist checks custom groups
 * before its predefined ones, so a plain pattern would pull `import '@/src/.../setup'` out of the
 * side-effect group, which must stay first (a process setup import has to run before the rest).
 *
 * @param {string} groupName
 * @param {string | string[]} elementNamePattern
 */
const withSpecifiers = (groupName, elementNamePattern) => ({
    groupName,
    anyOf: ['default', 'named', 'wildcard'].map((modifier) => ({
        elementNamePattern,
        modifiers: [modifier],
    })),
});

const IMPORT_GROUPS = [
    'side-effect',
    'builtin',
    'external',
    'runkay',
    'domain',
    'application',
    'infrastructure',
    'presentation',
    'internal',
    'parent',
    ['sibling', 'index'],
    // Stylesheets last, in the order they were written: their order is the cascade's order.
    'style',
    'side-effect-style',
    'unknown',
];

/** @type {RulesRecord} */
export const READABILITY = {
    '@stylistic/padding-line-between-statements': ['error', ...PADDING],
    '@stylistic/lines-between-class-members': ['error', 'always', { exceptAfterOverload: true }],
    '@stylistic/max-statements-per-line': ['error', { max: 1 }],
    '@stylistic/no-multiple-empty-lines': ['error', { max: 1, maxBOF: 0, maxEOF: 0 }],
    curly: ['error', 'all'],
    'no-nested-ternary': 'error',
    'no-else-return': ['error', { allowElseIf: false }],
};

/** @type {RulesRecord} */
export const IMPORTS = {
    'perfectionist/sort-imports': [
        'error',
        {
            type: 'natural',
            newlinesBetween: 1,
            customGroups: [
                withSpecifiers('runkay', '^@runkay/'),
                ...LAYERS.slice(0, 4).map((layer) =>
                    withSpecifiers(
                        layer,
                        layer === 'presentation'
                            ? [layerPattern('presentation'), layerPattern('interfaces')]
                            : layerPattern(layer),
                    ),
                ),
            ],
            groups: IMPORT_GROUPS,
        },
    ],
    'perfectionist/sort-named-imports': ['error', { type: 'natural' }],
    'unused-imports/no-unused-imports': 'error',
    'no-duplicate-imports': ['error', { allowSeparateTypeImports: true }],
    'no-restricted-imports': ['error', { patterns: [CLIMBING] }],
};

/** @type {RulesRecord} */
export const SIZE = {
    complexity: ['error', 10],
    'sonarjs/cognitive-complexity': ['error', 15],
    'max-depth': ['error', 3],
    'max-params': 'off',
    'runkay/max-params': ['error', { max: 3 }],
    'max-lines-per-function': ['error', { max: 60, skipBlankLines: true, skipComments: true }],
    'max-lines': ['error', { max: 300, skipBlankLines: true, skipComments: true }],
};

/** @type {RulesRecord} */
export const HEALTH = {
    'unicorn/prefer-node-protocol': 'error',
    'unicorn/no-array-for-each': 'error',
    'unicorn/prefer-string-replace-all': 'error',
    // An explicit `undefined` argument is how TypeScript fills a required `T | undefined` parameter,
    // and `() => undefined` types a callback as returning `undefined`; `() => {}` would make it void.
    'unicorn/no-useless-undefined': [
        'error',
        { checkArguments: false, checkArrowFunctionBody: false },
    ],
    'unicorn/prefer-at': 'error',
    'no-console': 'error',
    eqeqeq: ['error', 'always'],
    'prefer-const': 'error',
    'no-var': 'error',
};

/** @type {RulesRecord} */
/** Names: camelCase, PascalCase for types and components, UPPER_CASE for module constants. */
export const NAMING = [
    { selector: 'default', format: ['camelCase'], leadingUnderscore: 'allow' },
    { selector: 'import', format: null },
    { selector: 'variable', format: ['camelCase'], leadingUnderscore: 'allow' },
    {
        selector: 'variable',
        modifiers: ['const', 'global'],
        format: ['camelCase', 'UPPER_CASE', 'PascalCase'],
    },
    { selector: 'variable', modifiers: ['destructured'], format: null },
    { selector: 'function', format: ['camelCase', 'PascalCase'] },
    { selector: 'parameter', modifiers: ['destructured'], format: null },
    { selector: 'typeLike', format: ['PascalCase'] },
    { selector: 'enumMember', format: ['PascalCase', 'UPPER_CASE'] },
    {
        selector: 'classProperty',
        modifiers: ['static', 'readonly'],
        format: ['camelCase', 'UPPER_CASE'],
    },
    {
        selector: ['objectLiteralProperty', 'objectLiteralMethod', 'typeProperty', 'typeMethod'],
        format: null,
    },
];

export const TYPESCRIPT = {
    '@typescript-eslint/consistent-type-imports': [
        'error',
        { prefer: 'type-imports', fixStyle: 'separate-type-imports' },
    ],
    '@typescript-eslint/switch-exhaustiveness-check': [
        'error',
        { considerDefaultExhaustiveForUnions: true },
    ],
    '@typescript-eslint/explicit-module-boundary-types': 'error',
    '@typescript-eslint/restrict-template-expressions': ['error', { allowNumber: true }],
    '@typescript-eslint/no-floating-promises': [
        'error',
        {
            allowForKnownSafeCalls: [
                {
                    from: 'package',
                    package: 'node:test',
                    name: [
                        'describe',
                        'it',
                        'test',
                        'suite',
                        'before',
                        'after',
                        'beforeEach',
                        'afterEach',
                    ],
                },
            ],
        },
    ],
    '@typescript-eslint/naming-convention': ['error', ...NAMING],
};

/** @type {RulesRecord} */
export const MAGIC_NUMBERS = {
    '@typescript-eslint/no-magic-numbers': [
        'error',
        {
            ignore: [0, 1, -1],
            ignoreArrayIndexes: true,
            ignoreDefaultValues: true,
            ignoreClassFieldInitialValues: true,
            enforceConst: true,
            ignoreEnums: true,
            ignoreNumericLiteralTypes: true,
            ignoreReadonlyClassProperties: true,
            ignoreTypeIndexes: true,
        },
    ],
};
