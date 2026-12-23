# Runkay web redesign on a real design system

The owner approved on December 22, 2026 the redesign of the **whole web** (`runkay-web`): 84 screens, one per route.

This work rebuilds every page exactly as designed, on top of a design system that is fully defined first. The mobile app is out of scope.

The owner's words, which are the acceptance criteria:

- Everything modern, with animations and layout transitions, and very fast.
- A good architecture: TanStack Query, Server Components and Server Actions where each belongs, and hydration that keeps pages fast.
- No native `<select>`, no native date input, no native time input.
- Real photos everywhere: nothing may look like a placeholder.
- WCAG AA, semantic HTML and accessibility. Text on badges and photos must always be readable.
- Every card aligned and uniform, whatever the length of its text: dates, titles and descriptions.
- The logo is exactly «La R veloz».
- The mascot, Wiku, is animated wherever it appears: it jumps, runs and moves. Nothing static.

## 0. How to work

- Read `AGENTS.md` and `CONTRIBUTING.md` first.
- Everything in the repository is written in English. All text users see stays in Spanish (Peru).
- Work in blocks (section 11). Each block gets:
    - its own branch, `feat/web-redesign-<block>`, in `runkay-web` and, when needed, in `runkay-platform`;
    - its own pull request.
- **Validate locally**: `npm run verify`, `npm run test:stories`, plus the checks in section 10. GitHub Actions is paused; do not wait for GitHub checks. Write the commands and results in each PR description.
- **The owner authorized the merge of every green block** into its default branch in every repository (December 22), and the work runs without stopping for questions. See `.claude/commands/web-redesign.md` for the rules: merge only when green; record decisions in the report; owner-only steps go in `OWNER_TODO.md` without blocking; stop only before something that cannot be undone.
- Never `push --force`, `reset --hard` or `clean`.
- After each block, update `docs/handoff.md` and `docs/project-status.md`.
- Tell the owner in chat right away when something needs him.

### Reference pack

Everything you need is in this folder, under `reference/`:

- `screens/`: the 84 approved screens, by section.
- `mockups/`: the HTML/CSS they were rendered from. Open any `.html` in a browser to read exact sizes, colors, radii and spacing; the fonts sit in `reference/`.
- `photos/`: the site photo pack, with `CREDITS.md`.

The three Wiku poses are in `mascot/`; they are drawings Runkay owns.

**The screens are the target.** Where these instructions and a screen disagree, these instructions win: for example, never show placeholders, and never use marquees.

## 1. Rules that cannot be broken

1. **No native form controls.**
    - No native `<select>`, `<input type="date">`, `<input type="time">` or `<input type="datetime-local">`, and no native `<input type="range">` visible to users.
    - Every select, combobox, date picker, date-range picker, time field, slider and number field is a design-system component built on **React Aria Components**: accessible by default, with keyboard, screen-reader and locale `es-PE` support.
    - Add an ESLint rule that fails on the forbidden native elements in `src/presentation`.
2. **Logo: «La R veloz», exactly.**
    - The source is `docs/brand/runkay-mark.svg`, the one in `BRAND_MARK_PATH`.
    - Check every place the brand shows: header, footer, dashboard sidebar, auth pages, beta gate, favicon, app icons, OG images, emails and loaders.
    - Add a visual test that renders `BrandMark` and the source SVG at 256 px and compares them pixel by pixel; it fails on any difference.
    - Never redraw the R, never use another letter shape, never use a placeholder «R».
3. **Wiku is always animated** (section 6). No static mascot anywhere, except with `prefers-reduced-motion`, where it shows a still pose.
4. **Real photos only** (section 7). No gradient boxes, no grey blocks, no «Foto» labels, no fake data.
5. **WCAG 2.2 AA** (section 8). This includes text on photos and badges: always solid or scrimmed, and always measured.
6. **Uniform layout** (section 9). Cards in a row have the same height. Dates, titles, descriptions, chips and prices sit on the same lines whatever the text length.
7. **No placeholders in the real app.** The mockups use «Nombre del deportista», «--:--», «Logo · enlace» and empty sponsor slots only to mark missing data. In the app:
    - show real data;
    - or hide the section;
    - or show an animated Wiku empty state with real copy.
8. **Banned patterns** (the owner hates them):
    - marquees or moving text strips;
    - day-by-day date strips;
    - round photo «pills» used as category filters;
    - translucent «glass» behind small text on photos.
9. Spanish text in the UI, **English for all code, folders and files** (section 1b). Keep the existing DDD/Clean layers (`domain`, `application`, `infrastructure`, `presentation`).

## 1b. English code everywhere, Spanish only for users (owner, December 22)

The owner's rule, without exceptions: **the page is in Spanish because the users are Latin American, but all code, structure and architecture is in English.**

This replaces the old note in `AGENTS.md` that said existing Spanish names were renamed only when the owner asked: he has now asked, for everything.

**In English:**

- folders and files, including every route folder under `app/`;
- components, hooks, functions, variables, types, enums and their values;
- CSS classes, test names and story titles;
- query keys, Server Action names, API client methods;
- comments, commits, branches and PRs.

**In Spanish:** only what users read or type:

- screen text, `alt` texts and `aria-label`s;
- error messages, emails, WhatsApp messages and legal texts;
- **the public URLs**.

**Routes.**

- Route folders are English: `app/(public)/events/[eventId]/registration`, `app/(panel)/panel/registrations`, and so on.
- Users keep seeing the current Spanish URLs (`/eventos/[id]/inscripcion`, `/dashboard/inscripciones`, …) through **rewrites** in `next.config` that map each Spanish path to its English folder.
- One typed map in `src/presentation/routes.ts` holds both sides (`routes.event(id)` → `/eventos/{id}`). Every link and redirect uses it; no hard-coded paths.
- Add a redirect from each English path to its Spanish URL, so search engines see only one address.
- A test walks `app/` and fails on any folder or file with a Spanish word or an accent.
- A second test checks that every current Spanish URL still opens the same page: old links, emails and QR codes must keep working.

