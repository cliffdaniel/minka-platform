# @runkay/eslint-config

The ESLint 9 flat config every Runkay repository shares (section 1c of the [web redesign](../../.agents/tasks/archive/web-redesign/INSTRUCTIONS.md)). Every rule is an error, never a warning.

| Preset        | For                                                            | Adds to `base`                                                                                                     |
| ------------- | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `base`        | `packages/rules`, the platform scripts, any TypeScript package | —                                                                                                                  |
| `next`        | `runkay-web`                                                   | React, React Hooks with the React Compiler rules, Next's Core Web Vitals, strict `jsx-a11y`, PascalCase components |
| `nest`        | `runkay-backend`                                               | Node and Jest globals, decorated classes allowed to be empty (`@Module`)                                           |
| `reactNative` | `runkay-mobile`                                                | React, React Hooks with the React Compiler rules, React Native and Jest globals, PascalCase components             |

## Use

```js
// eslint.config.js (eslint.config.mjs in a CommonJS package)
import { next } from '@runkay/eslint-config';

export default next({ tsconfigRootDir: import.meta.dirname });
```

| Option               | Default                | What it does                                                                              |
| -------------------- | ---------------------- | ----------------------------------------------------------------------------------------- |
| `tsconfigRootDir`    | required               | Folder of the package's `tsconfig.json`, for the type-checked rules.                      |
| `ignores`            | `[]`                   | More files to leave out (build output is already left out).                               |
| `englishIdentifiers` | `true`                 | Turns on [`runkay/english-identifiers`](#english-identifiers).                            |
| `allowedIdentifiers` | `[]`                   | Exact names an external contract imposes (a third-party field, for example).              |
| `businessLogic`      | `[]`                   | More globs where magic numbers are not allowed (`domain/` and `application/` always are). |
| `fileNames`          | —                      | More `check-file` file name conventions, by glob.                                         |
| `folderNames`        | `src/**` in kebab-case | The `check-file` folder name conventions, by glob (replaces the default).                 |

JavaScript files (configuration and scripts) are outside every `tsconfig`, so they are linted without type information, as typescript-eslint recommends.

## What it checks

- **Readability** (`@stylistic`): a blank line before every `return`, after a group of declarations, around `if`, `for`, `while`, `switch` and `try` blocks, around multi-line statements and after the imports; blank lines between class members; one statement per line; `curly: all`; no nested ternaries; at most one empty line in a row; `no-else-return`. Prettier does the rest of the layout (`eslint-config-prettier` keeps them from fighting).
- **Imports** (`perfectionist`): sorted and grouped with a blank line between groups: side effects, `node:` built-ins, packages, `@runkay/*`, the layers (`@/src/…/domain`, `application`, `infrastructure`, `presentation` or `interfaces`), other aliases, parent, sibling, styles. Side-effect imports (`import './setup'`) and stylesheets keep the order they were written in, because it is the order they run and cascade in; an aliased side-effect import stays with the side effects, not with its layer. `import type` goes with its group. No unused or duplicate imports, and no relative path that climbs more than one folder.
- **Architecture**: `domain` imports no outer layer and `application` imports neither `infrastructure` nor `presentation`/`interfaces`.
- **TypeScript**: `strictTypeChecked` and `stylisticTypeChecked`, `consistent-type-imports`, `switch-exhaustiveness-check`, `explicit-module-boundary-types` and `naming-convention` (camelCase; PascalCase for types, classes and components, and in `.tsx` files for a parameter or a local constant that holds a component, such as a decorator's `Story`; UPPER_CASE for module constants). Numbers may go in template literals. `node:test`'s `describe` and `it` are known safe promises.
- **Size**: `complexity` 10, `sonarjs/cognitive-complexity` 15, `max-depth` 3, [`runkay/max-params`](#max-params) 3, `max-lines-per-function` 60 (120 in `.tsx` components; tests and stories have no limit per function), `max-lines` 300.
- **Health**: `unicorn/prefer-node-protocol`, `no-array-for-each`, `prefer-string-replace-all`, `no-useless-undefined`, `prefer-at`; `no-console` (allowed in `scripts/` and config files); `eqeqeq`; `prefer-const`; no magic numbers in business logic (0, 1 and -1 are fine).
- **Names** (`check-file`): files in kebab-case, React components in PascalCase; folders in kebab-case, except a component's own folder under `src/presentation/components/`.
- **React** (`next` and `reactNative`): every React Hooks rule, the React Compiler ones included; `self-closing-comp`, `jsx-no-useless-fragment`, `jsx-curly-brace-presence`, destructured props, [`runkay/one-component-per-file`](#one-component-per-file).
- **Design system** (`next`): [`runkay/no-native-controls`](#no-native-controls) in `src/presentation/**/*.tsx` and `app/**/*.tsx` (tests and stories included) and [`runkay/no-hard-coded-values`](#no-hard-coded-values) in `src/presentation/**/*.{ts,tsx}` (stories included; tests, `src/presentation/theme/`, which reads and checks the tokens, `src/presentation/og/`, whose share images are drawn without CSS, and `src/presentation/fixtures/`, whose colors are fake API data, are left out).

## Runkay's own rules

### english-identifiers

Names declared in the code are in English (owner, December 22, 2026): variables, functions, parameters, classes, methods, properties, types, interfaces, enums and their members. A name fails if it has a word from [`spanish-words.json`](spanish-words.json) or a character outside ASCII (an accent, an «ñ»). Imported names are checked where they are declared. Text that users read is not a name, so it stays in Spanish.

The same word list feeds the test in `packages/rules` that rejects Spanish file and folder names in the platform. Words that are English too (`demo`, `plan`, `base`, `total`, `general`) are left out on purpose.

### max-params

At most 3 parameters; beyond that, an options object. It replaces ESLint's `max-params` with one exception: a constructor whose parameters are all filled by dependency injection (NestJS parameter properties or decorated parameters) does not count, because the framework calls it and an options object cannot carry the injection tokens.

### no-hard-coded-values

Colors and pixel lengths come from the design tokens (`var(--runkay-…)` or `@runkay/design-tokens`), never from literals. A string, a template literal or a JSX attribute fails on its first hex color (`#fff`, `#14231C80`; not `#main` nor `#section-2`), `rgb()`/`rgba()`/`hsl()`/`hsla()` color or `px` length (`12px`, `calc(100% - 8px)`, `0px`). Import and export sources, directives, string literal types, object and type keys, `console.*` arguments and SVG geometry (`d`, `points`, `viewBox`) are not values, so they are not checked. A `sizes` JSX attribute, a string that is an image `sizes` value (`'(min-width: 1280px) 400px, 100vw'`) and a `sizes` or `rootMargin` object key only take px (image media conditions, IntersectionObserver margins), so only their colors are reported.

### no-native-controls

No native form controls in the web UI (owner, December 22, 2026): `<select>` and `<input type="date|time|datetime-local|month|week|range">` fail, with the design-system component to use instead (`Select` or `ComboBox`, `DatePicker`, `TimeField`, `Slider`, all built on React Aria Components). A dynamic `type={kind}` and components named like an element (`<Select>`) are not checked.

If one of these rules truly cannot apply to one line, disable it on that line only, with the reason after `--`: `// eslint-disable-next-line runkay/no-hard-coded-values -- <why the literal has to stay>`.

### one-component-per-file

A component file exports one component. Its props type, helpers, constants and private subcomponents may sit next to it; a second exported component goes to its own file. Re-exports (`export { Button } from './Button'`) are not counted.

## Tests

`npm test` runs the rules with typescript-eslint's `RuleTester` and lints the fixtures in `test/fixtures/` with every preset.
