import { base } from '@runkay/eslint-config';

/**
 * The platform's own scripts and this file; each submodule and package lints its own files, and
 * everything else at the root is documentation or local state.
 */
export default [
    { ignores: ['*', '!scripts/', '!eslint.config.mjs'] },
    ...base({ tsconfigRootDir: import.meta.dirname }),
];