| Today (folder = URL)                                                                                                                                                                                                                                                                                                                                          | Folder after                                                                                                                                                                                                                                                                                                                   | URL users see (unchanged)   |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------- |
| `(landing)`                                                                                                                                                                                                                                                                                                                                                   | `(public)`                                                                                                                                                                                                                                                                                                                     | —                           |
| `eventos/[id]`                                                                                                                                                                                                                                                                                                                                                | `events/[eventId]`                                                                                                                                                                                                                                                                                                             | `/eventos/[id]`             |
| `eventos/[id]/inscripcion`                                                                                                                                                                                                                                                                                                                                    | `events/[eventId]/registration`                                                                                                                                                                                                                                                                                                | `/eventos/[id]/inscripcion` |
| `eventos/[id]/resultados`, `podios`, `fotos/[albumId]/selfie`                                                                                                                                                                                                                                                                                                 | `events/[eventId]/results`, `podiums`, `photos/[albumId]/selfie`                                                                                                                                                                                                                                                               | same as today               |
| `busqueda-por-selfie`                                                                                                                                                                                                                                                                                                                                         | `selfie-search`                                                                                                                                                                                                                                                                                                                | `/busqueda-por-selfie`      |
| `organizadores`, `marcas`, `deportistas`, `fotografos`, `circuitos`                                                                                                                                                                                                                                                                                           | `organizers`, `brands`, `athletes`, `photographers`, `circuits`                                                                                                                                                                                                                                                                | same as today               |
| `pedidos/[id]`, `pedidos/descarga`                                                                                                                                                                                                                                                                                                                            | `orders/[orderId]`, `orders/download`                                                                                                                                                                                                                                                                                          | same as today               |
| `verificar/[codigo]`                                                                                                                                                                                                                                                                                                                                          | `verify/[code]`                                                                                                                                                                                                                                                                                                                | same as today               |
| `terminos`, `privacidad`, `terminos-de-compra-de-fotos`, `libro-de-reclamaciones`, `reclamar`, `creditos`                                                                                                                                                                                                                                                     | `terms`, `privacy`, `photo-purchase-terms`, `complaints-book`, `photo-claim`, `credits`                                                                                                                                                                                                                                        | same as today               |
| `apoderados/invitacion`, `staff/invitacion`, `ceder-cupo`, `documentos/enlace-vencido`                                                                                                                                                                                                                                                                        | `guardians/invitation`, `staff/invitation`, `transfer-spot`, `documents/expired-link`                                                                                                                                                                                                                                          | same as today               |
| `(dashboard)/dashboard/...` (`inscripciones`, `pasaporte`, `perfil/menores`, `guardados`, `reclamos`, `cuenta`, `eventos/[id]/inscritos`, `entrega-de-kits`, `circuitos`, `marcas`, `perfil-organizador`, `fotos`, `pedidos-fotos`, `ganancias`, `liquidaciones`, `reclamos-fotos`, `usuarios`, `carreras`, `bienvenida`, `firmas`, `reportes`, `documentos`) | `(panel)/panel/...` (`registrations`, `passport`, `profile/minors`, `saved`, `claims`, `account`, `events/[eventId]/registrants`, `kit-pickup`, `circuits`, `brands`, `organizer-profile`, `albums`, `photo-orders`, `earnings`, `payouts`, `photo-claims`, `users`, `races`, `welcome`, `signatures`, `reports`, `documents`) | `/dashboard/...` as today   |
| `login/completar`, `recuperar-contrasena`, `restablecer-contrasena`, `activar-cuenta`, `aceptar-terminos`                                                                                                                                                                                                                                                     | `login/complete`, `forgot-password`, `reset-password`, `activate-account`, `accept-terms`                                                                                                                                                                                                                                      | same as today               |

**Everything else in `runkay-web`**:

- domain and application code, components, hooks, data files (`athlete-data.ts`, `dashboard-data.ts` and the rest), tests and stories.
- Search for Spanish identifiers (`grep` for common words such as evento, inscripcion, carrera, usuario, pago, dorsal, categoria, apoderado, organizador, deportista, fotografo, and for accents) and rename them.
- Add an ESLint rule (`id-match` or a custom rule) that rejects identifiers with Spanish words from a word list and any non-ASCII identifier.

**Backend, `@runkay/rules` and mobile** follow in their own block, Block N in section 11:

- English modules, classes, DTOs, enum values and file names.
- API paths move to English, with the current Spanish paths kept as aliases for one release, so the web, the mobile app and the running beta do not break. Swagger shows the English paths.
- Database tables and columns are renamed with versioned, non-destructive migrations (`RENAME`), never by dropping data; `test/migrations.e2e-spec.ts` must pass.
- User-facing strings stay in Spanish.

**Block 0** (before Block A) does the web part of this section, right after section 1c.

## 1c. Clean, readable code: one linter and one formatter for every repository (owner, December 22)

The owner hates crowded code: no blank lines, a `return` stuck to the line above, imports in no order. From now on every repository (`runkay-web`, `runkay-backend`, `runkay-mobile`, `packages/rules` and the platform scripts) follows one complete lint and format setup, with the 2026 clean-code recommendations, and **always 4 spaces**.

### Shared configuration (new packages in the platform workspace)

- **`packages/prettier-config` (`@runkay/prettier-config`)** with these options:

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

    It also uses `prettier-plugin-tailwindcss` in web, which sorts the classes. JSON, YAML, Markdown and CSS are formatted too.

- **`packages/eslint-config` (`@runkay/eslint-config`)**: ESLint 9 flat config with one preset each for `base`, `next`, `nest` and `react-native`.
- **`.editorconfig`** at the root of each repository: `indent_style = space`, `indent_size = 4`, `end_of_line = lf`, `insert_final_newline = true`, `trim_trailing_whitespace = true`.
- **`.vscode/settings.json` and `.vscode/extensions.json`**, committed in each repository:
    - format on save with Prettier;
    - ESLint fixes on save;
    - `editor.tabSize: 4` and `editor.insertSpaces: true`;
    - recommended extensions: ESLint, Prettier, EditorConfig, Tailwind CSS.

### Rules (errors, not warnings)

**Readability and blank lines** (`@stylistic/eslint-plugin`):

- `padding-line-between-statements`:
    - a blank line **before every `return`**;
    - after a group of `const` and `let` declarations;
    - before and after `if`, `for`, `while`, `switch` and `try` blocks;
    - before and after multi-line statements;
    - between the imports and the code.
- `lines-between-class-members`: always.
- One statement per line.
- `curly: all`.
- No nested ternaries.
- No more than one empty line in a row.
- Prettier does the rest of the layout. Its rules never fight ESLint's (use `eslint-config-prettier`).

**Imports** (`eslint-plugin-perfectionist`, `sort-imports` and `sort-named-imports`), sorted and grouped with a blank line between groups:

1. side-effect imports;
2. Node built-ins (`node:`);
3. external packages;
4. `@runkay/*`;
5. internal aliases (`@/src/domain`, `@/src/application`, `@/src/infrastructure`, `@/src/presentation`, in that order);
6. parent;
7. sibling;
8. style imports.

`import type` goes with its group. Also: `unused-imports/no-unused-imports`, no duplicate imports, and no relative paths that climb more than one level (use the aliases).

**TypeScript** (`typescript-eslint` `strictTypeChecked` and `stylisticTypeChecked`):

- `consistent-type-imports`;
- `no-floating-promises`, `no-misused-promises`;
- `switch-exhaustiveness-check`;
- `explicit-module-boundary-types` on exported functions;
- `no-explicit-any`, `prefer-nullish-coalescing`, `prefer-optional-chain`;
- `naming-convention`:
    - camelCase for variables and functions;
    - PascalCase for types, classes and components;
    - UPPER_CASE for module constants;
    - English only (section 1b).

**Size and complexity**, to keep code maintainable:

