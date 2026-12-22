/**
 * Runkay's Prettier config (owner, 2026-12-22): always 4 spaces, 100 columns. JSON, YAML, Markdown
 * and CSS are formatted with it too.
 *
 * @type {import('prettier').Config}
 */
const config = {
    tabWidth: 4,
    useTabs: false,
    printWidth: 100,
    singleQuote: true,
    jsxSingleQuote: false,
    semi: true,
    trailingComma: 'all',
    arrowParens: 'always',
    bracketSpacing: true,
    endOfLine: 'lf',
};

export default config;
