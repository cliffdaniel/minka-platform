# Plan: renombrar el rol `runner` a `athlete`

Estado: **aprobado e implementado el 2026-11-29, en las ramas `rol-athlete`**. Se eligió:
- el camino A, expandir y contraer;
- el paso previo a la sincronización;
- renombrar también las historias y las variables `RUNKAY_RUNNER_*`.

**Paso 3 hecho el 2026-11-30:** se quitó `withCurrentRoles` de web, de mobile y de `@runkay/rules`. El backend ya responde `athlete`, y ninguna app guarda el rol: web guarda solo el token en una cookie, mobile el id y el token en el llavero, y las dos piden el rol a `/auth/me`. El backend conserva la migración y el paso previo a la sincronización, que convierten las bases que todavía tengan `runner`.

Desde la Fase 1 la interfaz ya muestra «Deportista». Este plan cambia el **identificador técnico** en la base de datos, la API y el código, para que coincida con el producto: Runkay es para todo deporte y una cuenta de `runner` no representa a una nadadora ni a un ciclista.

## 1. Qué cambia y qué no

| Cambia | No cambia |
| --- | --- |
| Valor del enum de PostgreSQL `users_role_enum`: `runner` pasa a `athlete` | Los ids, correos, contraseñas y sesiones de las cuentas |
| `UserRole.RUNNER = 'runner'` pasa a `UserRole.ATHLETE = 'athlete'` (backend), y el tipo `UserRole` de web y mobile | Los textos visibles: ya dicen «Deportista» |
| El valor `role` en las respuestas de la API (`/auth/*`, `/dashboard`, `/users`) y el enum de Swagger | Las rutas de la API y la forma de las respuestas |
| Las variables de prueba e2e `RUNKAY_RUNNER_*`, que pasan a `RUNKAY_ATHLETE_*` | Los nombres propios de los datos de ejemplo, como «Club Misti Runners» |
| | Las etapas `AS runner` de los Dockerfile: son nombres de etapa de Docker, no el rol |

Conteo real del identificador (sin nombres propios ni etapas de Docker): **11 archivos en backend, 19 en web y 18 en mobile**. Las ~90 coincidencias que estimaba el prompt incluían esos falsos positivos. `packages/rules` no usa el rol.

## 2. Archivos afectados por repositorio

### runkay-backend
- **Dominio y entidad:**
  - `src/modules/users/domain/user-role.ts`: `RUNNER` pasa a `ATHLETE = 'athlete'`.
  - `src/modules/users/domain/entities/user.entity.ts`: el valor por defecto del enum.
- **Registro:** `src/modules/auth/auth.service.ts`, que crea las cuentas públicas como deportista.
- **Datos de demostración:** `src/seed/demo-data.ts`.
- **Migración nueva:** `src/modules/users/infrastructure/migrations/rename-runner-role-to-athlete<timestamp>.ts`, registrada en `src/shared/infrastructure/database.config.ts`.
- **Arranque con sincronización:** un paso previo a la sincronización (ver 3.2), en `database.config.ts` o en la fábrica de `TypeOrmModule`.
- **Pruebas:**
  - Unitarias: `auth.service.spec.ts`, `get-dashboard-stats.spec.ts`, `get-organizer-page.spec.ts` y `get-organizer-profile.spec.ts`.
  - e2e: `test/app.e2e-spec.ts` y `test/roles.e2e-spec.ts`.
- **Documentación:** `README.md` (registro y migración de roles) y Swagger. Swagger se actualiza solo, porque usa `enum: UserRole`.
- **Sin cambios:** `define-user-roles.migration.ts`. Es historia y no se edita (ver 3.3).

### runkay-web
- **Tipos:** `src/domain/entities/index.ts` (`UserRole` y `Exclude<UserRole, 'runner'>` en el historial).
- **Lógica por rol:**
  - `src/presentation/components/Navigation/dashboard-routes.ts` (`dashboardRoles` y `canShowPublish`);
  - `src/presentation/components/ui/Indicators.tsx` (`roles`);
  - `src/presentation/components/Dashboard/DashboardView.tsx`;
  - `app/(dashboard)/dashboard/eventos/page.tsx` y `eventos/nuevo/page.tsx`.
