import { createRequire } from 'node:module';

import englishIdentifiers from './rules/english-identifiers.js';
import maxParams from './rules/max-params.js';
import oneComponentPerFile from './rules/one-component-per-file.js';

const require = createRequire(import.meta.url);

/** @type {{ name: string; version: string }} */
const { name, version } = require('../package.json');

/** Runkay's own rules, used by the presets as `runkay/<rule>`. */
const plugin = {
    meta: { name, version },
    rules: {
        'english-identifiers': englishIdentifiers,
        'max-params': maxParams,
        'one-component-per-file': oneComponentPerFile,
    },
};

export default plugin;
