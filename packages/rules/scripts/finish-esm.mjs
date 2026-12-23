// Finishes the ES module build in dist/esm (`npm run build`). The package is CommonJS for the API,
// Jest and node:test, and the web bundles the ES modules so it can drop what a page does not use
// (tree shaking). This marks dist/esm as ES modules without side effects and checks that both builds
// load in Node with the same exports: an import without its `.js` extension fails here, not in an app.
import { writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const esmFolder = new URL('../dist/esm/', import.meta.url);

writeFileSync(
    new URL('package.json', esmFolder),
    `${JSON.stringify({ type: 'module', sideEffects: false }, null, 4)}\n`,
);

const esm = await import(new URL('index.js', esmFolder).href);
const commonJs = createRequire(import.meta.url)('../dist/index.js');
const names = (exports) => Object.keys(exports).filter((name) => name !== 'default');
const esmNames = names(esm).sort();
const commonJsNames = names(commonJs).sort();
const missing = commonJsNames.filter((name) => !esmNames.includes(name));
const extra = esmNames.filter((name) => !commonJsNames.includes(name));

if (missing.length || extra.length) {
    throw new Error(
        `The ES module build differs from the CommonJS one. Missing: ${missing.join(', ') || 'none'}. Extra: ${extra.join(', ') || 'none'}.`,
    );
}

console.log(`dist/esm: ${String(esmNames.length)} exports, the same as dist/index.js.`);
