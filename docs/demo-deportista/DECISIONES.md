# Decisiones para la demo del deportista

Respuestas del dueño (Daniel) del 15 de diciembre de 2026. Valen para la demo del 19 de diciembre y no aprueban el MVP completo. Usan los identificadores de [02 - Actores y roles](../producto/02_Actores_y_roles_v0.1.pdf).

| Tema | Decisión | Relación |
| --- | --- | --- |
| Quién construye el perfil deportista | Lo construye este trabajo. El dueño avisa a Mario Zárate, que llevaba ese perfil. | ROL-01 |
| Dónde se muestra la demo | Web, desde celular y PC. La app React Native no cambia. | — |
| Menores | No tienen cuenta propia. El apoderado crea su perfil dentro de su cuenta; puede tener varios a cargo. | ACT-03, ROL-02, DEC-06 |
| Edad para cuenta propia | **18 años.** Todo menor de 18 va a cargo de un apoderado. | DEC-06 |
| Datos del perfil | Básicos y documento, deportivos, kit, emergencia y salud (salud opcional con consentimiento aparte). | ROL-01, DEC-07 |
| Qué hace el deportista con los eventos | Descubrir y guardar, inscribirse e inscribir a otros, mis inscripciones (pago, QR, cancelar), después del evento (resultados, pasaporte, fotos). | ACT-02 |
| Pago en la demo | Yape directo al organizador con captura; el organizador confirma. Sin pasarela. | — |
| Resultados sin cronometraje oficial | Autodeclarados con evidencia (Strava, Garmin, GPX), marcados como no oficiales. | ESC-06, ESC-07, V-04, V-05 |
| Inscribir a otro adulto | Recibe un enlace para reclamar la inscripción y tener su historial; quien pagó deja de ver sus datos privados. | ROL-02, ESC-08 |
| Perfil público | Privado por defecto; el adulto puede activar un pasaporte público. Menores nunca públicos. | DEC-07 |
| Resultados y fotos de menores | Solo los ve su apoderado; en listados públicos, con iniciales. | DEC-06, DEC-07 |
| Autonomía del agente | Commit, push, PR **y merge** a `main`/`master`, con etiqueta `pre-demo-deportista` antes del primer merge. | — |

## Pendientes que siguen abiertos (no bloquean la demo)

- Revisión legal de menores, salud y publicación de resultados (Ley 29733 y su reglamento).
- Quién cobra en producción (Minka o cada organizador con su pasarela) y la comisión.
- Clubes como entidad, para el club representado en la inscripción (DEC-03).
- Quién aprueba resultados oficiales y comunitarios (DEC-05).

## Supuestos del agente

El agente anota aquí cada decisión que tomó por su cuenta: fecha, decisión, motivo y cómo revertirla.

