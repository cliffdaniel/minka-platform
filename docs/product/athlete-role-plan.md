# Plan: rename the `runner` role to `athlete`

Status: **approved and implemented on 2026-11-29, on the `rol-athlete` branches**. The choices were:

- path A, expand and contract;
- the pre-sync step;
- also renaming the stories and the `RUNKAY_RUNNER_*` variables.

**Step 3 done on 2026-11-30:** `withCurrentRoles` was removed from web, mobile and `@runkay/rules`. The backend now answers `athlete`, and no app stores the role: web stores only the token in a cookie, mobile stores the id and the token in the keychain, and both ask `/auth/me` for the role. The backend keeps the migration and the pre-sync step, which convert databases that still have `runner`.

Since Phase 1 the interface already shows «Deportista». This plan changes the **technical identifier** in the database, the API and the code, so it matches the product: Runkay is for every sport, and a `runner` account does not represent a swimmer or a cyclist.

## 1. What changes and what does not

| Changes                                                                                                                  | Does not change                                                                      |
| ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| Value of the PostgreSQL enum `users_role_enum`: `runner` becomes `athlete`                                               | The ids, emails, passwords and sessions of the accounts                              |
| `UserRole.RUNNER = 'runner'` becomes `UserRole.ATHLETE = 'athlete'` (backend), and the `UserRole` type in web and mobile | The visible texts: they already say «Deportista»                                     |
| The `role` value in API responses (`/auth/*`, `/dashboard`, `/users`) and the Swagger enum                               | The API routes and the shape of the responses                                        |
| The e2e test variables `RUNKAY_RUNNER_*`, which become `RUNKAY_ATHLETE_*`                                                | The proper names in the sample data, such as «Club Misti Runners»                    |
|                                                                                                                          | The `AS runner` stages in the Dockerfiles: they are Docker stage names, not the role |

Actual count of the identifier (excluding proper names and Docker stages): **11 files in backend, 19 in web and 18 in mobile**. The ~90 matches the prompt estimated included those false positives. `packages/rules` does not use the role.

## 2. Files affected per repository

### runkay-backend

- **Domain and entity:**
    - `src/modules/users/domain/user-role.ts`: `RUNNER` becomes `ATHLETE = 'athlete'`.
    - `src/modules/users/domain/entities/user.entity.ts`: the enum's default value.
- **Sign-up:** `src/modules/auth/auth.service.ts`, which creates public accounts as athletes.
- **Demo data:** `src/seed/demo-data.ts`.
- **New migration:** `src/modules/users/infrastructure/migrations/rename-runner-role-to-athlete<timestamp>.ts`, registered in `src/shared/infrastructure/database.config.ts`.
- **Startup with sync:** a pre-sync step (see 3.2), in `database.config.ts` or in the `TypeOrmModule` factory.
- **Tests:**
    - Unit: `auth.service.spec.ts`, `get-dashboard-stats.spec.ts`, `get-organizer-page.spec.ts` and `get-organizer-profile.spec.ts`.
    - e2e: `test/app.e2e-spec.ts` and `test/roles.e2e-spec.ts`.
- **Documentation:** `README.md` (sign-up and role migration) and Swagger. Swagger updates itself, because it uses `enum: UserRole`.
- **Unchanged:** `define-user-roles.migration.ts`. It is history and is not edited (see 3.3).

### runkay-web

- **Types:** `src/domain/entities/index.ts` (`UserRole` and `Exclude<UserRole, 'runner'>` in the history).
- **Role logic:**
    - `src/presentation/components/Navigation/dashboard-routes.ts` (`dashboardRoles` and `canShowPublish`);
    - `src/presentation/components/ui/Indicators.tsx` (`roles`);
    - `src/presentation/components/Dashboard/DashboardView.tsx`;
    - `app/(panel)/panel/events/page.tsx` and `events/new/page.tsx`.
