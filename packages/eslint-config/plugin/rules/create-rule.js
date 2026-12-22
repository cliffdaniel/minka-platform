import { ESLintUtils } from '@typescript-eslint/utils';

/** Creates a Runkay rule, with its documentation link in the package's README. */
export const createRule = ESLintUtils.RuleCreator(
    (name) =>
        `https://github.com/jdanielarenasv/runkay-platform/blob/main/packages/eslint-config/README.md#${name}`,
);