| Rule                           | Limit                            |
| ------------------------------ | -------------------------------- |
| `complexity`                   | 10                               |
| `sonarjs/cognitive-complexity` | 15                               |
| `max-depth`                    | 3                                |
| `max-params`                   | 3 (use an options object beyond) |
| `max-lines-per-function`       | 60 (120 for React components)    |
| `max-lines`                    | 300 per file                     |

Also `no-else-return` and early returns.

**React and Next** (web and mobile):

- `eslint-plugin-react-hooks`, including the React Compiler rules;
- `@next/eslint-plugin-next` `core-web-vitals`;
- `react/self-closing-comp`, `react/jsx-no-useless-fragment`, `react/jsx-curly-brace-presence`;
- a component file exports one component;
- props destructured with their types;
- `eslint-plugin-jsx-a11y` strict (section 8).

**General code health:**

- selected `eslint-plugin-unicorn` rules (`prefer-node-protocol`, `no-array-for-each`, `prefer-string-replace-all`, `no-useless-undefined`, `prefer-at`);
- `eslint-plugin-check-file`: files are kebab-case, except React components (PascalCase); folders are kebab-case and in English;
- `no-console`, except in scripts;
- `eqeqeq`;
- `prefer-const`;
- no magic numbers in business logic (`no-magic-numbers`, ignoring 0, 1 and -1).

**Banned in web** (section 1): native `<select>`, `type="date"`, `type="time"` and `type="datetime-local"`; hex colors and px literals outside the tokens.

### Applying it

- Add `format`, `format:check`, `lint` and `lint:fix` scripts to each package, and `format:check` to `npm run verify` (Turborepo task).
- **Pre-commit hook**, since GitHub Actions is paused: `simple-git-hooks` with `lint-staged` runs Prettier and `eslint --fix` on the staged files.
- **Reformat each repository once**, in its own commit («Format the codebase with the shared Prettier config»), with no other changes. Add that commit to `.git-blame-ignore-revs`, so `git blame` stays useful.
- Then fix every lint error by hand, never with `eslint-disable`. If a rule truly cannot apply to one line, disable it on that line only, with a short reason after it. Never turn rules off globally to make the code pass (that is already a rule in `AGENTS.md`).
- Example of the expected shape, after the change:

```tsx
export default async function GuardianInvitationPage({
    searchParams,
}: PageProps): Promise<ReactElement> {
    const { token } = await searchParams;

    if (!token) {
        return <GuardianInvitationView problem="Al enlace le falta el código de la invitación." />;
    }

    const invitation = await findGuardianInvitation(token);
    const session = await getSessionToken();
    const account = session ? await getAccountProfile(session) : undefined;

    return (
        <GuardianInvitationView account={account} invitation={invitation} invitationToken={token} />
    );
}
```

**Block 0** starts with this section (shared config, then the reformat, then the lint fixes in every repository) and continues with section 1b.

## 1d. Storybook is the design system, following Storybook's official recommendations (owner, December 22)

The design system is split in two today:

- a separate HTML site in Spanish (`docs/design-system/*.html`, `catalogo`, `fundamentos`, `patrones`…);
- loose stories in `runkay-web/src/stories/`.

That ends. **Storybook becomes the one and only home of the design system:** its foundations, tokens, components, usage guidelines and accessibility notes. Everything is in English except the Spanish text that users read inside the components.

### Setup (Storybook's current official recommendations)

**Storybook version and framework.**

- The latest stable Storybook, with the framework Storybook recommends for Next.js (`@storybook/nextjs-vite`).
- Upgrade with `npx storybook@latest upgrade` and run its automigrations.

**Stories.**

- **CSF 3** stories written in TypeScript, with `satisfies Meta<typeof Component>` and typed `StoryObj`.
- `args` and `argTypes` for every prop, so Controls work.
- `tags: ['autodocs']` on every component.
- **Stories colocated with their component** (`Button/Button.tsx`, `Button/Button.stories.tsx`, `Button/Button.test.tsx`, `Button/Button.mdx` when it needs usage guidelines).
- Delete the central `src/stories/` folder once every story has moved.

**Sidebar hierarchy**, in this order:

1. `Introduction`
2. `Foundations/…`
3. `Atoms/…`
4. `Molecules/…`
5. `Organisms/…`
6. `Templates/…`
7. `Product/…`

Set the order in `.storybook/preview.ts` (`storySort`).

**Docs (MDX with the official doc blocks).**

