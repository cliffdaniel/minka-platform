# Instrucciones para agentes (Codex, Claude Code y otros)

Fuente compartida. Lee primero [CONTRIBUTING.md](CONTRIBUTING.md): estructura, estándar de código, arquitectura DDD/Clean, verificación por repositorio y entrega. Después lee [docs/HANDOFF.md](docs/HANDOFF.md) para saber dónde quedó el trabajo y [FEATURES.md](FEATURES.md) para las funcionalidades y endpoints.

## Contexto rápido

- **Product name:** the product is **Runkay (formerly Minka)**, renamed on December 20, 2026 ([docs/rebrand-runkay/](docs/rebrand-runkay/INSTRUCTIONS.md)). Internal names keep `minka` (section 2.2 of docs/rebrand-runkay/INSTRUCTIONS.md); the product name is Runkay. User-facing text takes the name from `BRAND_NAME` in `@minka/rules` (or says «Runkay» where a constant cannot be used); a test in each app fails if «Minka» reaches a user.
- `minka-platform` es el orquestador (Docker Compose + submódulos Git). Los tres submódulos tienen su propio historial: `minka-backend` (NestJS + PostgreSQL, rama `main`), `minka-web` (Next.js, rama `master`) y `minka-mobile` (React Native, rama `main`).
- La plataforma es un workspace de npm con Turborepo: un solo `package-lock.json` en la raíz para las tres apps (los submódulos no tienen lockfile propio). Instala con `npm ci` en la raíz usando el Node de `.nvmrc`, verifica con `npm run verify` o `npx turbo run <tareas> --filter=<paquete>` (paquetes: `minka-backend`, `minka-web`, `MinkaApp`) y agrega dependencias con `npm install <paquete> -w <paquete>` desde la raíz. Los Dockerfiles se construyen desde la raíz con `turbo prune`.
- Reglas compartidas en `packages/rules` (`@minka/rules`): RUC, WhatsApp, redes sociales, sus mensajes de error y el perfil incompleto. Backend, web y mobile las importan; no las copies en una app. Pruebas con `node:test` dentro del paquete.
- Definición de producto en [docs/producto/](docs/producto/): `01_Vision_del_producto_v0.1.pdf` y `02_Actores_y_roles_v0.1.pdf`. Son **borradores v0.1 sin aprobar**. Úsalos para el alcance y el vocabulario: actores `ACT-xx`, roles `ROL-xx`, escenarios `ESC-xx` y decisiones pendientes `DEC-xx`. Reglas:
  - Minka es para **todo deporte y todo deportista**, con alcance nacional. Ningún texto global (registro, acceso, portada, menús, avisos) se limita a un deporte, a un tipo de deportista o a una ciudad.
  - El MVP no está decidido. No implementes funciones que no estén en el código ni en FEATURES.md sin aprobación del dueño (fotógrafos, clubes, circuitos, pagos, resultados, etc.).
