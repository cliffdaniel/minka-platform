# Contributing to Runkay

## Where to work

| Repository                                                     | Responsibility                                                                                                                                                                                        | Usual local port                            |
| -------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| `runkay-platform`                                              | Docker Compose, the submodules' revisions and the Turborepo workspace (`package.json`, `package-lock.json`, `turbo.json`)                                                                             | —                                           |
| [`packages/rules`](packages/rules/README.md) (`@runkay/rules`) | Rules shared by backend, web and mobile: RUC, WhatsApp, social networks, the error messages of those fields and the incomplete profile, among others. It lives in the platform; it is not a submodule | —                                           |
| [`runkay-mobile`](runkay-mobile/README.md)                     | React Native app for Android and iOS                                                                                                                                                                  | `8081` for Metro                            |
| [`runkay-backend`](runkay-backend/README.md)                   | NestJS API and PostgreSQL                                                                                                                                                                             | `4000` for the API, `5432` for the database |
| [`runkay-web`](runkay-web/README.md)                           | Next.js web app                                                                                                                                                                                       | `3000`                                      |

Clone the platform with its submodules. For an existing clone, `git submodule update --init --recursive` prepares the revisions the platform has pinned. Check your local changes before updating.

```sh
git clone --recurse-submodules https://github.com/jdanielarenasv/runkay-platform.git
cd runkay-platform
nvm use   # Node from .nvmrc (22.20)
npm ci    # installs the three apps from the root lockfile
```

The platform is an npm workspace with Turborepo. Dependencies are **always installed from the root**: the submodules have no `package-lock.json` of their own and `npm install` inside an app is not used. To add or change an app's dependency, run `npm install <package> -w runkay-web` (or `-w runkay-backend`, `-w RunkayApp`) from the root and include the root `package-lock.json` change in the platform commit.

Open the root of `runkay-platform` as the working folder in Claude Code or Codex to load the shared instructions. If you work with a standalone clone of a submodule, read this guide from the platform and the submodule's README for its commands.

## How to make changes

