# Estado de Minka Platform

Verificado el 2026-12-02 con `npm run verify` (14 de 14) desde la raíz. Ese día también corrieron los e2e del backend contra PostgreSQL, los e2e de Playwright de web, sus historias y la revisión de las pantallas de web en el navegador. Mobile corrió lint, tipos y sus pruebas existentes, sin pruebas nuevas por pedido del dueño.

| Repositorio | lint | typecheck / build | pruebas | Notas |
| --- | --- | --- | --- | --- |
| minka-backend | OK | `npm run build` OK | `npm test` OK (79 pruebas, 2026-12-02 con el catálogo demo) y e2e 6/6 con base desechable; imagen Docker construida | e2e de editar y cancelar eventos, contraseña y desactivación |
| minka-web | OK | `tsc` y `npm run build` OK | Vitest 79/79, Playwright e2e 6/6 y 549 historias OK | Pantallas revisadas a 1440 y 390 px el 2026-12-02 (Usuarios, Mi cuenta, eventos, editar y cancelar). |
| packages/rules | OK | `tsc` OK | `node --test` 37/37 | Compartido por backend, web y mobile |
| minka-mobile | OK | `npm run typecheck` OK | `npm test` OK (531/531, todas las historias) | Patrones de distribución aplicados (2026-11-29). Android compila e instala; sin revisión visual en Android ni iOS. |
| plataforma | — | `docker compose config` OK | — | Para las pruebas se levantó solo `postgres`, con bases desechables. |

## Funcionalidades (según FEATURES.md y los commits)

Terminadas e integradas en backend, web y mobile: acceso por rol, panel de bienvenida, publicación de eventos con múltiples modalidades, perfil del organizador con logo y catálogos Storybook. Desde el 2026-11-28 la plataforma es un workspace de npm con Turborepo (un solo lockfile en la raíz; `npm run verify` verifica las tres apps con caché) y todas las pantallas (navegación incluida) se arman con los componentes del catálogo.

Editar y cancelar eventos (2026-11-30, integrado en `main` y `master`): el organizador y el super admin editan un evento hasta que empieza y lo cancelan hasta que termina, en Web y Mobile. El e2e del backend y la revisión en pantalla de web se hicieron el 2026-12-02; falta la de mobile.

Cambiar la contraseña y desactivar organizadores (2026-12-02, integrado en `main` y `master`): cualquier cuenta cambia su contraseña en «Mi cuenta» y el super admin desactiva o reactiva organizadores desde Usuarios, en Web y Mobile.

Las fases 0 a 4 de PROMPT_v2 están integradas en `main` y `master` desde el 2026-11-29, sin otras ramas de trabajo abiertas. Lo pendiente está al final de HANDOFF.md.

Rol `athlete` (2026-11-29, rama `rol-athlete`): el identificador `runner` pasó a `athlete` en la base, la API y las apps, con una migración idempotente. La compatibilidad temporal con `runner` en los clientes se quitó el 2026-11-30 (rama `quitar-runner`).

Portada de una página (2026-11-29, rama `portada`): textos para todo deporte y alcance nacional, SEO y Open Graph. Faltan los términos y la política de privacidad.

Dashboard pulido (2026-11-29, rama `dashboard-pulido`): indicadores con variación por rol (`GET /api/dashboard/stats`), gráficos `BarChart` y `DonutChart` (Mobile con `react-native-svg`), tiempo relativo en la actividad y datos de demostración con `npm run seed:demo`. Sin revisión en pantalla.

Textos inclusivos (2026-11-29): el rol `runner` se muestra como «Deportista» y el registro, el acceso y la frase de mobile ya no se limitan a un deporte ni a una ciudad. La portada se ajusta en la Fase 3.

## Deuda y riesgos conocidos

- `DB_SYNC=true` por defecto en `docker-compose.yml`: el esquema se sincroniza solo, sin migraciones versionadas por defecto.
- Backend: las rutas y la persistencia se prueban con e2e, que requieren una base PostgreSQL (`DATABASE_URL`); `npm test` solo corre las unitarias de casos de uso y servicios.
- Node local 22.12.0, pero Mobile pide 22.13 o superior. Las pruebas pasaron igual.
- La base local ya está migrada (5 migraciones, `admin` → `super_admin`) y no contiene organizadores ni eventos.