- **Pruebas e historias:**
  - `ui.test.ts`, `list-filters.test.ts` y `tests/dashboard-navigation.spec.ts` (Playwright, con `RUNKAY_RUNNER_*`);
  - `src/stories/fixtures/demo.ts` (`accounts.runner`);
  - historias de `RoleBadge`, `AccountMenu`, `AppSidebar`, `AppTabBar`, `AppTopBar`, `DashboardShell`, `DashboardView` y `UsersTable`.
- **Documentación:** `README.md` (`RUNKAY_RUNNER_*`).

### runkay-mobile
- **Tipos:** `src/domain/entities/index.ts`.
- **Lógica por rol:**
  - `src/presentation/components/ui/RoleBadge/RoleBadge.tsx` (etiqueta y tono);
  - `src/presentation/navigation/dashboard-routes.ts` y `DashboardNavigator.tsx`;
  - `src/presentation/screens/DashboardScreen.tsx`;
  - `src/presentation/components/Dashboard/DashboardHome.tsx`.
- **Pruebas e historias:**
  - `__tests__/App.test.tsx`, `dashboard-views.test.tsx` y `managed-organizer-profile.test.tsx`;
  - `src/stories/fixtures/demo.ts`;
  - historias de `RoleBadge`, `AccountMenu`, `AppDashboardLayout`, `AppSidebar`, `AppTabBar`, `AppTopBar`, `DashboardHome` y `UsersListView`.
- **Renombres de historias (opcionales):** `RegisterRunner` y `Runner` pasarían a `RegisterAthlete` y `Athlete`, en web y mobile.

### Plataforma (documentación)
- `FEATURES.md` (tabla de roles y «rol `runner`»).
- `docs/DEV_USERS.md`.
- `docs/diagramas/base-de-datos.html` (valores de `users.role`).
- `docs/design-system/inventario.md`, `index.html`, `patrones.html` y `preview.js`.
- `docs/HANDOFF.md` y `docs/PROJECT_STATUS.md`.

## 3. Migración

### 3.1 SQL

PostgreSQL 16 (el del compose) permite renombrar un valor del enum. El cambio es atómico y no reescribe la tabla. Las filas y el valor por defecto de la columna apuntan al valor por su OID, así que pasan a leerse `athlete` sin un `UPDATE`.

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

- **Idempotente:** si el valor ya se renombró, no hace nada. Así puede correr también en el paso previo a la sincronización (3.2).
- **No destructiva:** no borra filas, tipos ni columnas.
- **Prueba:** un e2e con base desechable crea una cuenta `runner` con el esquema anterior, corre `up`, comprueba `athlete`, corre `down` y comprueba `runner`.

### 3.2 Riesgo principal: `DB_SYNC=true`

Hoy `migrationsRun` solo se activa con `DB_SYNC=false` (`database.config.ts`), y el compose usa `DB_SYNC=true` por defecto. Si solo se cambia la entidad, la sincronización de TypeORM intenta recrear el enum y convertir la columna con `role::text::users_role_enum`. Las filas con `runner` fallan, la transacción se revierte y **el backend no arranca**.

**Propuesta:** antes de iniciar TypeORM, correr el mismo SQL idempotente con una conexión `pg` corta, en la fábrica de `TypeOrmModule`. Funciona igual con `DB_SYNC=true` y con `false`, y no depende del orden de las migraciones anteriores. En una base nueva, el tipo todavía no existe, el bloque no hace nada y la sincronización crea el enum ya con `athlete`.

Alternativa: documentar que cada base existente debe correr una vez con `DB_SYNC=false DB_MIGRATIONS_RUN=true` antes de desplegar. Es más frágil: basta un desarrollador que no lo haga para que su backend no arranque.

### 3.3 La migración `define-user-roles` ya usa `athlete`

