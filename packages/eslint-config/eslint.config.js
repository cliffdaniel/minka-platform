import { base } from './index.js';

export default base({ tsconfigRootDir: import.meta.dirname, ignores: ['test/fixtures/**'] });
