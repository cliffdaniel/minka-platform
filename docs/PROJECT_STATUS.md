# Estado de Minka Platform

Verificado el 2026-12-02 con `npm run verify` (14 de 14) desde la raíz. Ese día también corrieron los e2e del backend contra PostgreSQL, los e2e de Playwright de web, sus historias y la revisión de las pantallas de web en el navegador. Mobile corrió lint, tipos y sus pruebas existentes, sin pruebas nuevas por pedido del dueño.

| Repositorio | lint | typecheck / build | pruebas | Notas |
| --- | --- | --- | --- | --- |
| minka-backend | OK | `npm run build` OK | `npm test` OK (132 pruebas en la rama `social-sign-in`) y e2e 8/8 con base desechable; imagen Docker construida | Acceso con redes sociales (2026-12-02); el catálogo demo suma 4 pruebas en su propio PR |
| minka-web | OK | `tsc` y `npm run build` OK | Vitest 163/163 e historias 609/609 (2026-12-02, ajustes del dueño sobre la fase 5); Playwright e2e 6/6 del 2026-12-02 anterior | Sitio público revisado en el navegador a 1440 px; el ancho de 390 px, con las historias en vista móvil |
| packages/rules | OK | `tsc` OK | `node --test` 39/39 | Compartido por backend, web y mobile |
| minka-mobile | OK | `npm run typecheck` OK | `npm test` OK (531/531, todas las historias) | Patrones de distribución aplicados (2026-11-29). Android compila e instala; sin revisión visual en Android ni iOS. |
| plataforma | — | `docker compose config` OK | — | Para las pruebas se levantó solo `postgres`, con bases desechables. |

## Funcionalidades (según FEATURES.md y los commits)

Terminadas e integradas en backend, web y mobile: acceso por rol, panel de bienvenida, publicación de eventos con múltiples modalidades, perfil del organizador con logo y catálogos Storybook. Desde el 2026-11-28 la plataforma es un workspace de npm con Turborepo (un solo lockfile en la raíz; `npm run verify` verifica las tres apps con caché) y todas las pantallas (navegación incluida) se arman con los componentes del catálogo.

Editar y cancelar eventos (2026-11-30, integrado en `main` y `master`): el organizador y el super admin editan un evento hasta que empieza y lo cancelan hasta que termina, en Web y Mobile. El e2e del backend y la revisión en pantalla de web se hicieron el 2026-12-02; falta la de mobile.

Cambiar la contraseña y desactivar organizadores (2026-12-02, integrado en `main` y `master`): cualquier cuenta cambia su contraseña en «Mi cuenta» y el super admin desactiva o reactiva organizadores desde Usuarios, en Web y Mobile.

Acceso con redes sociales (2026-12-02, sin commit): deportistas entran o se registran con Google, Facebook, Apple o Strava en Web. Verificado (después de la corrección de seguridad del vínculo por correo): backend lint, build, 136 pruebas unitarias y e2e 8/8 (5 suites, incluida `oauth.e2e-spec.ts`) con base desechable; `@minka/rules` 39/39; web `tsc`, lint y Vitest 109/109. Sin probar con credenciales reales ni `test:stories` de las historias nuevas. Mobile pendiente.

Ajustes del dueño sobre la fase 5 (2026-12-02, misma rama, sin push): las cinco redes siempre visibles en `/login`, header fijo en el sitio y en el acceso, autocompletado del buscador, `Select` con lista propia del sistema, foto autorizada en el acceso y lo destacado con prioridad para eventos con foto. Los eventos reales de los cuatro organizadores autorizados se cargan solo en la base local (fuera de Git), con los eventos demo en borrador; las tarjetas de disciplinas y los bloques del home también usan fotos autorizadas.

Design System v1, fase 5 (2026-12-02, rama `feat/design-system-v1-fase-5` en mobile, web y plataforma, sin push): mobile con los mismos tokens y nombres que web; acceso, inicio, lista y detalle de eventos con el sistema. Las cinco fases están en ramas locales, sin push, a la espera del OK del dueño para los PR.

Design System v1, fase 4 (2026-12-02, rama `feat/design-system-v1-fase-4`, sin push): panel con barra lateral clara, KPIs con color suave, gráficos por disciplina con los tonos del sistema, tablas y formularios con los radios, sombras y botones del sistema.

Design System v1, fase 3 (2026-12-02, rama `feat/design-system-v1-fase-3`, sin push): acceso y registro con el sistema, redes solo si tienen credenciales en la API y «Tus datos» en Mi cuenta.

Design System v1, fase 2 (2026-12-02, rama `feat/design-system-v1-fase-2`, sin push): lista de eventos con filtros, cuadrícula y paginación; detalle con modalidades, programa, categorías, recorrido e inscripción; página pública del organizador y créditos, todo con el sistema.

Design System v1, fase 1 (2026-12-02, rama `feat/design-system-v1`, sin push): fuente en `docs/design-system/fuente/`, tokens aprobados y fusionados en `tokens.json` (web y mobile), `Button`, `Chip`, `SearchBar`, `EventCover`, `EventCard`, `PublicHeader` y `PublicFooter` con sus historias; el home ya está armado con ellos. Fases 1 a 5 hechas.

Home v4 (2026-12-02, rama `feat/home-v4` en web y plataforma, sin push): el home de la web sigue el diseño aprobado `minka-web/docs/design/home-v4.html` (crema, paisajes en SVG con `EventCover`, filtros de disciplina, ciudad y fecha, datos reales). Fotos con protección: `scripts/check-fotos.mjs` hace fallar el build si hay una foto sin permiso registrado o si el código usa `fotos-dev/`. Tokens experimentales en `minka-web/docs/design/tokens.home-v4.json`, pendientes de aprobación. Las demás pantallas siguen igual hasta el OK del dueño.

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