Su `down` crea un tipo `users_role_previous` con `athlete` (el rol antiguo) y convierte con `ELSE 'athlete'`. **No hay conflicto:**
- Ese `down` lee `role::text` y todo lo que no es `super_admin` ni `organizer` va a `athlete` del tipo anterior. Funciona igual si la columna dice `runner` o `athlete`.
- Revertir las dos migraciones en orden (`RenameRunnerRoleToAthlete.down` y después `DefineUserRoles.down`) deja la base como estaba antes de ambas.
- No hace falta editar esa migración, y no se debe: ya corrió en las bases existentes.

## 4. Efecto en los datos y en las sesiones

- **Cuentas existentes:** conservan id, correo, contraseña, perfil y eventos. Solo cambia la etiqueta del enum.
- **Sesiones activas:** siguen válidas.
  - La tabla `auth_sessions` no guarda el rol.
  - `SessionGuard` lee el rol desde `users` en cada pedido.
  - Web guarda solo el token en la cookie, y mobile solo el id y el token en el llavero. Los dos piden `/auth/me` al restaurar la sesión.
- **Riesgo:** un cliente con el código **anterior** recibiría `athlete` y no lo reconocería: `dashboardRoles['athlete']` no existe y el panel fallaría. Afecta a una web antigua desplegada y a cualquier build de mobile instalada. La app todavía no está en las tiendas, así que hoy el riesgo se limita a builds de desarrollo.
- **Historial del perfil:** `organizer_profile_changes."editorRole"` es texto, no el enum, y solo guarda `organizer` o `super_admin`, porque solo ellos pueden editar un perfil. No necesita migración. Igual conviene que la migración compruebe que no haya filas con `runner`.

## 5. Orden de publicación

El prompt pide backend primero y después web y mobile. Con ese orden, entre el despliegue del backend y el de los clientes, la web antigua recibe `athlete` y falla. Hay dos caminos:

**A. Expandir y contraer (recomendado si hay algún entorno desplegado o builds instaladas)**
1. **Web y mobile toleran los dos valores.** En el cliente de la API se agrega `normalizeRole`, que convierte `runner` en `athlete`, y el tipo interno pasa a `athlete`. Se publica en los submódulos y después la referencia en la plataforma.
2. **Backend:** enum, migración, paso previo a la sincronización y Swagger. Se publica en el submódulo y después la referencia. Al desplegarlo, los clientes del paso 1 ya entienden la respuesta.
3. **Limpieza:** cuando no quede ningún cliente anterior, se quita `normalizeRole`.

**B. Publicación coordinada (si todavía no hay entornos desplegados)**
1. Backend, web y mobile en un solo despliegue de la plataforma. Igual se publica primero el submódulo del backend, después web y mobile, y al final una sola referencia en la plataforma.
2. Es más simple, pero un entorno a medio desplegar falla hasta que termina.

En los dos caminos, cada submódulo va en su rama (`rol-athlete`). Se publica el submódulo antes que la referencia en la plataforma, y no se hace merge sin el OK del dueño.

## 6. Verificación propuesta

- **Backend:** lint, build, pruebas unitarias y e2e con base desechable. El e2e cubre `up` y `down` sobre una cuenta existente y una sesión abierta antes de migrar.
- **Web:** lint, `tsc`, Vitest, `test:stories` y el e2e de Playwright con `RUNKAY_ATHLETE_*`.
- **Mobile:** lint, typecheck y las pruebas existentes, sin emulador, como pidió el dueño.
- **Plataforma:** `npm run verify` y `docker compose config`.
- **Arranque:** comprobar que el backend arranca con `DB_SYNC=true` sobre una copia de una base con cuentas `runner`. Este es el riesgo de 3.2, y la prueba requiere levantar la base, así que necesita el OK del dueño.

## 7. Decisiones para el dueño

1. **¿Se aprueba el renombre** a `athlete`? ¿O prefieres otro identificador, como `sportsperson` o `member`?
2. **¿Camino A o B?** Depende de si existe algún entorno desplegado o builds de mobile fuera de los equipos de desarrollo.
3. **¿Se agrega el paso previo a la sincronización** (3.2)? ¿O prefieres la alternativa documentada?
4. **¿Se renombran también las historias** (`Runner` a `Athlete`) y las variables `RUNKAY_RUNNER_*`?