- `Introduction.mdx`: what Runkay's design system is, its principles, how to use it and how to contribute.
- **Foundations** pages built from the tokens, never hand-copied:
    - Color with `ColorPalette` and `ColorItem`, including the contrast ratio of each text and background pair;
    - Typography with `Typeset`;
    - Spacing, Radius, Elevation;
    - Motion: durations, easings and springs, with live demos;
    - Icons with `IconGallery`;
    - Logo («La R veloz», usage, clear space, minimum size, do and don't);
    - Mascot (Wiku, his poses and animations, when to use each);
    - Photography (sources, credits, focal point, scrims);
    - Accessibility (rules from section 8);
    - Layout and grid;
    - Writing (Spanish UI voice, the words we use).
- Each component page has `Canvas`, `Controls`, `ArgTypes` and `Stories`, plus usage guidelines: when to use it, when not to, do and don't, and its accessibility notes.

**Addons.**

- Docs, Controls, Viewport, Backgrounds, Measure and Outline, Interactions.
- **Accessibility** (`@storybook/addon-a11y`), with `parameters.a11y.test = 'error'`, so a violation fails the tests.
- **Storybook Test** (`@storybook/addon-vitest`): every story runs as a test in Vitest browser mode. Interaction tests go in `play` functions; for example, a `Select` opens with the keyboard and picks an option, and an `OtpField` accepts a pasted code.
- Visual tests run locally with screenshot comparisons, because GitHub Actions is paused.

**Global decorators.**

- Geist (the `.storybook/fonts/` files stay), the tokens CSS and the `es-PE` locale.
- The React Aria `I18nProvider`, the Motion reduced-motion toggle as a toolbar global, and a `QueryClientProvider` with mocked data.
- Mocks with MSW (`msw-storybook-addon`) for components that fetch.

**Theme.** A custom Storybook manager theme with Runkay's logo, colors and Geist, so Storybook itself looks like Runkay.

**Published.**

- `npm run build-storybook` produces a static site, deployed by hand (no GitHub Actions) to **`design.runkay.com`** on Vercel.
- Add `npm run storybook:deploy` and document it in `docs/deployment.md`.
- Keep it private while the beta is private (Vercel password protection or the beta access code).

### Tokens: one source, many outputs

- Move the tokens to a new workspace package, **`packages/design-tokens` (`@runkay/design-tokens`)**, written in the W3C Design Tokens format (`.tokens.json`).
- Build them with **Style Dictionary** into:
    - CSS variables for web (replacing the generated `tokens.css` and `scripts/sync-tokens.mjs`);
    - a TypeScript module for mobile, later;
    - a JSON file that the Storybook Foundations pages read.
- A test fails if a component uses a value that is not a token.

### The old HTML site

- Delete `docs/design-system/` (`*.html`, `*.js`, `*.css`, `fuente/`, `paisaje-andes.svg` and the rest) once Storybook covers everything it showed.
- Move its content into the Storybook MDX pages, in English.
- Leave one `docs/design-system/README.md` that points to `design.runkay.com` and to `packages/design-tokens`.
- `inventario.md` becomes the Storybook sidebar itself: the inventory is what Storybook lists. Update `AGENTS.md` and `CONTRIBUTING.md`, which point to it.

## 1e. Everything in the repository in English, docs included (owner, December 22)

Section 1b covers code. This section covers everything else in every repository. The only Spanish allowed is what end users read: UI text, emails, WhatsApp messages, legal texts and public URLs.

**Rename to English (folders and files):**

| Today                                                                           | After                                                                                                     |
| ------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `.agents/tasks/archive/payments-signing/`                                       | `docs/payments-signing/`                                                                                  |
| `.agents/tasks/archive/athlete-demo/`                                           | `docs/athlete-demo/`                                                                                      |
| `.agents/tasks/archive/access-redesign/`                                        | `docs/access-redesign/`                                                                                   |
| `docs/architecture/`                                                            | `docs/diagrams/`                                                                                          |
| `docs/product/`                                                                 | `docs/product/`                                                                                           |
| `docs/portfolio/`                                                               | `docs/portfolio/`                                                                                         |
| `docs/operations/deployment.md`                                                 | `docs/deployment.md`                                                                                      |
| `docs/product/athlete-role-plan.md`                                             | `docs/ATHLETE_ROLE_PLAN.md`                                                                               |
| every `INSTRUCCIONES.md`                                                        | `INSTRUCTIONS.md`                                                                                         |
| `.claude/commands/cobros-firmas.md`, `demo-deportista.md`, `rediseno-acceso.md` | `payments-signing.md`, `athlete-demo.md`, `access-redesign.md` (the slash commands change name with them) |

The same applies to any other Spanish folder or file name in `runkay-web`, `runkay-backend`, `runkay-mobile` and `packages/`, for example `components/Beta/` → `components/beta/`.

**Translate the content to English:**

- `AGENTS.md`, `CONTRIBUTING.md` and `CLAUDE.md`;
- every README;
- `docs/handoff.md`, `docs/project-status.md` and `docs/deployment.md`;
- the old instruction folders, the diagrams' labels;
- code comments and docstrings, test descriptions;
- Swagger descriptions;
- commit messages from now on.

Keep the meaning exactly; do not drop rules while translating.

**Stays in Spanish:**

- `docs/legal/` content, because it is user-facing legal text (its file names go to English);
- the product PDFs in `docs/product/`, because they are the owner's documents (their file names go to English).

**Check.** Update every link that pointed to a renamed path. A test in the platform fails on any folder or file name with a Spanish word or an accent; it allow-lists only `docs/legal/` content and the product PDFs' content.

**Blocks.** This work is **Block 0**, together with sections 1b and 1c. Storybook (section 1d) is part of Block A, before any component work.

## 1f. Repository layout: what goes in `docs/` and what does not (owner, December 22)

`docs/` is only the **project's documentation**, next to the code, as is usual in a monorepo. DDD and Clean Architecture apply to application code inside each app; they do not organize `docs/`.

Today `docs/` mixes four different things:

- agent work orders (`beta-launch`, `cobros-firmas`, `demo-deportista`, `events-brands`, `kits-circuits-mobile`, `rebrand-runkay`, `rediseno-acceso`, `rename-internal-runkay`, `runkay-logo-mascot`, `web-redesign`);
- the old design-system HTML site;
- real documentation;
- a small HTML site (`index.html`, `.nojekyll`).

They are separated as follows (this replaces the table in section 1e where they differ).

**Target layout:**

```
.agents/
  tasks/
    web-redesign/                 the work in progress: INSTRUCTIONS.md, reference/, mascot/
    archive/                      finished work orders, renamed in English:
      beta-launch/  payments-signing/  athlete-demo/  events-brands/
      kits-circuits-mobile/  rebrand-runkay/  access-redesign/
      rename-internal-runkay/  runkay-logo-mascot/
.claude/
  commands/                       one command per task in progress; each points to .agents/tasks/<task>/INSTRUCTIONS.md
docs/
  README.md                       index of the documentation (replaces index.html and .nojekyll)
  architecture/                   architecture and database diagrams (from diagramas/), decision records (ADRs)
  operations/                     deployment.md (from despliegue.md), dev-users.md (from DEV_USERS.md)
  product/                        vision and actors PDFs (from producto/), athlete-role-plan.md (from PLAN_ROL_DEPORTISTA.md)
  legal/                          user-facing legal texts (content stays in Spanish, file names in English)
  portfolio/                      screenshots (from portafolio/)
  handoff.md                      from HANDOFF.md
  project-status.md               from PROJECT_STATUS.md
packages/design-tokens/           the tokens (section 1d)
runkay-web (Storybook)            the design system, published at design.runkay.com (section 1d)
```

**Moves and clean-up:**

- `.agents/` is shared by Claude Code and Codex, like `AGENTS.md`.
- A work order is "finished" when `docs/handoff.md` says so. Its command in `.claude/commands/` is deleted and its folder moves to `.agents/tasks/archive/`; nothing is lost.
- `docs/design-system/` disappears once Storybook covers it (section 1d).
- Move this file and its `reference/` and `mascot/` folders to `.agents/tasks/archive/web-redesign/` in Block 0, and update `.claude/commands/web-redesign.md` in the same commit.
- Use `git mv` for every move so history is kept.
- Update every link, including `AGENTS.md`, `CONTRIBUTING.md`, the READMEs and the instructions themselves.
- A test fails on a broken relative link in any Markdown file.

## 2. Architecture (performance first)

Stack: Next.js 16 App Router, React 19, Tailwind CSS 4, all already in `runkay-web`.

Add only:

- `@tanstack/react-query` (v5)
- `motion` (`motion/react`)
- `react-aria-components` and `@internationalized/date`

No other UI or animation libraries.

**Server Components by default.**

- Pages, layouts, lists and detail views render on the server.
- Interactive pieces are small client components (`'use client'`) at the leaves: filters, pickers, upload, camera, signature pad, scanner, copy buttons, carousels and animated mascots.

**Server Actions for every mutation** that comes from a form. Each one:

- calls the NestJS API from the server, with the session cookie;
- validates its input with the shared rules in `@runkay/rules`;
- returns typed results;
- uses `useActionState` and optimistic UI where it helps.

Examples:

- request a login code and verify it;
- create an account and complete the profile;
- register for an event;
- upload the Yape screenshot;
- confirm or reject a payment;
- sign a document;
- add a minor;
- deliver a kit;
- save brand settings;
- send a claim.

**TanStack Query for client-side server state:**

- event filters and infinite lists;
- dashboard tables (registrants, payments, orders);
- payment-status polling while the organizer confirms;
- selfie and bib search results;
- the kit scanner lookups;
- live counters.

**Hydration.**

- Prefetch on the server with a request-scoped `QueryClient`, then pass the data through `dehydrate` and `<HydrationBoundary>`, so the first paint has the data and the client does not refetch it.
- Use one `QueryClientProvider` per app, with sensible `staleTime` per query family.
- Query keys and fetchers live in `src/infrastructure/queries/` (one file per domain). Components never call `fetch` directly.

**Caching and streaming.**

- Public pages (home, events, event, organizer and brand pages, results, podiums): cache on the server with tag-based revalidation. The API mutation paths revalidate the tags: event, organizer, results.
- Panels: dynamic and per user.
- Use `<Suspense>` boundaries with skeletons shaped exactly like the final layout. A skeleton is not a placeholder: it shows only while loading.

**Images and fonts.**

- `next/image` with AVIF and WebP, correct `sizes`, and blur-up from a tiny LQIP generated at upload. Only the LCP image gets `priority`.
- Geist through `next/font`, as today.

**Budgets.** On a mid-range phone over 4G, measured locally with Lighthouse (`npm run perf`, a new script):

- LCP < 2.0 s;
- INP < 200 ms;
- CLS < 0.05;
- JS per public route under 170 KB gzip.

Record the numbers in the PR. A route over budget is not done.

**Transitions.**

- Use the View Transitions API through Next 16 for page changes. The event card in a list must morph into the event page hero, with a shared `view-transition-name` per event.
- Use Motion `layout` animations inside pages.
- Both fall back to a plain fade when reduced motion is on.

## 3. Design system (define it first, in full)

The source of truth stays `docs/design-system/` (`tokens.json` → `tokens.css`), plus Storybook in `runkay-web`.

The design system lives in Storybook (section 1d); the tokens live in `@runkay/design-tokens`. Every value below goes into tokens; no hard-coded colors, sizes or durations in components (a lint rule checks hex colors and px literals in `src/presentation`).

**Starting point.** A design system already exists, and this work rebuilds it rather than starting from zero:

- `docs/design-system/`: `tokens.json`, `tokens.css`, `inventario.md` and the documentation site;
- 237 Storybook stories in `runkay-web/src/stories/`;
- the components in `runkay-web/src/presentation/components/ui/`.

The fonts in `runkay-web/.storybook/fonts/` are how Storybook loads Geist offline; keep them.

Two things change on the way:

- **English file names** in `docs/design-system/`: `catalogo.html` → `catalog.html`, `fundamentos.html` → `foundations.html`, `patrones` → `patterns`, `accesibilidad` → `accessibility`, `equipo` → `team`, `controles` → `controls`, `fuente` → `font`, `paisaje-andes.svg` → `andes-landscape.svg`, `inventario.md` → `inventory.md`. Update every link to them, including `AGENTS.md` and `CONTRIBUTING.md`.
- **One component per file.** The grouped files in `components/ui/` (`Actions.tsx`, `Forms.tsx`, `Molecules.tsx`, `Organisms.tsx`, `Templates.tsx` and the rest) are split into one folder per component, each with its component, story, test and `index.ts`, under `atoms/`, `molecules/`, `organisms/` and `templates/`.

Blocks A to C finish the whole system, with its stories, before any page is rebuilt.

### 3.1 Tokens

**Color.**

| Token         | Value                                  | Use                                                  |
| ------------- | -------------------------------------- | ---------------------------------------------------- |
| `cream`       | `#FFFBF2`                              | Page background                                      |
| `paper`       | `#FFFFFF`                              | Cards                                                |
| `sand`        | `#E7E2D3`                              | Borders                                              |
| `soft`        | `#F4F0E4`                              | Subtle fills                                         |
| `panel-bg`    | `#F6F2E7`                              | Dashboard background                                 |
| `ink`         | `#14231C`                              | Text and primary                                     |
| `muted`       | `#5E6B64`                              | Secondary text. Check AA on every background it uses |
| `green`       | `#265846`                              | Brand                                                |
| `lime`        | `#C6F135`                              | Accent. **Only with ink text on it, never white**    |
| `success`     | `#2F7A2A` on `#E6F4DF`                 | Status                                               |
| `warning`     | `#7A5200` on `#FFF1D6`                 | Darkened from the mockups for AA                     |
| `danger`      | `#B4402A` on `#FDE3DC`                 | Status                                               |
| `info`        | `#2F5C80` on `#E4EEF6`                 | Status                                               |
| `photo-scrim` | linear gradient to `rgba(8,20,14,.85)` | Behind any text on photos                            |

**Type.** Geist only.

| Style      | Size / line height | Tracking |
| ---------- | ------------------ | -------- |
| Display XL | 118/0.9            | -0.065em |
| Display L  | 92/0.92            | -0.06em  |
| Display M  | 72/0.92            | -0.06em  |
| H1         | 52/1               | -0.055em |
| H2         | 40/1               | -0.05em  |
| H3         | 28/1.1             | -0.045em |
| H4         | 21/1.15            | -0.035em |
| Body L     | 18/1.5             | —        |
| Body       | 15–16/1.5          | —        |
| Small      | 13/1.45            | —        |
| Caption    | 11–12/1.4          | —        |
| Eyebrow    | 12, uppercase      | +0.1em   |

- Numbers in dates, prices, times and KPIs use `font-variant-numeric: tabular-nums`.
- Mobile sizes scale with `clamp()`.

**Space.** 4-point scale: 4, 8, 12, 16, 20, 24, 28, 32, 40, 48, 56, 64, 80, 110. Page width 1280, gutters 80 on desktop.

**Radius.** 10, 14, 18, 24, 28, 32, 40 and pill.

**Elevation.** Three shadows: card, popover, hero ticket (see `site.css`).

**Motion.**

| Token           | Value                            |
| --------------- | -------------------------------- |
| `duration-fast` | 120 ms                           |
| `duration-base` | 220 ms                           |
| `duration-slow` | 420 ms                           |
| `duration-hero` | 700 ms                           |
| `ease-out`      | `cubic-bezier(.2,.8,.2,1)`       |
| `ease-in-out`   | `cubic-bezier(.65,0,.35,1)`      |
| `spring-snappy` | stiffness 500, damping 32        |
| `spring-soft`   | stiffness 220, damping 26        |
| `spring-bounce` | stiffness 380, damping 14 (Wiku) |

**Z-index.** base, sticky, header, popover, dialog, toast.

**Breakpoints.** 390 / 768 / 1024 / 1280 / 1440.

### 3.2 Components (names in English; Storybook titles follow `inventario.md`)

Every component gets a story for each state (default, hover, focus-visible, pressed, disabled, loading, error, empty), plus long-text and short-text fixtures.

**Foundations**

- Color, Type, Space, Radius, Elevation, Motion, Icons (one stroke icon set, 2 px).
- `Logo` and `BrandMark`.
- `Wiku`, animated (section 6).

**Atoms**

- `Button`: ink, lime, ghost, white, danger, link; sizes sm, md, lg; loading state.
- `IconButton`, `Badge` and status pill, `Chip`, `Avatar`, `Spinner`, `Skeleton`, `Divider`, `Kbd`, `VisuallyHidden`.

**Form (React Aria)**

- `TextField`, `TextArea`, `SearchField`, `NumberField`.
- `PhoneField`: +51 prefix, formatted 9-digit mobile, built on the shared rules.
- `OtpField`: 6 boxes, paste support, autofill `one-time-code`.
- `Select` and `ComboBox`: custom listbox with search, groups and descriptions.
- `DatePicker`, `DateRangePicker`, `Calendar`: Spanish month and weekday names; the week starts on Monday.
- `TimeField`: a 12 h segmented field with «a. m.» and «p. m.», plus a quick-pick popover.
- `Checkbox`, `CheckboxGroup`, `RadioGroup`, `RadioCard` (the big selectable option rows), `Switch`, `Slider` and `RangeSlider`, `SegmentedControl`.
- `FileDropZone`: drag, drop and camera, with progress.
- `SignaturePad`: accessible, with a typed-name alternative.
- `CopyField`: a value with a copy button and a «Copiado» toast.

**Molecules**

- `Tabs`, `Stepper` (numbered, with done, current and pending states), `Toast`, `Dialog`, `Sheet` (side and bottom), `Popover`, `Tooltip`, `Menu`, `Pagination`.
- `Countdown`, `KpiCard`, `ProgressBar`, `EmptyState` (with Wiku), `DateBadge` (fixed size), `PriceTag`, `StatusTimeline`, `QrCode`, `PhotoTile` (watermark, select, price, download), `Credit` (photo credit line).

**Organisms**

- `SiteHeader`: the floating glass header over heroes and the solid one elsewhere. The glass header must still pass AA, by putting a scrim behind it.
- `SiteFooter`, `HeroSearch`, `EventCardPhoto` (option B card), `EventRow` (option A row), `FilterPanel` (as a side sheet), `TicketSummary`, `YapePaymentSteps`, `PhotoGrid`, `Podium` (renders only with real results), `ResultsTable`.
- `DataTable`: sortable and filterable, with sticky header and row actions.
- `DashboardShell`: sidebar, role switcher, top bar and notifications.
- `KitScanner`, `SeasonTrack`, `BrandHero`, `ContactBand`.

**Templates**

- `PublicPage`, `AuthSplit`, `DashboardPage`, `StatusPage` (errors and states).

Product components (they name events, organizers or roles) live in `Product/`, as `AGENTS.md` already requires.

## 4. Pages (public URL → reference screen)

The paths below are the Spanish URLs users see; the folders behind them are English (section 1b).

The screens are in `.agents/tasks/archive/web-redesign/reference/screens/`. Build each route like its screen.

**Public**

| Route                                                             | Screen                                                                            |
| ----------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| `/`                                                               | `1-public-web/01-home`                                                            |
| `/eventos`                                                        | `1-public-web/03-events-option-b` (see below)                                     |
| `/eventos/[id]`                                                   | `04-evento`                                                                       |
| `/eventos/[id]/inscripcion`                                       | `05-registration-mode`, then the waiver step, then `06-registration-yape-payment` |
| `/eventos/[id]/resultados`                                        | `07`                                                                              |
| `/eventos/[id]/podios`                                            | `08`                                                                              |
| `/eventos/[id]/fotos`                                             | `09`                                                                              |
| `/eventos/[id]/fotos/[albumId]`                                   | `10`                                                                              |
| `/eventos/[id]/fotos/[albumId]/selfie`                            | `11`                                                                              |
| `/busqueda-por-selfie`                                            | `12`                                                                              |
| `/organizadores`                                                  | `13`                                                                              |
| `/organizadores/[id]` and `/marcas/[slug]`, with brand subdomains | `14`                                                                              |
| `/deportistas/[slug]`                                             | `15`                                                                              |
| `/fotografos/[id]`                                                | `16`                                                                              |
| `/circuitos/[id]`                                                 | `17`                                                                              |
| `/pedidos/[id]`                                                   | `18`                                                                              |
| `/pedidos/descarga`                                               | `19`                                                                              |
| `/verificar`                                                      | `20`                                                                              |
| `/verificar/[codigo]`                                             | `21`                                                                              |
| `/terminos`, `/privacidad`, `/terminos-de-compra-de-fotos`        | `22`                                                                              |
| `/libro-de-reclamaciones`                                         | `23`                                                                              |
| `/reclamar`                                                       | `24`                                                                              |
| `/creditos`                                                       | `25`                                                                              |

The events page uses **option B**: featured event, then search (qué, dónde, cuándo), then text tabs by discipline, then the photo cards. «Filtros» opens option A's filter panel as a side sheet. There is no day strip and there are no photo pills.

**Access**

| Route                     | Screen                                      |
| ------------------------- | ------------------------------------------- |
| `/login`                  | `2-access/01` (phone), `02` (WhatsApp code) |
| Sign-up                   | `03`                                        |
| `/login/completar`        | `04`                                        |
| `/recuperar-contrasena`   | `05`                                        |
| `/restablecer-contrasena` | `06`                                        |
| `/activar-cuenta`         | `07`                                        |
| `/aceptar-terminos`       | `08`                                        |
| `/beta`                   | `09`                                        |
| `/dashboard/bienvenida`   | `10`                                        |

**Athlete panel**

| Route                                        | Screen               |
| -------------------------------------------- | -------------------- |
| `/dashboard` (athlete)                       | `3-athlete-panel/01` |
| `/dashboard/inscripciones`                   | `02`                 |
| `/dashboard/inscripciones/firmar`            | `03`                 |
| `/dashboard/pasaporte` (and `[id]`)          | `04`                 |
| `/dashboard/perfil`                          | `05`                 |
| `/dashboard/perfil/menores/nuevo` and `[id]` | `06`                 |
| `/dashboard/pedidos-fotos`                   | `07`                 |
| `/dashboard/guardados`                       | `08`                 |
| `/dashboard/reclamos`                        | `09`                 |
| `/dashboard/cuenta`                          | `10`                 |

**Organizer panel**

| Route                                                           | Screen                         |
| --------------------------------------------------------------- | ------------------------------ |
| `/dashboard` (organizer)                                        | `4-organizer-panel/01`         |
| `/dashboard/eventos`                                            | `02`                           |
| `/dashboard/eventos/nuevo` and `[id]/editar`                    | `03`                           |
| `/dashboard/eventos/[id]`                                       | `04`                           |
| `/dashboard/eventos/[id]/inscritos`                             | `05`                           |
| The payments tab                                                | `06`                           |
| `/dashboard/eventos/[id]/inscritos/[registrationId]/emergencia` | `07`                           |
| `/dashboard/eventos/[id]/kits`                                  | `08`                           |
| `/dashboard/entrega-de-kits`                                    | `09`                           |
| `/dashboard/eventos/[id]/documentos`                            | `10`                           |
| `/dashboard/eventos/[id]/auspiciadores`                         | `11`                           |
| `/dashboard/eventos/[id]/resultados`                            | `12`                           |
| `/dashboard/eventos/[id]/podios`                                | `13`                           |
| `/dashboard/circuitos`                                          | `14`                           |
| `/dashboard/circuitos/[id]`                                     | `15`                           |
| `/dashboard/marcas`                                             | `16`                           |
| `/dashboard/marcas/[id]` and `nueva`                            | `17`                           |
| `/dashboard/perfil-organizador`                                 | `18`                           |
| `/dashboard/carreras` and `nueva`                               | Same patterns as `02` and `03` |

**Photographer and admin**

| Route                                               | Screen                        |
| --------------------------------------------------- | ----------------------------- |
| `/dashboard` (photographer)                         | `5-photographer-and-admin/01` |
| `/dashboard/fotos`                                  | `02`                          |
| `/dashboard/fotos/nuevo`                            | `03`                          |
| `/dashboard/fotos/[id]`                             | `04`                          |
| `/dashboard/fotos/[id]/dorsales`                    | `05`                          |
| Photo orders                                        | `06`                          |
| `/dashboard/ganancias`                              | `07`                          |
| `/dashboard/reclamos-fotos`                         | `08`                          |
| `/dashboard/perfil-fotografo`                       | `09`                          |
| `/dashboard/usuarios`                               | `10`                          |
| `/dashboard/usuarios/[id]/perfil-organizador`       | `11`                          |
| `/dashboard/liquidaciones` (and `[photographerId]`) | `12`                          |
| Admin claims                                        | `13`, `14`                    |

**States**

| Route                        | Screen                                                    |
| ---------------------------- | --------------------------------------------------------- |
| `not-found`                  | `6-errors-and-states/01`                                  |
| Forbidden                    | `02`: add a `forbidden` page with Next 16's `forbidden()` |
| `error` and `global-error`   | `03`                                                      |
| `/documentos/enlace-vencido` | `04`                                                      |
| `/apoderados/invitacion`     | `05`                                                      |
| `/staff/invitacion`          | `06`                                                      |
| `/ceder-cupo`                | `07`                                                      |

Every route that exists in `src/app` today must have its new design when this work ends. List any route not covered in the report.

## 5. Interaction details that matter

- **Pago con Yape** (`06`). Three steps.
    - **Step 1, yapea:** QR, plus copy fields for amount, number and holder.
    - **Step 2, captura:** upload the screenshot, then show what was read (amount, recipient, date, operation number) with a check or a warning on each, then send it.
    - **Step 3, dorsal:** the athlete gets the bib and QR by WhatsApp.
    - The summary on the right shows the cupo countdown.
    - After sending, poll the status with TanStack Query and update live. Wiku runs while waiting and jumps when the payment is confirmed.
- **Selfie search** (`11`, `12`).
    - Adult-only consent before the camera opens.
    - Searching shows Wiku running and a progress bar.
    - Results appear one by one (stagger).
    - Selecting photos updates the sticky buy bar with a layout animation.
    - For minors, search by bib only.
- **Organizer payments** (`06` in the organizer panel): queue on the left, the screenshot read with highlighted fields on the right. Confirm and reject both have optimistic UI with undo in a toast.
- **Kit scanner** (`09`):
    - uses the camera (`BarcodeDetector` with a fallback library);
    - a big result card;
    - a «Entregar kit» button with a success animation and haptic feedback where available;
    - works on a phone held by the staff.
- **Event card → event page:** the photo and the title morph (view transition).
- **Filters:** results reflow with Motion `layout`. The URL keeps every filter, so it can be shared.
- **Countdowns, KPIs and counters** count up once, when first visible.

## 6. Wiku, the animated mascot

**Rig.**

- The three poses are in this folder: `mascot/wiku-idle.svg`, `wiku-run.svg` and `wiku-summit.svg`.
- Rebuild them as one React component, `Wiku`, with named groups: `head`, `ears`, `eyes`, `glasses`, `torso`, `arm-left`, `arm-right`, `leg-left`, `leg-right`, `medal`, `shadow`.
- Keep the drawings exactly: the same shapes and colors. The fur colors are illustration-only tokens.

**Animations** (Motion, `spring-bounce`). Each one loops smoothly or plays once, as noted.

| Name        | What it does                                                                                                                       | Where                                                                                         |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `idle`      | Canchero pose. Breathes (torso scale 1 → 1.02), blinks every 4–6 s at random, a glint across the glasses, a small head nod. Loops. | Welcome, empty states, beta gate, footer                                                      |
| `run`       | Carrera pose. A real run cycle: legs and arms swing, the body bobs, the headband flutters, speed lines. Loops.                     | Loaders, uploads, selfie search, payment waiting, 404 «te saliste de la ruta», enlace vencido |
| `jump`      | Squash, jump and stretch, lands with a bounce, the shadow scales. Plays once, then returns to `idle`.                              | Success: registration sent, payment confirmed, kit delivered, documento firmado               |
| `celebrate` | Cumbre pose. A fist pump and a wink. Plays once.                                                                                   | Results published, podium, profile complete                                                   |
| `wave`      | The canchero raises an arm. Plays once.                                                                                            | First visit to a panel                                                                        |

**Interaction.**

- The head follows the pointer slightly on desktop.
- On hover or tap, Wiku jumps.
- On 404, 403 and 500 he runs across a short track and stops.

**Rules.**

- Every place Wiku appears is animated.
- `aria-hidden` when decorative; `role="img"` with «Wiku» when meaningful.
- With `prefers-reduced-motion`, a still pose and no loops.
- Pauses when off-screen (IntersectionObserver).
- Under 15 KB gzip with the component.

## 7. Photos: real, credited, never placeholders

**Sources, in this order.**

1. **The event's own photo** (event cover), uploaded by or for the organizer. The owner has permission for:
    - Perú Trail Series (originals pending from the owner);
    - Timón, from timon.pe;
    - the featured events.
2. **Album photos** from photographers.
3. **The site photo pack** (`.agents/tasks/archive/web-redesign/reference/photos/`, committed with the owner's approval of December 22; Unsplash License, credits in `CREDITS.md`), for:
    - marketing sections (home hero, disciplines, cities, auth pages);
    - as the fallback for an event without a cover: pick by discipline, and label it «Foto referencial» with the credit.

**Storage.**

- Upload the photo pack to the app's media storage with a new script, `scripts/upload-site-photos.mjs`, run by the owner or by you with his storage variables. Generate AVIF and WebP sizes and LQIP.
- Store the credits in the DB or in a JSON in storage.
- Do not commit other photos to Git (the repo is public): event and album photos go only to storage.

**Every image:**

- has a meaningful `alt` in Spanish;
- has its credit, visible on the image or in the caption and listed on `/creditos`;
- has a fixed `aspect-ratio` and `object-fit: cover`, with the focal point stored per photo (`object-position`).

**Never** a gradient box, a grey block, «Foto del podio», «+ Foto», initials where a photo should be, or a stretched photo. A person's avatar may use initials only when the person has no photo.

## 8. Accessibility and semantics (WCAG 2.2 AA)

**Contrast.**

- Text 4.5:1. Large text (24 px or more, or 19 px bold) 3:1. UI parts and focus rings 3:1.
- Measure every token pair in a test (`tokens.a11y.test.ts`) and fail the build on a pair below AA.
- **Badges and chips:** solid backgrounds only. Ink on lime, white on ink, status colors from the table. Never white text on lime. Never small text on translucent glass.
- **Text on photos:** always over `photo-scrim`.
- Add a test that renders the photo components with the brightest photo of the pack and checks the computed contrast behind the text.

**Semantics.**

- One `h1` per page, ordered headings.
- Landmarks: `header`, `nav`, `main`, `aside`, `footer`.
- `<a>` for navigation and `<button>` for actions.
- Lists are `ul` or `ol`; tables are `table` with `th`, `scope` and a caption.
- Forms use `label`, `aria-describedby` for help and errors, and `aria-invalid`. Errors are announced (`aria-live="polite"`).
- Dates use `<time dateTime>`.
- Prices are announced with the currency («S/ 30, soles»).

**Keyboard.**

- Everything is reachable.
- Add a visible focus ring (`outline: 3px solid ink` plus a lime halo).
- Add a «Saltar al contenido» skip link.
- Dialogs and sheets trap and restore focus.
- `Escape` closes overlays.

**Targets.** At least 24 × 24 px (WCAG 2.2). Aim for 44 × 44 px for main actions.

**Motion.** Everything respects `prefers-reduced-motion`. Nothing flashes more than 3 times a second. Animations do not block input.

**Language and media.**

- `lang="es-PE"`.
- Media alternatives: QR codes have the bib in text next to them; the selfie camera has an upload alternative.

**Automated checks.**

- `@axe-core/playwright` on every route in `e2e/a11y.spec.ts`, with zero serious or critical issues.
- `eslint-plugin-jsx-a11y` at error level.
- Report a manual keyboard pass and a screen-reader pass (NVDA or VoiceOver) on the main flows: login, register for an event, pay, find photos, confirm a payment, deliver a kit.

## 9. Uniform layout (nothing misaligned)

**Cards in a grid:**

- `grid-auto-rows: 1fr`;
- the card is a flex column;
- the footer is pinned with `margin-top: auto`.

**Fixed slots in every card**, so 1-, 2- and 3-line content lines up:

- image with a fixed `aspect-ratio`: 16:10 for event cards, 4:5 for option B photo cards, 4:3 for photo tiles;
- `DateBadge`, always 56 × 60, tabular numbers, the same position;
- title clamped to 2 lines **with a reserved height of 2 lines**;
- meta line clamped to 1 line;
- description clamped to 2 lines with a reserved height;
- chips on one line, with «+N» for the overflow;
- price and CTA pinned to the bottom, right-aligned and tabular.

**Rows (option A, lists, tables).** Fixed columns, vertically centered. Long names truncate with a tooltip that shows the full text.

**Tests.**

- Fixtures with 1-, 2- and 3-line titles, short and long places, 1 and 5 chips.
- A Playwright test measures the bounding boxes of the cards in a row and fails if heights, date positions or footer positions differ by more than 1 px.

**Visual regression.** Playwright screenshots of each route at 1440 and 390 px wide, compared against the approved baseline that you take once each page matches the reference.

## 10. Verification for every block

Run and report:

- `npm run verify`, `npm run test:stories`, the ESLint a11y rules and the native-control rule;
- the axe suite, the card-alignment test, the logo pixel test and the token contrast test;
- `npm run perf` with numbers per route.

Open each changed page at 1440 and 390 px and compare it with its reference screen. Add the before and after screenshots to the PR.

Main flows end to end (Playwright, against a local API and a throwaway database):

- login with code;
- register for an event and upload the Yape screenshot;
- the organizer confirms the payment;
- the athlete sees the bib;
- staff delivers the kit;
- find photos by bib.

## 11. Blocks

| Block | What it delivers                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ----- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0     | Start here. Section 1f (repository layout: `docs/` only for documentation, work orders in `.agents/tasks/`), section 1e (English names and translated docs in every repository), then section 1c in every repository: the shared Prettier (4 spaces) and ESLint configs, the pre-commit hook, the one-time reformat and the lint fixes. Then section 1b in `runkay-web`: English route folders, rewrites, the typed routes map, English identifiers, the lint rule and the tests |
| A     | Storybook as the design system (section 1d): upgrade, colocated CSF 3 stories, MDX docs and Foundations pages, addons (a11y, Vitest), theme, `design.runkay.com`; `@runkay/design-tokens` with Style Dictionary. Then tokens, foundations, ESLint rules (native controls, hard-coded values, a11y), token contrast test, `inventario.md`, `docs/design-system/index.html`                                                                                                        |
| B     | Atoms and form components on React Aria, with stories (all states, long and short content)                                                                                                                                                                                                                                                                                                                                                                                       |
| C     | Molecules and organisms, `DashboardShell` and templates, with stories                                                                                                                                                                                                                                                                                                                                                                                                            |
| D     | Motion system: transitions, view transitions, layout animations, reduced motion; **Wiku rig and animations**                                                                                                                                                                                                                                                                                                                                                                     |
| E     | Data layer: TanStack Query provider, query keys and fetchers per domain, server prefetch and hydration, Server Actions, caching and revalidation tags                                                                                                                                                                                                                                                                                                                            |
| F     | Photo pipeline: upload script, sizes, LQIP, focal point, credits, `/creditos`                                                                                                                                                                                                                                                                                                                                                                                                    |
| G     | Public pages                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| H     | Access pages                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| I     | Athlete panel                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| J     | Organizer panel, including payments and the kit scanner                                                                                                                                                                                                                                                                                                                                                                                                                          |
| K     | Photographer and admin                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| L     | States and errors (404, 403, 500, expired link, invitations, ceder cupo)                                                                                                                                                                                                                                                                                                                                                                                                         |
| N     | English names in `runkay-backend`, `@runkay/rules` and `runkay-mobile` (section 1b): English API paths with Spanish aliases, renamed modules and enums, non-destructive rename migrations                                                                                                                                                                                                                                                                                        |
| M     | Full audit: a11y manual passes, performance budgets, visual baselines, route coverage list; final report                                                                                                                                                                                                                                                                                                                                                                         |

New features the owner approved with this redesign (December 22). Register them in `FEATURES.md`; add a backend endpoint with its migration only where the data does not exist yet:

- «Ciudades» in the menu and a city filter (from event locations);
- WhatsApp alerts for new events by discipline and city;
- the events calendar view;
- the public athlete profile switch;
- the countdowns;
- the organizer's season track;
- featuring a podium on the home page.

## 12. Report to the owner

In chat, at the end of each block and at the end:

- the PR links;
- screenshots at 1440 and 390 px next to the reference screens;
- the performance numbers per route;
- the axe results;
- the list of any route or state not yet covered;
- anything he must do: run the photo upload, and supply the Perú Trail Series originals.
