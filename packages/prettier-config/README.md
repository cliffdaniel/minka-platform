# @runkay/prettier-config

The Prettier config every Runkay repository shares (section 1c of the [web redesign](../../.agents/tasks/archive/web-redesign/INSTRUCTIONS.md)).

| Option           | Value      |
| ---------------- | ---------- |
| `tabWidth`       | `4`        |
| `useTabs`        | `false`    |
| `printWidth`     | `100`      |
| `singleQuote`    | `true`     |
| `jsxSingleQuote` | `false`    |
| `semi`           | `true`     |
| `trailingComma`  | `'all'`    |
| `arrowParens`    | `'always'` |
| `bracketSpacing` | `true`     |
| `endOfLine`      | `'lf'`     |

## Use

In a package's `package.json`:

```json
{ "prettier": "@runkay/prettier-config" }
```

The web also sorts its Tailwind classes, with a `prettier.config.mjs`:

```js
import { tailwind } from '@runkay/prettier-config/tailwind';

export default tailwind({ stylesheet: './src/presentation/theme/globals.css' });
```

Run `npm run format` to write and `npm run format:check` to check; the pre-commit hook formats the staged files.
