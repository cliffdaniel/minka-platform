import js from '@eslint/js';
import stylistic from '@stylistic/eslint-plugin';
import prettier from 'eslint-config-prettier/flat';
import checkFile from 'eslint-plugin-check-file';
import perfectionist from 'eslint-plugin-perfectionist';
import sonarjs from 'eslint-plugin-sonarjs';
import unicorn from 'eslint-plugin-unicorn';
import unusedImports from 'eslint-plugin-unused-imports';
import globals from 'globals';
import tseslint from 'typescript-eslint';

import {
    BUSINESS_LOGIC_FILES,
    IGNORED,
    JAVASCRIPT_FILES,
    SCRIPT_FILES,
    SOURCE_FILES,
    STORY_FILES,
    TEST_FILES,
} from './globs.js';
import runkay from './plugin/index.js';
import {
    CLIMBING,
    HEALTH,
    IMPORTS,
    layerRestriction,
    LAYERS,
    MAGIC_NUMBERS,
    READABILITY,
    SIZE,
    TYPESCRIPT,
} from './rules.js';

/** @typedef {import('eslint').Linter.Config} Config */
/** @typedef {import('eslint').Linter.RulesRecord} RulesRecord */

/**
 * @typedef {object} BaseOptions
 * @property {string} tsconfigRootDir The folder of the package's `tsconfig.json`
 *   (`import.meta.dirname` in its `eslint.config.js`).
 * @property {string[]} [ignores] More files to leave out.
 * @property {boolean} [englishIdentifiers] Reject Spanish words and accents in names (default on).
 * @property {string[]} [allowedIdentifiers] Exact names an external contract imposes.
 * @property {string[]} [businessLogic] More globs where magic numbers are not allowed.
 * @property {Record<string, string>} [fileNames] More `check-file` file name conventions by glob.
 * @property {Record<string, string>} [folderNames] The `check-file` folder name conventions by glob
 *   (replace the default: every folder under `src/` in kebab-case).
 */

/** `check-file` naming conventions; React components and their folders are PascalCase. */
export const NAMES = {
    KEBAB_CASE: 'KEBAB_CASE',
    PASCAL_CASE: 'PASCAL_CASE',
    KEBAB_OR_PASCAL_CASE: '@(+([a-z])*([a-z0-9])*(-+([a-z0-9]))|+([A-Z])*([a-zA-Z0-9]))',
    NEXT_JS_APP_ROUTER_CASE: 'NEXT_JS_APP_ROUTER_CASE',
};

/** @type {Config[]} */
const LAYER_CONFIGS = [
    {
        name: 'runkay/layers/domain',
        files: ['**/domain/**/*.{ts,tsx}'],
        rules: {
            'no-restricted-imports': [
                'error',
                { patterns: [CLIMBING, layerRestriction(LAYERS.slice(1))] },
            ],
        },
    },
    {
        name: 'runkay/layers/application',
        files: ['**/application/**/*.{ts,tsx}'],
        rules: {
            'no-restricted-imports': [
                'error',
                { patterns: [CLIMBING, layerRestriction(LAYERS.slice(2))] },
            ],
        },
    },
];

/** @type {Config[]} */
const FILE_KIND_CONFIGS = [
    {
        name: 'runkay/tests',
        files: [...TEST_FILES, ...STORY_FILES],
        rules: { 'max-lines-per-function': 'off' },
    },
    {
        name: 'runkay/scripts',
        files: SCRIPT_FILES,
        languageOptions: { globals: globals.node },
        rules: { 'no-console': 'off' },
    },
    {
        // JavaScript files (configuration and scripts) are outside every tsconfig: they are linted
        // without type information, as typescript-eslint recommends, and cannot carry return types.
        ...tseslint.configs.disableTypeChecked,
        name: 'runkay/javascript',
        files: JAVASCRIPT_FILES,
        languageOptions: {
            ...tseslint.configs.disableTypeChecked.languageOptions,
            globals: globals.node,
        },
        rules: {
            ...tseslint.configs.disableTypeChecked.rules,
            '@typescript-eslint/explicit-module-boundary-types': 'off',
        },
    },
];

/** @type {Config[]} */
const PRESETS = [
    { ...js.configs.recommended, name: 'eslint/recommended', files: SOURCE_FILES },
    ...[...tseslint.configs.strictTypeChecked, ...tseslint.configs.stylisticTypeChecked].map(
        (config) => ({ ...config, files: SOURCE_FILES }),
    ),
    { ...prettier, name: 'prettier', files: SOURCE_FILES },
];

const PLUGINS = {
    '@stylistic': stylistic,
    'check-file': checkFile,
    perfectionist,
    runkay,
    sonarjs,
    unicorn,
    'unused-imports': unusedImports,
};

/**
 * English names and file and folder names.
 *
 * @param {Required<Omit<BaseOptions, 'tsconfigRootDir' | 'ignores' | 'businessLogic'>>} options
 * @returns {RulesRecord}
 */
const namingRules = ({ englishIdentifiers, allowedIdentifiers, fileNames, folderNames }) => ({
    'runkay/english-identifiers': englishIdentifiers
        ? ['error', { allow: allowedIdentifiers }]
        : 'off',
    'check-file/filename-naming-convention': [
        'error',
        { '**/*.{ts,mts,cts,js,mjs,cjs}': NAMES.KEBAB_CASE, ...fileNames },
        { ignoreMiddleExtensions: true },
    ],
    'check-file/folder-naming-convention': [
        'error',
        folderNames,
        { ignoreWords: ['__tests__', '__mocks__'] },
    ],
});

/**
 * The rules every Runkay repository shares: TypeScript with type information, readability, sorted
 * imports, size limits and English names.
 *
 * @param {BaseOptions} options
 * @returns {Config[]}
 */
export const base = ({
    tsconfigRootDir,
    ignores = [],
    englishIdentifiers = true,
    allowedIdentifiers = [],
    businessLogic = [],
    fileNames = {},
    folderNames = { 'src/**/': NAMES.KEBAB_CASE },
}) => [
    { name: 'runkay/ignores', ignores: [...IGNORED, ...ignores] },
    ...PRESETS,
    {
        name: 'runkay/base',
        files: SOURCE_FILES,
        linterOptions: { reportUnusedDisableDirectives: 'error' },
        languageOptions: {
            ecmaVersion: 'latest',
            sourceType: 'module',
            parserOptions: { projectService: true, tsconfigRootDir },
        },
        plugins: PLUGINS,
        rules: {
            ...READABILITY,
            ...IMPORTS,
            ...SIZE,
            ...HEALTH,
            ...TYPESCRIPT,
            ...namingRules({ englishIdentifiers, allowedIdentifiers, fileNames, folderNames }),
        },
    },
    ...LAYER_CONFIGS,
    {
        name: 'runkay/business-logic',
        files: [...BUSINESS_LOGIC_FILES, ...businessLogic],
        ignores: [...TEST_FILES, ...STORY_FILES],
        rules: MAGIC_NUMBERS,
    },
    ...FILE_KIND_CONFIGS,
];
