/** File globs the presets share. */

export const SOURCE_FILES = ['**/*.{ts,tsx,mts,cts,js,jsx,mjs,cjs}'];

export const TYPESCRIPT_FILES = ['**/*.{ts,tsx,mts,cts}'];

export const JAVASCRIPT_FILES = ['**/*.{js,jsx,mjs,cjs}'];

export const COMPONENT_FILES = ['**/*.tsx'];

export const TEST_FILES = [
    '**/*.{test,spec,e2e-spec}.{ts,tsx,js,mjs}',
    '**/__tests__/**',
    '**/__mocks__/**',
    'test/**',
    'tests/**',
    'e2e/**',
];

export const STORY_FILES = ['**/*.stories.{ts,tsx}', '**/*.mdx'];

export const SCRIPT_FILES = ['scripts/**', '**/*.config.{ts,js,mjs,cjs}', '.storybook/**'];

/** Business logic: the domain and application layers, wherever a module keeps them. */
export const BUSINESS_LOGIC_FILES = ['**/domain/**/*.{ts,tsx}', '**/application/**/*.{ts,tsx}'];

export const IGNORED = [
    '**/node_modules/**',
    '**/dist/**',
    '**/build/**',
    '**/coverage/**',
    '**/.turbo/**',
    '**/.next/**',
    '**/storybook-static/**',
    '**/test-dist/**',
    '**/test-results/**',
    '**/playwright-report/**',
    '**/next-env.d.ts',
];
