# Remove «minka» from internal names too

On December 20, 2026 the owner decided that «minka» must disappear from the project, not only from what users see.
- The rename to Runkay (PR #67) changed every user-facing text and kept internal names on purpose (section 2.2 of `docs/rebrand-runkay/INSTRUCTIONS.md`).
- **That decision is now reversed.** Repositories, folders, packages, variables, Docker, files, code and docs move to `runkay`.

Start only after `/runkay-logo-mascot` has finished, so the two pieces of work don't collide.

## 0. How to work

- Read `AGENTS.md` and `CONTRIBUTING.md` first.
- Before touching anything, tag the current `main` of every repository as `pre-rename-internal-runkay`.
- Work in blocks.
  - Each block gets its own branch (`feat/rename-internal-<block>`) and pull request.
  - Merge a block into `main` only if the owner authorized it in chat or in the prompt that launched this work.
  - Commit, push and open the PRs either way.
- Never `push --force`, `reset --hard`, `clean` or `docker compose down -v`. Never delete a database or a Docker volume.
- After each block, `npm run verify` must pass, the beta must still deploy, and the existing data must still be there.
- Everything in the repository is written in English. Only text that users see stays in Spanish.

## 1. Name map

| Today | After |
| --- | --- |
| GitHub `jdanielarenasv/minka-platform`, `minka-backend`, `minka-web`, `minka-mobile` | `jdanielarenasv/runkay-platform`, `runkay-backend`, `runkay-web`, `runkay-mobile` |
| Submodule paths and folders `minka-backend/`, `minka-web/`, `minka-mobile/` | `runkay-backend/`, `runkay-web/`, `runkay-mobile/` |
| npm packages `minka-backend`, `minka-web`, `MinkaApp`, `@minka/rules` | `runkay-backend`, `runkay-web`, `RunkayApp`, `@runkay/rules` |
| Environment variables `MINKA_*` | `RUNKAY_*` |
| Docker services, containers and network `minka-*` | `runkay-*` |
| Files such as `.env.minka-demo`, `minka_demo`, `runkay-…` downloads | `runkay` everywhere |
| Classes, functions, comments, test names with `Minka`/`minka` | `Runkay`/`runkay` |
| Cookie, storage and header names (`minka_*`, `x-minka-*`) | `runkay_*`, `x-runkay-*` |
| Android `applicationId` and iOS bundle ID `com.minkaapp` | `com.runkay.app` |
| `MinkaApp` native project names (Android package path, iOS `.xcodeproj` and scheme) | `RunkayApp` |

## 2. Blocks

### A. GitHub repositories and submodules

1. Rename the four repositories on GitHub with `gh repo rename`. GitHub keeps redirects from the old names.
2. Update `.gitmodules`: rename the paths and URLs, move the folders with `git mv`, run `git submodule sync`, and set every local remote to the new URL.
3. Update every path that names a folder: Dockerfiles, `docker-compose*.yml`, `turbo.json`, root `package.json` workspaces, `render.yaml`, the `Makefile`, `scripts/`, `.github/` workflows, Vercel settings (`.vercel/`, root directory) and the docs.
4. Rename `.capturas-ds` and other dot folders only if a script refers to them by name, and then update that script too.

### B. Packages and code

1. Rename the npm packages and `@minka/rules` → `@runkay/rules`, update every import, and regenerate the root `package-lock.json` with `npm install` from the root.
2. Rename identifiers, comments, test names and file names that contain `minka`.
3. **Mobile:**
   - Rename the app to `RunkayApp`: the registered component name, the Android package path, and the iOS project and scheme.
   - Change the bundle and application IDs to `com.runkay.app`.
   - Testers must reinstall the app. Say so in the report.
   - Check the Android debug build on the emulator.

### C. Configuration and runtime

1. **Environment variables:** `MINKA_*` → `RUNKAY_*`.
   - For one release the code still reads the old name when the new one is missing, and logs a warning. That way the running beta doesn't break before the owner updates the dashboards.
   - Add one helper and one test for this fallback.
   - Update `.env.example`, compose, `render.yaml`, `scripts/beta/*` and `docs/despliegue.md`.
   - Update the Vultr server's environment with `scripts/beta/deploy-api.sh` if the agent has access to it.
   - Update Vercel's variables with the Vercel CLI if it is logged in. Otherwise add the exact list to `OWNER_TODO.md`.
2. **Local `.env*` files on this machine:** they are not versioned. Rename the keys inside them in place and rename `.env.minka-demo` → `.env.runkay-demo`. Never print or commit their values.
3. **Docker:**
   - Rename the services, containers and network.
   - **Keep the existing Postgres volume and data:** give the volume its old name explicitly (`name:`) so compose keeps using it.
   - Default credentials and database names for a **new** setup become `runkay`.
   - Add `scripts/rename-local-db.sh`, which renames an existing local database and role from `minka*` to `runkay*` with `ALTER DATABASE … RENAME` and `ALTER ROLE … RENAME`, after a backup with `scripts/backup.sh`.
   - Run it on this machine, then check that the demo still has its data.
4. **Neon (production database):** do not rename it. It is reached only through `DATABASE_URL`, and nobody sees its name.
5. **Cookies, storage keys and headers:**
   - Accept the old name and the new one for one release, and write only the new one, so nobody is logged out.
   - Add tests for this.

### D. Docs and guards

1. Replace «minka» in every current doc: README, AGENTS, CONTRIBUTING, CLAUDE, FEATURES, `docs/` and the design system.
   - Old PR links stay as they are: GitHub redirects them.
   - Work logs keep their history, but fix any path in them that people still use.
2. Change the guard tests (`brand-name` in web and mobile, `user-facing-brand` in backend, plus one in `@runkay/rules` for the platform): they now fail on any «minka» in code, config or docs, except the list in section 3.
3. In `AGENTS.md`, replace the line «Internal names keep `minka`» with «The project uses `runkay` everywhere; the only remaining `minka` names are listed in docs/rename-internal-runkay section 3».
4. Update HANDOFF.md and PROJECT_STATUS.md.

### E. The local folder (last)

The owner has the project open in VS Code at a folder named `minka-platform`.
1. At the very end, rename it to `runkay-platform`, next to where it is now.
2. Tell the owner to reopen VS Code in the new folder.

## 3. What must keep «minka» (and why)

Keep this list short and tested. Nothing else may keep the old name.

- **Past migrations.** Their class names and the names stored in the migrations table cannot change, or TypeORM would run them again. New migrations use `runkay`.
- **Approved WhatsApp template names (`minka_*`).**
  - Create the same templates with `runkay_*` names and add them to `OWNER_TODO.md` for Meta's approval.
  - The code reads the template names from configuration, so switching is one variable change once Meta approves them.
- **The production database name in Neon** (section 2, C.4).
- **The old-name fallbacks** for environment variables, cookies and headers, for one release. Log in HANDOFF.md when to remove them.
  - Also, for one release: the mobile keychain service `pe.minka.mobile.session`, the old beta cookie salt, `.env.minka-demo` and old `.demo/secrets.json` keys in `scripts/demo.mjs`, old `.env.beta` keys in `scripts/beta/load-env.sh` and `api-env.py`, `minka-db-*` backups in `restore.sh`, the CI secret `MINKA_SUBMODULES_TOKEN`, and the example password `minka_secret` that production still refuses.
  - Moves the code makes from old names: seed accounts `@minka.test` and `admin@minka.pe`, seed texts that said «Minka», the user agent `MinkaApp` of app installs made before the rename, `scripts/rename-local-db.sh`, and the first-run cleanup in `scripts/beta/deploy-api.sh` (`minka-api`, `minka-beta-api`, `/opt/minka`, `~/.ssh/minka-beta-vultr`). Docs name the old containers (`minka-postgres`, `minka-backend`…) and the old app ID `com.minkaapp` so people can remove them.
- **External names that cannot change without moving data or breaking what people have** (decision of 2026-12-20, block C):
  - the beta's resources in the owner's accounts: Vercel project `minka-beta` and its `minka-beta-cyan.vercel.app` domain, R2 bucket `minka-beta`, Neon project `minka-beta`, Meta business portfolio «Minka» and system user `minka-beta`, IAM user `minka-beta-rekognition`, the mailbox `minka.beta@gmail.com` (and its `+` aliases) and its app password label;
  - the Rekognition collection prefix default `minka` and `minka-album-*` collections (they exist in AWS);
  - calendar event UIDs `…@minka` (renaming them duplicates events already in people's calendars);
  - the reserved brand slug `minka` (nobody may register the old name);
  - the two Docker volumes `minka-platform_postgres_data` and `minka-platform_backend_storage` (prefix `RUNKAY_VOLUME_PREFIX`).
- **History:** links to old pull requests and repositories (GitHub redirects them), `docs/HANDOFF.md` and the agent work logs at the end of past instruction documents, these instructions and `docs/rebrand-runkay/`, and «Runkay (formerly Minka)».
- **The guards themselves.** A scan in each repository fails on any other «minka», in any case, in code, config or docs: `packages/rules/src/internal-name.test.ts` (platform), `runkay-backend/src/shared/user-facing-brand.spec.ts`, `runkay-web/src/presentation/brand-name.test.ts` and `runkay-mobile/__tests__/brand-name.test.ts`. Their allow-lists (file and pattern) mirror this section: change both together.

GitHub Actions is paused since 2026-12-20 (owner's decision, PR #74): CI runs only by hand, and every pull request of this work is validated locally (`npm run verify`, `docker compose config --quiet`, the backend e2e on a throwaway database and the checks in CONTRIBUTING.md) with the commands and results written in its description.

## 4. Report

In chat:
- the PRs and the new repository URLs;
- verification results (verify, e2e on a throwaway database, Android build, beta smoke test after deploy);
- the output of `git grep -i minka` with every remaining hit explained by section 3;
- the owner's pending items:
  - Vercel and Vultr variables if they weren't updated;
  - Meta template approval;
  - reinstalling the mobile app.