- **2026-12-15. Integrar `seed-demo-catalog`.** Estaba fuera de la pila (backend#1 y plataforma#1) y suma los eventos de 17 organizadores que la demo usa para «Descubrir». Se integró en la rama superior antes del merge. Revertir: revertir el merge `f6e2ace6` del backend.
- **2026-12-15. Integrar las pilas reapuntando los PR a `main`/`master`.** Mergear el PR superior con todos los de abajo apuntando a la rama principal deja cada PR como «Merged» con un solo merge commit por repo. Revertir: `git revert -m 1 <merge>` o volver a la etiqueta `pre-demo-deportista`.
- **2026-12-15. Los e2e de Playwright entran cada uno desde su propia IP de pruebas** (`X-Forwarded-For` de 198.18.0.0/15, que la web reenvía firmada con `MINKA_PROXY_KEY`). Motivo: el límite de 10 accesos por minuto por IP cortaba las pruebas. No cambia el límite real. Para correrlos, la web y la API deben compartir `MINKA_PROXY_KEY` y `MINKA_MAIL_LOG` debe apuntar al log de la API (allí está el enlace de los correos).
- **2026-12-15. `registrations.userId` sigue siendo quién inscribió.** La API lo expone como `registeredByUserId` y suma `participantProfileId` (quién participa). Así la migración no renombra ni borra columnas y los clientes anteriores (Mobile) siguen funcionando. Revertir: no hace falta; renombrar la columna sería otra migración.
- **2026-12-15. La migración crea el perfil de cada inscrito existente** (un perfil por cuenta y uno por participante que no era el titular) para poder llenar `participantProfileId`. Revertir: los perfiles creados no cambian las inscripciones.
- **2026-12-15. Regiones fijas del Perú** (`PERU_REGIONS` en `@minka/rules`) para el perfil y «Cerca de mí»; la región de un evento sale de su ciudad (`regionForCity`). La web ya tenía su propio mapa de ciudades (`peru-regions.ts`): queda duplicado hasta unificarlos. Revertir: borrar el filtro `region`.
- **2026-12-15. Edades de las categorías leídas del nombre** («6 a 9 años», «Máster 40+», «Sub-18») además de la edad mínima y máxima de la modalidad. Motivo: los eventos existentes ya ponen la edad en el nombre de la categoría. Revertir: quitar `categoryRule` de `modalityEligibility`.
- **2026-12-15. La edad se cuenta al día del evento, en hora de Lima.** Revertir: cambiar `ageOn`.
- **2026-12-15. Estrella en lugar de corazón para «Guardados».** El Design System no tiene ícono de corazón y no se crean íconos fuera de él. Revertir: agregar el ícono al Design System y cambiarlo en `SaveEventButton`.
- **2026-12-15. La bienvenida se muestra solo al crear la cuenta** (con correo o con red social). «Completar después» la marca como vista y no vuelve a salir; el indicador de «Mi perfil» sigue mostrando lo que falta. Revertir: redirigir a `/dashboard/bienvenida` mientras `onboardedAt` sea nulo.
- **2026-12-15. En el asistente de inscripción, los datos van antes que la modalidad.** La modalidad depende de la fecha de nacimiento y el sexo, que pueden faltar en el perfil. Revertir: reordenar los pasos en `RegistrationWizard`.
- **2026-12-15. El QR del kit lleva la dirección de la página de kits con un código opaco** (`/dashboard/eventos/{id}/kits?codigo=…`): al escanearlo con la cámara, el organizador llega directo. La página de kits es P1. Revertir: codificar solo el código.
- **2026-12-15. La inscripción antigua de la web (formulario corto) dejó de usarse**, pero el componente y el endpoint siguen (Mobile los usa). Revertir: volver a montar `RegistrationView` en `/eventos/[id]/inscripcion`.
- **2026-12-16. Las inscripciones de una orden no se confirman una por una.** En la tabla de inscritos ya no tienen «Confirmar pago» y la API responde 409: el pago se revisa con la captura de la orden completa. Motivo: confirmar una sola dejaba la orden en revisión con inscripciones ya confirmadas. Revertir: quitar la regla `paid_by_order`.
- **2026-12-16. Textos legales a la versión `2026-12-16`** (perfil, salud, menores, apoderados y captura de Yape); todas las cuentas aceptan la nueva versión al entrar. Siguen siendo borradores; los puntos para el abogado están en `docs/legal/README.md`.
- **2026-12-16. Stepper del Design System en el celular:** por debajo de 600 px solo se ve la etiqueta del paso actual (las demás quedan para lectores de pantalla). Antes las etiquetas se partían letra por letra. Revertir: quitar el `@media` de `.ds-stepper` en `ui.css`.
- **2026-12-16. `npm run demo` con `next dev`:** se permiten la IP de la red, `127.0.0.1` y `localhost` (`allowedDevOrigins` vía `MINKA_DEV_ORIGINS`), porque `next dev` bloquea sus recursos para otros orígenes y en el celular ningún botón respondía. También se apaga el indicador flotante de `next dev` (`devIndicators: false`), que tapaba la pantalla. Revertir: quitar ambas claves de `next.config.ts`.
- **2026-12-16. Datos de la demo** (del seed `seed:demo`): la demo del deportista se siembra encima del catálogo y usa a sus deportistas con perfiles completos; el seed no borra nada y es idempotente (`npm run demo -- --reset` recrea solo bases que empiezan con `minka_demo`); las cuentas demo ya aceptaron los textos vigentes; Carlos no queda inscrito en «Corre en Familia» (se inscribe en vivo en el paso 4); la captura sembrada es un PNG simple; la carrera próxima cae en el mayor entre el 19 de diciembre + 4 días y hoy + 4 días; los correos de la demo no salen: quedan en `.demo/backend.log`.
- **2026-12-16. Kits y dorsales solo para el organizador del evento o un super administrador.** No hay todavía un rol de «equipo de kits» con acceso limitado (no está en el inventario de roles aprobado). Revertir/ampliar: agregar ese rol y sumarlo a `@Authenticated` de `KitController`.
- **2026-12-16. «Mis inscripciones» muestra el código del kit bajo el QR**, para escribirlo o pegarlo si la cámara falla (INSTRUCCIONES pide «escribe el código o abre la URL del QR»). Es el mismo token opaco del QR, sin datos personales, y solo lo ve la cuenta que inscribió. Revertir: quitar el texto en `MyRegistrationsView`.
- **2026-12-16. Numeración en bloque solo con números seguidos por modalidad**, por orden de inscripción, saltando los dorsales ya usados en todo el evento y sin tocar a quien ya tiene. La carga por CSV de dorsales queda pendiente (la numeración automática y la edición una por una cubren la demo). Revertir: no hace falta.
- **2026-12-16. Un dorsal no se repite entre las inscripciones activas del evento** (índice único parcial); al cancelar, el dorsal queda libre para otra persona. Los dorsales se guardan normalizados como en la búsqueda de fotos (`#008` → `8`), para que «Buscar mis fotos» encuentre el mismo número, y la migración normaliza los que ya había (solo los del seed: antes no había pantalla para ponerlos). Revertir: migración que quite `registrations_event_bib_unique`.
- **2026-12-16. «Buscar mis fotos» aparece en eventos ya pasados** con inscripción confirmada y dorsal; abre la galería pública del evento con `?dorsal=`. Revertir: cambiar la condición en `MyRegistrationsView`.
- **2026-12-16. Sin entrega por nombre desde la lista:** el kit se marca desde el código (QR o escrito). Si alguien llega sin el celular, el organizador lo busca por nombre en la lista para ver su dorsal y talla, pero la entrega pide el código. Revertir/ampliar: endpoint de entrega por `registrationId` y botón en la fila.
- **2026-12-16. Cancelar: solo quien inscribió**, mientras el evento lo permite y no venció el plazo, y antes de recoger el kit (la API responde 409 después). Un coapoderado que no hizo la orden no cancela. Revertir/ampliar: cambiar la condición en `EventRegistrations.changeStatus`.
- **2026-12-16. Sin plazo, se puede cancelar hasta que empieza el evento** (el inicio del evento, no el de cada modalidad, igual en la web y en la API), y un plazo nunca pasa del inicio. Las devoluciones no se calculan en Minka: se muestra el texto del organizador. Revertir: `cancellationLimit` en `@minka/rules`.
- **2026-12-16. Al cancelar una inscripción de una orden pendiente o rechazada, el total de la orden baja** y la orden se cancela si no queda nadie. Con la captura en revisión el deportista no puede cancelar (409: el monto ya está pagado); si cancela el organizador, la orden conserva el total que se pagó. Una orden confirmada también conserva su total. Revertir: quitar el `UPDATE` de `changeStatusWhile`.
- **2026-12-16. Editar un evento sin los campos de cancelación los conserva** (Mobile no los envía), salvo un plazo que la fecha nueva deje después del inicio: se quita (vale hasta el inicio) para no impedir guardar desde Mobile; el formulario web siempre los manda, y vacíos los borran. Duplicar un evento copia la política y la autorización, pero no el plazo (las fechas se piden de nuevo).
