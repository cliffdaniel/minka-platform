// A relative import, not a dependency: @runkay/eslint-config formats itself with this package, so a
// dependency back on it would make a cycle that Turborepo refuses. turbo.json tracks the folder.
import { base } from '../eslint-config/index.js';

export default base({ tsconfigRootDir: import.meta.dirname });