- **Tests and stories:**
    - `ui.test.ts`, `list-filters.test.ts` and `tests/dashboard-navigation.spec.ts` (Playwright, with `RUNKAY_RUNNER_*`);
    - `src/stories/fixtures/demo.ts` (`accounts.runner`);
    - stories of `RoleBadge`, `AccountMenu`, `AppSidebar`, `AppTabBar`, `AppTopBar`, `DashboardShell`, `DashboardView` and `UsersTable`.
- **Documentation:** `README.md` (`RUNKAY_RUNNER_*`).

### runkay-mobile

- **Tipos:** `src/domain/entities/index.ts`.
- **Role logic:**
    - `src/presentation/components/ui/RoleBadge/RoleBadge.tsx` (label and tone);
    - `src/presentation/navigation/dashboard-routes.ts` and `DashboardNavigator.tsx`;
    - `src/presentation/screens/DashboardScreen.tsx`;
    - `src/presentation/components/Dashboard/DashboardHome.tsx`.
- **Tests and stories:**
    - `__tests__/App.test.tsx`, `dashboard-views.test.tsx` and `managed-organizer-profile.test.tsx`;
    - `src/stories/fixtures/demo.ts`;
    - stories of `RoleBadge`, `AccountMenu`, `AppDashboardLayout`, `AppSidebar`, `AppTabBar`, `AppTopBar`, `DashboardHome` and `UsersListView`.
- **Story renames (optional):** `RegisterRunner` and `Runner` would become `RegisterAthlete` and `Athlete`, in web and mobile.

### Platform (documentation)

