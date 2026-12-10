# Estado de Minka Platform

Verificado el 2026-12-06 con `npm run verify` (14 de 14) desde la raíz, en la rama `feat/beta-legal-despliegue-metricas` (Bloques D1, D2 y D3 de la beta: textos legales, despliegue seguro y métricas). Los e2e del backend (12 suites, 32 pruebas) corrieron contra PostgreSQL local (D3); en D2, contra una base vacía nueva, como en el CI. Las imágenes Docker de backend y web se construyeron y arrancaron (2026-12-06). Antes, verificado el 2026-12-04 (Bloques A, B y C).

| Repositorio | lint | typecheck / build | pruebas | Notas |
| --- | --- | --- | --- | --- |
| minka-backend | OK | `npm run build` OK | `npm test` 210/210 y e2e 32/32 (12 suites, incluidas `migrations`, `security` y `metrics`) (2026-12-06) | Migraciones probadas en base vacía, copia de la base local y base creada con `DB_SYNC`: esquema igual a las entidades y sin pérdida de datos. Imagen construida y sana sobre base vacía y sobre una copia restaurada |
| minka-web | OK | `tsc` y `npm run build` OK | Vitest 37 archivos (190); historias 660/660 (D3, 2026-12-06); Playwright e2e 6/6 del 2026-12-02 (no se volvió a correr) | Imagen construida con `NEXT_PUBLIC_API_URL`, sana, con cabeceras de seguridad; no arranca sin sus variables en producción |
| packages/rules | OK | `tsc` OK | `node --test` 75/75 (2026-12-09) | Compartido por backend, web y mobile |
| minka-mobile | OK | `npm run typecheck` OK | `npm test` 574/574 (todas las historias) | Sin revisión en emulador, por pedido del dueño (solo web) |
| plataforma | — | `docker compose config` OK | Respaldo y restauración probados sobre una base desechable; `restore.sh` vuelto a probar el 2026-12-09 tras revisar todo antes de crear la base | CI (`.github/workflows/ci.yml`) en verde en minka-platform#10 desde el 2026-12-07, con el secreto `MINKA_SUBMODULES_TOKEN` que creó el dueño |

Correcciones del 2026-12-09 en esta rama (revisión de código): `isDocumentType` ya no acepta claves heredadas como `constructor` (daba 500 en el Libro de Reclamaciones) y `scripts/restore.sh` revisa la carpeta, las sumas, la URL y el `.dump` antes de crear la base. Detalle en HANDOFF.md.

## Pull requests (2026-12-09)

Todos abiertos, sin conflictos y **sin merge**: nadie los mergea sin el OK del dueño. Backend, web y mobile no tienen CI propio; los cubre el CI de la plataforma con los mismos commits.