- El Design System vive en [docs/design-system/](docs/design-system/index.html) (tokens en `tokens.json` y `tokens.css`). Web y Mobile lo implementan con Storybook. No se crean colores, tipografías ni componentes fuera de él. No hay archivo Figma propio: no uses Figma como referencia.
- **Trabajo autorizado en curso: demo del deportista** (dic. 2026). El dueño aprobó el alcance, las decisiones y la autonomía descritos en [docs/demo-deportista/](docs/demo-deportista/INSTRUCCIONES.md), incluidos push y merge para ese trabajo. Se lanza con el comando `/demo-deportista`.
- **Trabajo autorizado en curso: rediseño del acceso y entrada con celular** (dic. 2026). El dueño aprobó las referencias, el alcance y la autonomía de [docs/rediseno-acceso/](docs/rediseno-acceso/INSTRUCCIONES.md), incluidos push y merge a `main` para ese trabajo (autorización escrita del 16 de diciembre). Se lanza con el comando `/rediseno-acceso`.
- **Trabajo autorizado en curso: cobros con Yape, firma de documentos, código por WhatsApp y fotos sin comisión** (dic. 2026). El dueño aprobó las decisiones, el alcance y la autonomía de [docs/cobros-firmas/](docs/cobros-firmas/INSTRUCCIONES.md), incluidos push y merge a `main` por bloque para ese trabajo (autorización escrita del 17 de diciembre). Este trabajo amplía FEATURES.md con lo que lista. Se lanza con el comando `/cobros-firmas`.
- **Authorized work in progress: private online beta with the Perú Trail Series 2026 events** (Dec 2026). The owner approved the decisions, scope and autonomy in [docs/beta-launch/](docs/beta-launch/INSTRUCTIONS.md), including push and block-by-block merge into `main` for that work (written authorization of December 17). Run it with the `/beta-launch` command.
- **Authorized work in progress: kit pickup staff, circuits with standings, adult-only selfie search and the mobile app catch-up** (Dec 2026). The owner approved the scope and autonomy in [docs/kits-circuits-mobile/](docs/kits-circuits-mobile/INSTRUCTIONS.md), including push and block-by-block merge into `main` as soon as each block is green (written authorization of December 19). Run it with the `/kits-circuits-mobile` command.
- **Approved work in progress: featured real events, Timón's full space, brands, sponsors, featured podiums and brand subdomains** (Dec 2026). The owner approved the scope in [docs/events-brands/](docs/events-brands/INSTRUCTIONS.md) on December 19. It starts after `/kits-circuits-mobile` finishes. Commit, push and pull requests only: no merge into `main` unless the owner authorizes it in chat. Run it with the `/events-brands` command.
- **Approved work in progress: rename the product to Runkay** (Dec 2026). The owner decided the new name on December 19. [docs/rebrand-runkay/](docs/rebrand-runkay/INSTRUCTIONS.md) renames everything users see and keeps internal `minka` names. It starts after `/events-brands` finishes. Commit, push and pull requests only: no merge into `main` unless the owner authorizes it in chat. Run it with the `/rebrand-runkay` command.
- **Repository language (owner's rule, December 17):** from now on everything in the repository is written in **English**: branch names, code (identifiers, comments, enum values, file names), commits, PR titles and descriptions, migrations, Swagger descriptions, scripts, and documents, skills and commands for agents. Only text that end users see in the app (screens, emails, WhatsApp messages, user-facing errors, legal texts) stays in Spanish. Existing Spanish names are renamed only when the owner asks.
- Diagramas de arquitectura y de base de datos: [docs/diagramas/](docs/diagramas/index.html).
- Componentes: [docs/design-system/inventario.md](docs/design-system/inventario.md) es el contrato de nombres y alcance (Foundations, Atoms, Molecules, Organisms, Templates; sin Pages). Web y Mobile usan los mismos nombres. Los títulos de Storybook y los nombres de componentes van en inglés y los textos visibles en español. Moléculas y organismos son genéricos: si un componente nombra eventos, organizadores o roles, es de producto y va en `Product/` (una prueba lo vigila en web).
- Tokens: `docs/design-system/tokens.json` es la fuente. Web los lee de `minka-web/src/presentation/theme/tokens.css`, que se genera con `node scripts/sync-tokens.mjs` y no se edita a mano. Mobile los define en `minka-mobile/src/theme/tokens.ts`. Una prueba en cada app falla si se desincronizan.
- Tipografía: Geist es la oficial (Geist Mono para código). Web la carga con `next/font` en la app y con archivos locales en Storybook. Mobile la enlaza desde `assets/fonts` con `npx react-native-asset` y la aplica a todo `Text` y `TextInput` con `applyGlobalFont()` (`src/theme/font.ts`). No hay Geist ExtraBold estático: el peso `display` usa Bold en Mobile.

## Reglas que no se pueden fallar

- Revisa `git status` antes de editar y conserva cambios ajenos (de Codex, de Claude o del usuario). Sin `reset --hard`, `clean`, `push --force`, push ni merge sin autorización.
- Un cambio que cruza submódulos se publica primero en el submódulo y luego se actualiza la referencia en la plataforma.
- `minka-backend/dist` es salida de build y no se versiona. Nunca lo agregues con `git add -f`.
- Sin migraciones destructivas, sin `docker compose down -v`, sin cambiar puertos. `DB_SYNC` es `false` por defecto: cada cambio de esquema lleva su migración versionada, registrada en `minka-backend/src/shared/infrastructure/migrations.ts`, y `test/migrations.e2e-spec.ts` debe seguir pasando (el esquema que dejan las migraciones es igual a las entidades). Despliegue y variables: [docs/despliegue.md](docs/despliegue.md).
- Secretos solo por variables de entorno. `.env*` no se versiona.
- No elimines pruebas ni desactives reglas de lint o TypeScript para que algo pase.
- Cada funcionalidad nueva o cambiada se registra en FEATURES.md y cada endpoint en Swagger.

## Varias sesiones

Reparte por área (web, mobile, backend, design system) y no edites los mismos archivos. Si dos agentes trabajan a la vez, usa ramas o `git worktree` separados. Un cambio de contrato de API o de Design System se anota en HANDOFF.md para el otro lado.

## Al terminar un bloque de trabajo

Actualiza [docs/HANDOFF.md](docs/HANDOFF.md) y [docs/PROJECT_STATUS.md](docs/PROJECT_STATUS.md).