- `FEATURES.md` (roles table and «`runner` role»).
- `docs/operations/dev-users.md`.
- `docs/architecture/database.html` (values of `users.role`).
- `docs/design-system/inventario.md`, `index.html`, `patrones.html` and `preview.js` (since retired: the design system now lives in runkay-web's Storybook).
- `docs/handoff.md` and `docs/project-status.md`.

## 3. Migration

### 3.1 SQL

PostgreSQL 16 (the one in the compose file) allows renaming an enum value. The change is atomic and does not rewrite the table. The rows and the column's default value point to the value by its OID, so they read `athlete` without an `UPDATE`.

```ts
export class RenameRunnerRoleToAthlete<timestamp> implements MigrationInterface {
    async up(queryRunner: QueryRunner) {
        await queryRunner.query(`
            DO $$ BEGIN
                IF EXISTS (SELECT 1 FROM pg_enum e JOIN pg_type t ON t.oid = e.enumtypid
                           WHERE t.typname = 'users_role_enum' AND e.enumlabel = 'runner') THEN
                    ALTER TYPE users_role_enum RENAME VALUE 'runner' TO 'athlete';
                END IF;
            END $$`);
    }

    async down(queryRunner: QueryRunner) {
        await queryRunner.query(`
            DO $$ BEGIN
                IF EXISTS (SELECT 1 FROM pg_enum e JOIN pg_type t ON t.oid = e.enumtypid
                           WHERE t.typname = 'users_role_enum' AND e.enumlabel = 'athlete') THEN
                    ALTER TYPE users_role_enum RENAME VALUE 'athlete' TO 'runner';
                END IF;
            END $$`);
    }
}
```

- **Idempotent:** if the value was already renamed, it does nothing. That way it can also run in the pre-sync step (3.2).
- **Non-destructive:** it deletes no rows, types or columns.
- **Test:** an e2e test with a throwaway database creates a `runner` account with the previous schema, runs `up`, checks `athlete`, runs `down` and checks `runner`.

### 3.2 Main risk: `DB_SYNC=true`

Today `migrationsRun` is only enabled with `DB_SYNC=false` (`database.config.ts`), and the compose file uses `DB_SYNC=true` by default. If only the entity changes, TypeORM's sync tries to recreate the enum and convert the column with `role::text::users_role_enum`. Rows with `runner` fail, the transaction rolls back and **the backend does not start**.

**Proposal:** before starting TypeORM, run the same idempotent SQL over a short `pg` connection, in the `TypeOrmModule` factory. It works the same with `DB_SYNC=true` and `false`, and does not depend on the order of earlier migrations. On a new database the type does not exist yet, the block does nothing and the sync creates the enum already with `athlete`.

Alternative: document that each existing database must run once with `DB_SYNC=false DB_MIGRATIONS_RUN=true` before deploying. It is more fragile: one developer who skips it is enough for their backend not to start.

### 3.3 The `define-user-roles` migration already uses `athlete`

Its `down` creates a `users_role_previous` type with `athlete` (the old role) and converts with `ELSE 'athlete'`. **There is no conflict:**

- That `down` reads `role::text` and everything that is not `super_admin` or `organizer` goes to `athlete` of the previous type. It works the same whether the column says `runner` or `athlete`.
- Reverting the two migrations in order (`RenameRunnerRoleToAthlete.down` and then `DefineUserRoles.down`) leaves the database as it was before both.
- There is no need to edit that migration, and it must not be edited: it already ran on existing databases.

## 4. Effect on data and sessions

- **Existing accounts:** they keep their id, email, password, profile and events. Only the enum label changes.
- **Active sessions:** they stay valid.
    - The `auth_sessions` table does not store the role.
    - `SessionGuard` reads the role from `users` on every request.
    - Web stores only the token in the cookie, and mobile only the id and the token in the keychain. Both ask `/auth/me` when restoring the session.
- **Risk:** a client with the **previous** code would receive `athlete` and not recognize it: `dashboardRoles['athlete']` does not exist and the dashboard would fail. It affects an old deployed web and any installed mobile build. The app is not in the stores yet, so today the risk is limited to development builds.
- **Profile history:** `organizer_profile_changes."editorRole"` is text, not the enum, and only stores `organizer` or `super_admin`, because only they can edit a profile. It needs no migration. Still, the migration should check that there are no rows with `runner`.

## 5. Release order

The prompt asks for backend first and then web and mobile. With that order, between the backend deployment and the clients', the old web receives `athlete` and fails. There are two paths:

**A. Expand and contract (recommended if there is any deployed environment or installed builds)**

1. **Web and mobile tolerate both values.** `normalizeRole` is added to the API client, which converts `runner` into `athlete`, and the internal type becomes `athlete`. It is published in the submodules and then the reference in the platform.
2. **Backend:** enum, migration, pre-sync step and Swagger. It is published in the submodule and then the reference. When it is deployed, the step 1 clients already understand the response.
3. **Cleanup:** when no previous client is left, `normalizeRole` is removed.

**B. Coordinated release (if there are no deployed environments yet)**

1. Backend, web and mobile in a single platform deployment. The backend submodule is still published first, then web and mobile, and at the end a single reference in the platform.
2. It is simpler, but a half-deployed environment fails until it finishes.

In both paths, each submodule goes on its own branch (`rol-athlete`). The submodule is published before the reference in the platform, and nothing is merged without the owner's OK.

## 6. Proposed verification

- **Backend:** lint, build, unit tests and e2e with a throwaway database. The e2e covers `up` and `down` on an existing account and a session opened before migrating.
- **Web:** lint, `tsc`, Vitest, `test:stories` and the Playwright e2e with `RUNKAY_ATHLETE_*`.
- **Mobile:** lint, typecheck and the existing tests, without an emulator, as the owner asked.
- **Platform:** `npm run verify` and `docker compose config`.
- **Startup:** check that the backend starts with `DB_SYNC=true` on a copy of a database with `runner` accounts. This is the risk in 3.2, and the test requires starting the database, so it needs the owner's OK.

## 7. Decisions for the owner

1. **Is the rename approved** to `athlete`? Or do you prefer another identifier, such as `sportsperson` or `member`?
2. **Path A or B?** It depends on whether there is any deployed environment or mobile builds outside the development machines.
3. **Is the pre-sync step added** (3.2)? Or do you prefer the documented alternative?
4. **Are the stories also renamed** (`Runner` to `Athlete`) and the `RUNKAY_RUNNER_*` variables?
