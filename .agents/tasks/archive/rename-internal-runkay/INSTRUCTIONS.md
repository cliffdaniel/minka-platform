# Remove the product's previous name from internal names too

On December 20, 2026 the owner decided that the product's previous name must disappear from the project, not only from what users see.

- The rename to Runkay (PR #67) changed every user-facing text and kept internal names on purpose (section 2.2 of `.agents/tasks/archive/rebrand-runkay/INSTRUCTIONS.md`).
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

| Today                                                                            | After                                                                             |
| -------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| GitHub repositories with the previous name                                       | `jdanielarenasv/runkay-platform`, `runkay-backend`, `runkay-web`, `runkay-mobile` |
| Submodule paths and folders with the previous name                               | `runkay-backend/`, `runkay-web/`, `runkay-mobile/`                                |
| npm packages with the previous name                                              | `runkay-backend`, `runkay-web`, `RunkayApp`, `@runkay/rules`                      |
| Environment variables with the previous prefix                                   | `RUNKAY_*`                                                                        |
| Docker services, containers and network with the previous name                   | `runkay-*`                                                                        |
| Files and databases such as the demo env file, the demo database and downloads   | `runkay` everywhere (`.env.runkay-demo`, `runkay_demo`, `runkay-…`)               |
| Classes, functions, comments, test names with the previous name                  | `Runkay`/`runkay`                                                                 |
| Cookie, storage and header names with the previous name                          | `runkay_*`, `x-runkay-*`                                                          |
| Android `applicationId` and iOS bundle ID (the app ID from before December 2026) | `com.runkay.app`                                                                  |
| Native project names (Android package path, iOS `.xcodeproj` and scheme)         | `RunkayApp`                                                                       |

## 2. Blocks

### A. GitHub repositories and submodules

1. Rename the four repositories on GitHub with `gh repo rename`. GitHub keeps redirects from the old names.
2. Update `.gitmodules`: rename the paths and URLs, move the folders with `git mv`, run `git submodule sync`, and set every local remote to the new URL.
3. Update every path that names a folder: Dockerfiles, `docker-compose*.yml`, `turbo.json`, root `package.json` workspaces, `render.yaml`, the `Makefile`, `scripts/`, `.github/` workflows, Vercel settings (`.vercel/`, root directory) and the docs.
4. Rename `.capturas-ds` and other dot folders only if a script refers to them by name, and then update that script too.

### B. Packages and code

1. Rename the npm packages (the rules package becomes `@runkay/rules`), update every import, and regenerate the root `package-lock.json` with `npm install` from the root.
2. Rename identifiers, comments, test names and file names that contain the previous name.
3. **Mobile:**
    - Rename the app to `RunkayApp`: the registered component name, the Android package path, and the iOS project and scheme.
    - Change the bundle and application IDs to `com.runkay.app`.
    - Testers must reinstall the app. Say so in the report.
    - Check the Android debug build on the emulator.

### C. Configuration and runtime

1. **Environment variables:** move them to `RUNKAY_*`.
    - For one release the code still reads the old name when the new one is missing, and logs a warning. That way the running beta doesn't break before the owner updates the dashboards. (Removed on December 20, 2026: the code reads only the `RUNKAY_*` names.)
    - Add one helper and one test for this fallback.
    - Update `.env.example`, compose, `render.yaml`, `scripts/beta/*` and `docs/operations/deployment.md`.
    - Update the Vultr server's environment with `scripts/beta/deploy-api.sh` if the agent has access to it.
    - Update Vercel's variables with the Vercel CLI if it is logged in. Otherwise add the exact list to `OWNER_TODO.md`.
2. **Local `.env*` files on this machine:** they are not versioned. Rename the keys inside them in place and rename the demo env file to `.env.runkay-demo`. Never print or commit their values.
3. **Docker:**
    - Rename the services, containers and network.
    - **Keep the existing Postgres volume and data:** give the volume its old name explicitly (`name:`) so compose keeps using it. (Later replaced: the data was copied to `runkay-platform_postgres_data` and `runkay-platform_backend_storage`, and the volumes from before December 2026 are kept until the owner decides to delete them.)
    - Default credentials and database names for a **new** setup become `runkay`.
    - Add `scripts/rename-local-db.sh`, which renames an existing local database and role to `runkay*` with `ALTER DATABASE … RENAME` and `ALTER ROLE … RENAME`, after a backup with `scripts/backup.sh`.
    - Run it on this machine, then check that the demo still has its data. (Done in December 2026; the script was removed afterwards.)
4. **Neon (production database):** do not rename it. It is reached only through `DATABASE_URL`, and nobody sees its name.
5. **Cookies, storage keys and headers:**
    - Accept the old name and the new one for one release, and write only the new one, so nobody is logged out. (Removed on December 20, 2026: only the `runkay_*` and `x-runkay-*` names work.)
    - Add tests for this.

### D. Docs and guards

1. Replace the previous name in every current doc: README, AGENTS, CONTRIBUTING, CLAUDE, FEATURES, `docs/` and the design system.
    - Old PR links point to the current repositories, and work logs and history lose the previous name too (owner, 2026-12-20).
2. Change the guard tests (`brand-name` in web and mobile, `user-facing-brand` in backend, plus one in `@runkay/rules` for the platform): they now fail on any occurrence of the previous name in code, config or docs, with an empty allow-list (section 3), and build the word without writing it.
3. In `AGENTS.md`, say that internal names were renamed to `runkay` and nothing keeps the previous name (section 3).
4. Update HANDOFF.md and PROJECT_STATUS.md.

### E. The local folder (last)

The owner has the project open in VS Code at a folder with the previous name.

1. At the very end, rename it to `runkay-platform`, next to where it is now.
2. Tell the owner to reopen VS Code in the new folder.

## 3. What keeps the previous name

Nothing keeps the previous name (owner, 2026-12-20).

GitHub Actions is paused since 2026-12-20 (owner's decision, PR #74): CI runs only by hand, and every pull request of this work is validated locally (`npm run verify`, `docker compose config --quiet`, the backend e2e on a throwaway database and the checks in CONTRIBUTING.md) with the commands and results written in its description.

## 4. Report

In chat:

- the PRs and the new repository URLs;
- verification results (verify, e2e on a throwaway database, Android build, beta smoke test after deploy);
- the output of a case-insensitive `git grep` for the previous name, which must be empty (section 3);
- the owner's pending items:
    - Vercel and Vultr variables if they weren't updated;
    - Meta template approval;
    - reinstalling the mobile app.