- Check `git status --short --branch` in the repository you are going to edit. Keep the changes that were already in the working tree and keep the diff focused on the task.
- If you change an API or authentication contract, check the affected web and mobile consumers. For schema changes, verify the upgrade path of an existing database with test data.
- Tokens live in [`packages/design-tokens`](packages/design-tokens/README.md) (`@runkay/design-tokens`). Change the `tokens/*.tokens.json` file, run `npm run build -w @runkay/design-tokens` (or `npm run verify`), and update `runkay-mobile/src/theme/tokens.ts` to match: its drift test fails otherwise. A new component goes in `runkay-web/src/presentation/components/<level>/<Component>/` with its colocated CSF 3 story (`satisfies Meta`, autodocs), and in mobile's Storybook with the same name. Storybook's sidebar is the inventory; publish it with `npm run storybook:deploy` ([deployment](docs/operations/deployment.md#design-system-storybook)).
- Record every new or changed feature in [FEATURES.md](FEATURES.md). Document in Swagger the input, response, permissions and expected errors of every endpoint you add or change.
- Keep credentials, tokens and personal data out of Git and out of logs. Use environment variables for secrets and example values in the documentation.
- Use `npm ci` at the root to prepare the dependencies (`.npmrc` already turns on `legacy-peer-deps`). Use the Node version in `.nvmrc`; mobile requires 22.13 or later. With `legacy-peer-deps` npm does not install peers, so the root pins `ajv-keywords` 3 (the backend uses it with ajv 6) and web and mobile pin `react` and `react-dom` to the same version: without that npm hoists versions that do not match. Include the root `package-lock.json` changes when dependencies change and leave the artifacts generated by the checks (`.turbo/`, `dist/`, `.next/`) out of the commit.

## Code standard

- Use TypeScript for application code and modern JavaScript where it fits, such as scripts and configuration files. Prefer ES modules, `const` and `let`, and `async` and `await`. Treat external input without a known type as `unknown` and validate it before using it. Use `import type` for types that only exist at compile time and keep the value imports that decorators or dependency injection require.
- Use names that explain the intent and the domain vocabulary, such as `useSession` or `GetUpcomingEventsUseCase`. Keep the conventions, names and locations of the neighboring files. Put the change in the module that owns it and update its consumers if you need to move a file or change its contract.
- Keep functions and files focused on one responsibility. Split out a part when it has a purpose of its own and the extraction makes it easier to understand or test. Keep together the parts that change together.
- Look first for existing components, styles, use cases, validations and API clients. Extract common logic when it shares the same behavior and meaning. Choose the most direct implementation that covers the case and has a clear extension point when one is needed.
- A business rule that the API and the forms must apply the same way goes in `packages/rules` (`@runkay/rules`), not copied into each app. Change it there, add its test in `packages/rules/src/*.test.ts` and run `npm run verify`: Turborepo builds the package before the apps. `npm ci` builds it by itself (`postinstall`); if you edit it and run an app directly, run `npm run build -w @runkay/rules`. Since the package is not a submodule, its change is published in the platform together with the reference of the submodules that use it.
- Every repository shares one format and one lint setup: [`@runkay/prettier-config`](packages/prettier-config/README.md) (4 spaces, 100 columns) and [`@runkay/eslint-config`](packages/eslint-config/README.md) (presets `base`, `next`, `nest` and `reactNative`; every rule is an error). Each package has `format`, `format:check`, `lint` and `lint:fix` scripts; from the root, `npm run format` and `npm run lint:fix` run them all, and `npm run verify` includes `lint` and `format:check`. Fix lint errors in the code, never with `eslint-disable`: if a rule truly cannot apply to one line, disable it on that line only, with the reason after `--`.
- `npm ci` installs a pre-commit hook (`simple-git-hooks` with `lint-staged`) that runs Prettier and `eslint --fix` on the staged files. The editor settings in `.editorconfig` and `.vscode/` format on save and apply ESLint's fixes.
- Run the lint of every submodule you change (`npx turbo run lint --filter=<package>` from the root or `npm run lint` inside the app) and review the diff that `npm run lint:fix` leaves.
- Commits that only reformat code go in `.git-blame-ignore-revs`; run `git config blame.ignoreRevsFile .git-blame-ignore-revs` once so `git blame` skips them (GitHub skips them by itself).

## Architecture

Apply DDD to organize features by domain and Clean Architecture to keep dependencies pointing inward.

| Layer                          | Responsibility                                                                                                                                  |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `domain`                       | Entities, business rules and contracts expressed in the domain vocabulary.                                                                      |
| `application`                  | Use cases that coordinate the rules and depend on the contracts they need.                                                                      |
| `infrastructure`               | Adapters for the database, HTTP, storage and external services.                                                                                 |
| `presentation` or `interfaces` | Screens, routes and controllers that translate input and responses. Entry modules, routes or hooks may assemble the use case with its adapters. |

Find the behavior and the module that owns it first. A simple operation may have a single use case or reuse an existing one. Introduce a contract when it protects a real boundary, such as persistence or an external service. Keep transport formats and framework details out of new domain rules. Keep an existing module's structure when the change is small and leave any architecture migration to the change that needs it.

## How to verify

Run the commands from the corresponding repository. Cover the behavior that changed and add a regression test if the existing tests leave that case uncovered.

From the root, `npm run verify` runs `lint`, `format:check`, `typecheck`, `test` and `build` for the shared packages, the three apps and the platform scripts with Turborepo and reuses the cache for what did not change. For one app, filter by its package name: `npx turbo run lint typecheck test --filter=runkay-web`, `--filter=runkay-backend` or `--filter=RunkayApp` (`--filter=@runkay/rules` for the shared package). The commands in the table also work inside each app.

| Changes in | Verification                                                                                                                                                                                                                                                                                                                                                                               |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Mobile     | `npm run lint`, `npm run typecheck` and `npm test -- --runInBand` (includes rendering every story). If a screen or a flow changes, try it on the corresponding emulator or device. For a catalog component, use `npm run storybook` instead of the normal Metro and reload the app.                                                                                                        |
| Backend    | `npm run lint`, `npm run build` and `npm test -- --runInBand`. For API or persistence changes, run `npm run test:e2e -- --runInBand` with `DATABASE_URL` set to a local test database (its user must be able to create databases: the migrations test uses throwaway databases). If an entity changes, add its migration and check with `npm run db:check` that the schema stays the same. |
| Web        | `npm run lint`, `npm test` (Vitest) and `npm exec -- tsc --noEmit --incremental false`. If you touch a component or a story, also run `npm run test:stories`. For UI changes, open the affected page in the browser. For packaging changes, run `npm run build`.                                                                                                                           |
| Platform   | `npm run verify` and `docker compose config --quiet`. If a Dockerfile or the way a service starts changes, build the image (`docker compose build <service>`), start it and check that its `HEALTHCHECK` becomes `healthy`. Variables, deployment and backups: [docs/operations/deployment.md](docs/operations/deployment.md).                                                             |

To test authentication on mobile, start PostgreSQL and the backend from the root with `docker compose up -d postgres runkay-backend`. From `runkay-mobile`, run `npm start` in one terminal and `npm run android` in another. The native iOS build is verified from macOS with Xcode following the Mobile README.

## How to deliver changes

1. Review `git diff` and `git status` in the affected repositories. Group the changes into commits that describe a concrete result.
2. When a submodule's changes are to be published, publish its commits first and then update and publish its reference in `runkay-platform`. That way the commit the platform points to can be downloaded.
3. In the delivery, say what changed, which commands or flows you verified and what is still pending to check. If a check fails, include the relevant error and the affected repository.
