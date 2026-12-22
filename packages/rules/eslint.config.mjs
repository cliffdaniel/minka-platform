import { base } from '@runkay/eslint-config';

export default base({
    tsconfigRootDir: import.meta.dirname,
    // Every rule here is business logic: magic numbers are named constants.
    businessLogic: ['src/**/*.ts'],
});
