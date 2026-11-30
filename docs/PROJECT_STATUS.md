# Estado de Minka Platform

Verificado el 2026-11-30 con `npm run verify` (14 de 14) desde la raíz. Las e2e de Playwright, las historias de web y la revisión en navegador son del 2026-11-29, antes de PROMPT_v2; mobile no volvió a correr pruebas por pedido del dueño.

| Repositorio | lint | typecheck / build | pruebas | Notas |
| --- | --- | --- | --- | --- |
| minka-backend | OK | `npm run build` OK | `npm test` OK (68 pruebas) y e2e 3/3 con base desechable; imagen Docker construida | — |
| minka-web | OK | `tsc` y `npm run build` OK | Vitest 78/78, Playwright e2e 5/5 y 522 historias OK | Verificado en navegador a 1440 y 390 px (capturas de los siete patrones de distribución). |
| packages/rules | OK | `tsc` OK | `node --test` 35/35 | Compartido por backend, web y mobile |
| minka-mobile | OK (tras corregir) | `npm run typecheck` OK | `npm test` OK (509/509, todas las historias) | Patrones de distribución aplicados (2026-11-29). Android compila e instala; sin revisión visual en Android ni iOS. |
| plataforma | — | `docker compose config` OK | — | Servicios no levantados. |

## Funcionalidades (según FEATURES.md y los commits)

Terminadas e integradas en backend, web y mobile: acceso por rol, panel de bienvenida, publicación de eventos con múltiples modalidades, perfil del organizador con logo y catálogos Storybook. Desde el 2026-11-28 la plataforma es un workspace de npm con Turborepo (un solo lockfile en la raíz; `npm run verify` verifica las tres apps con caché) y todas las pantallas (navegación incluida) se arman con los componentes del catálogo.

Editar y cancelar eventos (2026-11-30, ramas `editar-eventos`, sin publicar): el organizador y el super admin editan un evento hasta que empieza y lo cancelan hasta que termina, en Web y Mobile. Falta el e2e del backend y la revisión en pantalla.

Las fases 0 a 4 de PROMPT_v2 están integradas en `main` y `master` desde el 2026-11-29, sin otras ramas de trabajo abiertas. Lo pendiente está al final de HANDOFF.md.

Rol `athlete` (2026-11-29, rama `rol-athlete`): el identificador `runner` pasó a `athlete` en la base, la API y las apps, con una migración idempotente. La compatibilidad temporal con `runner` en los clientes se quitó el 2026-11-30 (rama `quitar-runner`).

Portada de una página (2026-11-29, rama `portada`): textos para todo deporte y alcance nacional, SEO y Open Graph. Faltan los términos y la política de privacidad.

Dashboard pulido (2026-11-29, rama `dashboard-pulido`): indicadores con variación por rol (`GET /api/dashboard/stats`), gráficos `BarChart` y `DonutChart` (Mobile con `react-native-svg`), tiempo relativo en la actividad y datos de demostración con `npm run seed:demo`. Sin revisión en pantalla.

Textos inclusivos (2026-11-29): el rol `runner` se muestra como «Deportista» y el registro, el acceso y la frase de mobile ya no se limitan a un deporte ni a una ciudad. La portada se ajusta en la Fase 3.

## Deuda y riesgos conocidos

- `DB_SYNC=true` por defecto en `docker-compose.yml`: el esquema se sincroniza solo, sin migraciones versionadas por defecto.
- Backend con pocas pruebas unitarias: solo `AuthService` (cuentas de organizador y registro) y el controlador raíz. El resto se cubre con e2e, que requiere base de datos.
- Node local 22.12.0, pero Mobile pide 22.13 o superior. Las pruebas pasaron igual.
- La base local ya está migrada (5 migraciones, `admin` → `super_admin`) y no contiene organizadores ni eventos.