| Bloque | Plataforma | Backend | Web | Mobile | Base |
| --- | --- | --- | --- | --- | --- |
| D: legal, despliegue y métricas (esta rama) | [#10](https://github.com/cliffdaniel/minka-platform/pull/10), CI en verde | [#4](https://github.com/cliffdaniel/minka-backend/pull/4) `34e366db` | [#9](https://github.com/cliffdaniel/minka-web/pull/9) `4550b0a` | [#5](https://github.com/cliffdaniel/minka-mobile/pull/5) `4543aca` | `feat/beta-organizador-evento` |
| E: fotógrafos y venta de fotos (sale de esta rama) | [#11](https://github.com/cliffdaniel/minka-platform/pull/11), CI en verde | [#5](https://github.com/cliffdaniel/minka-backend/pull/5) `258dee5d` | [#10](https://github.com/cliffdaniel/minka-web/pull/10) `48b3160` | sin cambios | `feat/beta-legal-despliegue-metricas` |

Orden para integrar: la cadena anterior (minka-platform#3 a #9, de Home v4 a los bloques A a C, con sus PR de submódulo), después el bloque D y al final el E; en cada bloque, primero los submódulos y al final la plataforma. El estado del bloque E está en PROJECT_STATUS.md de la rama `feat/beta-fotografos`.

## Funcionalidades (según FEATURES.md y los commits)

Beta, Bloque D3: métricas y reportes (2026-12-06, rama `feat/beta-legal-despliegue-metricas`, en PR: minka-platform#10, minka-backend#4, minka-web#9 y minka-mobile#5): resumen de cada evento (seis cifras, cupo por modalidad, inscripciones por día y modalidades más elegidas), ingresos e inscripciones del organizador en el inicio, totales de la plataforma y ranking para el super administrador (sin datos personales), y reportes CSV de inscritos, ingresos por evento y por mes. Todo calculado en la API con consultas agregadas (módulo `metrics`, índices nuevos), sin seguimiento de visitas ni cookies. Mobile muestra las tarjetas en el programa del evento y en el inicio del organizador (sin revisión en emulador).

Beta, Bloque D2: despliegue seguro (2026-12-06, rama `feat/beta-legal-despliegue-metricas`, en PR: minka-platform#10, minka-backend#4, minka-web#9 y minka-mobile#5): `DB_SYNC=false` por defecto con migraciones al arrancar (base vacía, copia local y base sincronizada probadas), CORS por `MINKA_ALLOWED_ORIGINS`, helmet, Swagger apagado en producción, límites de intentos verificados con e2e, arranque que falla con un mensaje claro si faltan variables (API y web), imágenes sin privilegios ni devDependencies con `HEALTHCHECK`, CI de pull requests, respaldo y restauración probados. Todo en [docs/despliegue.md](despliegue.md), con los pendientes de infraestructura del dueño.

Beta, Bloque D1: textos legales (2026-12-06, rama `feat/beta-legal-despliegue-metricas`, en PR: minka-platform#10, minka-backend#4, minka-web#9 y minka-mobile#5): `/terminos` y `/privacidad` como borradores con el aviso «Borrador sujeto a revisión legal» y «POR COMPLETAR» donde faltan datos; datos de la empresa desde variables de entorno; casilla obligatoria de consentimiento en el registro, la activación de organizadores y la inscripción (Web y Mobile), con la versión y la fecha guardadas; paso de aceptación antes del panel para cuentas sin la versión vigente; Libro de Reclamaciones virtual con constancia por correo y lista para el super administrador. Sin `/cookies`: solo hay cookies necesarias. Lista para el abogado en `docs/legal/`.

Beta, Bloque C: evento público e inscripción (2026-12-04, misma rama, sin commit ni push): precio, cupo y fecha límite por modalidad; inscripción en línea sin pago (gratis confirmada al instante, con precio pendiente hasta que el organizador confirma); cupos seguros ante inscripciones simultáneas; panel de inscritos con cuatro cifras, filtros, confirmar o cancelar y CSV; Open Graph del evento; mobile con detalle e inscripción.

Beta, Bloque B: olvidé mi contraseña (2026-12-04, misma rama, sin commit ni push): enlace de un solo uso de 1 hora para todos los roles, sin revelar si el correo existe, que cierra todas las sesiones; límite por IP real del cliente (clave `MINKA_PROXY_KEY`) y por correo; correo por SMTP con cualquier proveedor, aún sin elegir. Mobile pide el enlace; el enlace abre la web (enlaces profundos pendientes).

Beta, Bloque A: organizador (2026-12-04, rama `feat/beta-organizador-evento` en los tres submódulos y la plataforma, sin commit ni push): invitación de organizadores con enlace de un solo uso de 7 días (puerto `MailSender`, por ahora solo el adaptador de log), datos de cobro privados (Yape, titular, instrucciones) y «Mis eventos» con etapas, publicar, despublicar y duplicar; permisos cubiertos con e2e. Ver FEATURES.md. Bloques B (recuperar contraseña) y C (evento público e inscripción) pendientes del OK del dueño.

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

Portada de una página (2026-11-29, rama `portada`): textos para todo deporte y alcance nacional, SEO y Open Graph. Los términos y la política de privacidad llegaron como borrador en el Bloque D1 (2026-12-06).

Dashboard pulido (2026-11-29, rama `dashboard-pulido`): indicadores con variación por rol (`GET /api/dashboard/stats`), gráficos `BarChart` y `DonutChart` (Mobile con `react-native-svg`), tiempo relativo en la actividad y datos de demostración con `npm run seed:demo`. Sin revisión en pantalla.

Textos inclusivos (2026-11-29): el rol `runner` se muestra como «Deportista» y el registro, el acceso y la frase de mobile ya no se limitan a un deporte ni a una ciudad. La portada se ajusta en la Fase 3.

## Deuda y riesgos conocidos

- Infraestructura sin elegir (dominio, hosting, base administrada, correo, destino de respaldos): ver «Pendientes que dependen del dueño» en [docs/despliegue.md](despliegue.md).
- Los logos van al disco del backend: con varias instancias hace falta un almacenamiento compartido (adaptador nuevo, pendiente de aprobación).
- La web no tiene política de contenido (CSP): necesita nonces en los scripts de Next.
- El CI no corre las historias de Storybook (necesitan Playwright con navegador).
- El historial de `minka-backend` arrastra unos 105 000 archivos de `node_modules` versionados antes de noviembre (sin secretos: solo ejemplos de README de librerías). Pesa al clonar; limpiarlo reescribe el historial y necesita aprobación.
- Backend: las rutas y la persistencia se prueban con e2e, que requieren una base PostgreSQL (`DATABASE_URL`); `npm test` solo corre las unitarias de casos de uso y servicios.
- Node local 22.12.0, pero Mobile pide 22.13 o superior. Las pruebas pasaron igual.
- La base local `minka_db` tiene 5 migraciones registradas; el resto del esquema lo creó la sincronización. Al arrancar con la imagen nueva corre las 13 restantes y queda igual a las entidades (probado sobre una copia).
