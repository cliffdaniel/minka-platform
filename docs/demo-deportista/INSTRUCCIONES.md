# Demo del deportista: instrucciones para ejecutar de forma autónoma

**Autor:** el dueño del producto (Daniel), 15 de diciembre de 2026.
**Para:** el agente de Claude Code en VS Code, abierto en la raíz de `runkay-platform`.
**Objetivo:** una demo funcional del **deportista y su relación con los eventos**, incluidos **niños y apoderados**, lista para mostrarse el **sábado 19 de diciembre de 2026** en la web, desde un celular y desde una PC.

Este documento **es la aprobación del dueño** para todo lo que lista. La regla de `AGENTS.md` que pide aprobación antes de implementar funciones nuevas queda cumplida para el alcance de este documento, y solo para él. Las decisiones del dueño están en [DECISIONES.md](DECISIONES.md) y el recorrido de la demo en [GUION_DEMO.md](GUION_DEMO.md). Léelos antes de empezar.

---

## 0. Cómo trabajar (autonomía)

1. **Trabaja de corrido, sin detenerte a pedir OK entre fases.** El dueño autorizó commit, push, pull requests **y merge** a `main` (backend, mobile, plataforma) y `master` (web) para esta demo.
2. **No preguntes salvo que sea irreversible y dudoso.** Si una decisión no está aquí ni en DECISIONES.md, toma la opción más simple y segura, anótala en la sección «Supuestos del agente» de DECISIONES.md y sigue.
3. **Prioridades.** Haz las fases en orden. Todo lo **P0** debe quedar integrado en `main`/`master` antes del **jueves 17 de diciembre por la noche (hora de Lima)**. Lo **P1** después. Lo **P2** solo si sobra tiempo. Nunca dejes `main`/`master` rota: si una fase no queda verde, no la integres y sigue con la siguiente desde la rama.
4. **Siguen vigentes** todas las reglas de `AGENTS.md` y `CONTRIBUTING.md`, con estas precisiones:
   - Push y merge **sí** están autorizados para este trabajo. **Nunca** `push --force`, `reset --hard`, `clean`, ni reescribir historia publicada.
   - Migraciones versionadas y no destructivas, registradas en `migrations.ts`; `test/migrations.e2e-spec.ts` y `npm run db:check` deben pasar.
   - Reglas compartidas (edades, tallas, estados, dinero) en `@runkay/rules` con pruebas.
   - Diseño del home v4 y del Design System: componentes del catálogo, tokens, nada oscuro, sin mayúsculas gigantes. Componentes nuevos con su historia de Storybook.
   - Textos en español e inclusivos: ningún texto global se limita a un deporte ni a una ciudad.
   - Sin secretos en Git. Sin datos personales reales en el seed.
5. **Verifica antes de cada merge:** `npm run verify` desde la raíz, e2e del backend contra una base desechable, `npm run test:stories` en web, y el e2e de Playwright del flujo de la demo (fase 8). Revisa en el navegador a **390 px y 1440 px** cada pantalla nueva.
6. **Al cerrar cada fase:** actualiza `FEATURES.md`, `docs/HANDOFF.md`, `docs/PROJECT_STATUS.md` y la bitácora al final de este documento (sección 12) con: qué hiciste, qué verificaste, qué quedó pendiente, enlaces a los PR.
7. **Mobile (React Native) no entra en esta demo.** No lo modifiques salvo lo imprescindible para que siga compilando y pasando sus pruebas si cambia un contrato de la API.

## 1. Fase 0 (P0): integrar lo que ya está hecho

Hoy nada de la beta está en `main`/`master`: hay pull requests abiertos y apilados. La demo debe partir de una base integrada.

1. En cada repo, haz `git fetch` de todas las ramas. Ramas superiores de cada pila:
   - `runkay-backend`: `feat/beta-fotografos`
   - `runkay-web`: `feat/beta-fotografos`
   - `runkay-mobile`: `feat/beta-legal-despliegue-metricas`
   - `runkay-platform`: `feat/demo-deportista` (esta rama; parte de `feat/beta-fotografos` y suma estas instrucciones)
2. Comprueba con `git merge-base --is-ancestor` que cada rama de PR abierto (Design System, home v4, redes sociales, catálogo demo, organizador, legal, fotógrafos) está contenida en la rama superior. Si alguna no lo está, intégrala primero en la superior y resuelve conflictos. Si un PR abierto quedó obsoleto o contradice lo integrado, no lo fuerces: anótalo en la bitácora.
3. Antes del primer merge, crea en cada repo la etiqueta `pre-demo-deportista` sobre el `main`/`master` actual y súbela (permite volver atrás).
4. Corre la verificación completa sobre la rama superior. Si pasa, intégrala en `main`/`master` con **merge commit** (sin squash) para que GitHub cierre los PR como integrados. Orden: backend, web, mobile y al final la plataforma con las referencias de los submódulos actualizadas.
5. Crea `feat/demo-deportista` en cada submódulo desde el `main`/`master` ya integrado. Todo lo que sigue va ahí.

## 2. Fase 1 (P0): perfil del deportista (ROL-01)

Hoy el deportista solo tiene «Mi cuenta» con nombre, correo y contraseña. Construye su perfil completo.

1. **Entidad `AthleteProfile`** (uno por persona deportista, sea titular de cuenta o menor a cargo; ver fase 2), con secciones:
   - **Básicos y documento:** nombres, apellidos, tipo y número de documento (DNI, CE, pasaporte; reglas en `@runkay/rules`), fecha de nacimiento, sexo (femenino, masculino, prefiero no decir; para categorías), celular, región, provincia y distrito del Perú (lista fija en `@runkay/rules`), país si no reside en Perú.
   - **Deportivos:** disciplinas que practica (catálogo de la visión: running y atletismo, trail, ciclismo, natación, multideporte, fitness competitivo, recreación; lista abierta), nivel por disciplina (empezando, intermedio, avanzado, élite), club o equipo (texto libre por ahora: clubes como entidad no entran en la demo), marcas personales (disciplina, distancia, tiempo, fecha, evento opcional, enlace opcional).
   - **Kit:** talla de polo (XS a XXL, más tallas de niño 4, 6, 8, 10, 12, 14), talla de zapatilla opcional.
   - **Emergencia:** nombre, parentesco y celular del contacto de emergencia (obligatorio para inscribirse).
   - **Salud (opcional y sensible):** grupo sanguíneo, alergias, condiciones médicas relevantes, medicamentos, seguro médico. Ver reglas de privacidad en la sección 10.
   - **Privacidad:** pasaporte público sí o no (solo adultos; ver fase 7).
2. **Bienvenida al registrarse:** después de crear la cuenta como deportista, un asistente corto de 3 pasos (tú, tus deportes, tu contacto de emergencia), con «completar después». Al final ofrece «¿Inscribes a tus hijos? Agrega a quienes tienes a cargo».
3. **Pantalla «Mi perfil»** (`/dashboard/perfil`) con las secciones editables, un indicador de perfil completo y avisos de lo que falta para inscribirse.
4. **El perfil prellena la inscripción** (fase 3). Lo que la persona cambia al inscribirse se puede guardar en su perfil con una casilla.
5. API documentada en Swagger, casos de uso con pruebas, migración.
6. Cuentas que ya existen y entraron con redes sociales: el perfil empieza vacío y se completa en el asistente.

## 3. Fase 2 (P0): apoderados y deportistas a cargo (ACT-03, ROL-02, ESC-08, DEC-06)

Decisión del dueño: **un menor de 18 años no tiene cuenta propia.** Lo gestiona un adulto apoderado dentro de su cuenta.

1. En «Mi perfil», sección **«Personas a mi cargo»**: agregar, editar y quitar menores. Cada menor tiene su `AthleteProfile` (mismos campos que un adulto, sin correo ni contraseña).
2. **Relación apoderado–menor** con: tipo (madre, padre, tutor legal, otro apoderado autorizado), fecha y versión del consentimiento. Al agregar un menor, el adulto marca una declaración obligatoria: que es su padre, madre o tutor legal, o que tiene autorización de ellos, y que acepta el tratamiento de los datos del menor según la política de privacidad (texto versionado, como el consentimiento del Bloque D1).
3. **Reglas** (en `@runkay/rules`, con pruebas):
   - Solo se agrega como menor a quien tiene menos de 18 años según su fecha de nacimiento.
   - Un menor puede tener más de un apoderado: el apoderado principal invita a otro adulto por correo (reutiliza el patrón de invitación). Cada apoderado ve y gestiona al menor; solo el principal puede quitar a otro apoderado.
   - Un mismo documento no puede registrarse dos veces como menor: si ya existe, se pide al apoderado actual que invite.
   - Cuando el menor cumple 18, el apoderado ve un aviso «ya puede tener su cuenta» y un botón para enviarle una invitación que le transfiere su perfil e historial. El apoderado deja de ver sus datos privados al aceptarse. (P1)
4. **Lo que nunca ocurre con un menor:** perfil o pasaporte público, aparecer con nombre completo en listados públicos (resultados o inscritos), búsqueda de fotos por selfie (ya está bloqueada en eventos con menores; mantenla), recibir correos directos.
5. Prueba e2e: apoderado con dos hijos (9 y 15 años) los agrega, los inscribe y ve sus inscripciones; otro adulto no ve nada de esos menores.

## 4. Fase 3 (P0): inscribirse e inscribir a otros

Hoy la inscripción es de una persona, con datos escritos a mano y `userId` igual a la cuenta.

1. **Quién participa vs. quién paga.** Cambia el modelo para separar:
   - `participantProfileId`: el `AthleteProfile` de quien corre, nada o pedalea;
   - `registeredByUserId`: la cuenta que hizo la inscripción y paga.
   Migración no destructiva: las inscripciones existentes se convierten creando el perfil de su titular a partir de los datos guardados. Mantén el índice de «una inscripción activa por persona y modalidad», ahora por participante.
2. **Flujo nuevo** desde `/eventos/{id}` → «Inscribirme»:
   1. Elegir participantes, con casillas: «Yo», cada menor a cargo, y «Otra persona» (adulto; ver fase 3b).
   2. Por participante, elegir modalidad. Mostrar solo las modalidades y categorías que admiten su edad y sexo **al día del evento**.
   3. Revisar los datos prellenados desde el perfil (editables) y completar lo que falte.
   4. Aceptar las condiciones del evento y, por cada menor, la **autorización del apoderado** para que participe (texto del organizador o uno por defecto, versionado).
   5. Resumen con total en soles y pago (fase 4).
3. **Restricciones por edad en el evento:** agrega a cada modalidad (y a cada categoría si el evento las tiene) edad mínima y máxima opcionales, calculadas al día del evento, y la marca «admite menores». El organizador las edita en su formulario. Valida en backend y en web con la misma regla de `@runkay/rules`.
4. Todo en una sola **orden de inscripción** (`RegistrationOrder`) con varias inscripciones y un total. Los cupos se descuentan con la misma protección contra concurrencia que ya existe; si un cupo se acaba a mitad del flujo, se informa y se puede quitar a ese participante.
5. Gratis: confirmada al instante. Con precio: pendiente hasta confirmar el pago.

### Fase 3b (P1): inscribir a otra persona adulta (ESC-08)

1. En «Otra persona», se escriben nombre, documento, fecha de nacimiento, correo y celular. Debe tener 18 años o más (si no, se ofrece agregarla como menor a cargo).
2. Se crea su `AthleteProfile` sin cuenta y se le envía un enlace de un solo uso para **reclamar** su inscripción: crea su cuenta (o entra con la suya, si el correo ya existe) y el perfil e inscripción pasan a ser suyos, con su historial.
3. Antes de reclamar, quien pagó ve sus datos para corregirlos; después, solo nombre, modalidad y estado del pago.
4. Hasta que la fase 3b esté lista, la opción «Otra persona» no se muestra.

## 5. Fase 4 (P0): pago con Yape directo y captura

Decisión del dueño: en la demo se paga por Yape directo al organizador, sin pasarela.

1. Tras crear la orden, mostrar el Yape del organizador (número, titular, instrucciones que ya existen en su perfil), el monto exacto y un botón para copiar el número.
2. El deportista **sube la captura** del pago (JPEG, PNG o WebP, máximo 5 MB, vía `FileStorage`, privada) y escribe el número de operación opcional. La orden pasa a «pago en revisión».
3. El organizador ve las capturas en su panel de inscritos, agrupadas por orden, y **confirma o rechaza** con motivo. Al confirmar, todas las inscripciones de la orden quedan confirmadas; al rechazar, el deportista puede subir otra captura.
4. Avisos por correo (puerto `MailSender`; en desarrollo se escriben en el log) al crear la orden, al confirmar y al rechazar.
5. La captura solo la ven el organizador del evento, el super administrador y quien pagó. Nunca es pública.

## 6. Fase 5 (P0 lo marcado; P1 el resto): mis inscripciones, kit y descubrir

1. **Mis inscripciones** (`/dashboard/inscripciones`), por participante (yo y cada menor), con: evento, modalidad, fecha, estado del pago, dorsal si ya está asignado, y acciones. (P0)
2. **Código QR para el kit** por inscripción confirmada: contiene solo un token opaco y aleatorio, nunca datos personales. Pantalla grande lista para mostrar en el celular. (P0)
3. **Entrega de kits (ROL-12):** página del organizador `/dashboard/eventos/{id}/kits` donde escribe el código o abre la URL del QR, ve nombre, modalidad, talla y dorsal, y marca «kit entregado» (con quién y cuándo). Muestra solo esos datos mínimos. (P1)
4. **Dorsal:** el organizador asigna dorsales en bloque (numeración automática por modalidad o importando CSV) o uno por uno. El dorsal se ve en Mis inscripciones y conecta con la búsqueda de fotos por dorsal ya existente. (P1)
5. **Agregar al calendario:** archivo `.ics` por inscripción. (P0)
6. **Cancelar:** el organizador define si permite cancelar y hasta qué fecha. El deportista cancela desde Mis inscripciones; el cupo se libera. Las devoluciones de dinero se hacen fuera de la plataforma: se muestra el texto del organizador sobre devoluciones. (P1)
7. **Transferir el cupo** a otra persona, si el organizador lo permite y hasta su fecha límite. (P2)
8. **Descubrir eventos** en `/eventos` (ya existe): agrega «cerca de mí» por región del perfil (no uses GPS), «para mis hijos» (eventos que admiten menores) y orden por fecha. (P0)
9. **Guardar eventos** con un corazón y lista «Guardados» en el panel. (P0)
10. **Recordatorios:** correo 7 días y 1 día antes del evento a quien pagó, con los datos de cada participante, y avisos dentro de la plataforma (campana con lista). Trabajo programado como los existentes. (P1)

## 7. Fase 6 (P1): resultados

1. **Oficiales:** el organizador sube un CSV de resultados por modalidad (dorsal o documento, tiempo, posición general, posición por categoría). Se vinculan a la inscripción por dorsal o documento; lo que no se vincula queda en una lista para resolver a mano. Fuente «oficial».
2. **Autodeclarados (V-04, ESC-06):** si el evento no tiene resultados oficiales, el deportista (o el apoderado por su menor) registra su tiempo con evidencia: enlace a Strava o Garmin o archivo GPX/FIT. Fuente «autodeclarado», siempre marcado **no oficial**. El organizador puede ocultar un autodeclarado evidentemente falso.
3. **Resultados tardíos (ESC-07):** si luego llegan oficiales, se vinculan sin borrar el autodeclarado; se muestran ambos con su fuente y prima el oficial.
4. **Página pública de resultados** del evento: oficiales y, aparte, la clasificación comunitaria (V-05) con la advertencia de que es entre quienes aportaron tiempo y no es una posición oficial. **Menores con iniciales** y sin enlace a perfil.
5. No integres APIs de Strava o Garmin para leer actividades: basta con el enlace o el archivo. El inicio de sesión con esos proveedores ya existe y no se toca.

## 8. Fase 7 (P1): pasaporte deportivo y fotos

1. **Pasaporte** (`/dashboard/pasaporte` y uno por cada menor dentro de la cuenta del apoderado): eventos en los que participó, resultados con su fuente, marcas personales, disciplinas, fotos compradas y **logros** sencillos calculados (primer evento, 3 disciplinas distintas, 5 eventos, primera media maratón, mejora de marca personal, etc.; definidos en `@runkay/rules`).
2. **Pasaporte público opcional, solo adultos** (`/deportistas/{slug}`): nombre, disciplinas, club, historial y logros. Nunca documento, edad exacta, celular, salud, menores a cargo ni ubicación precisa. Apagado por defecto.
3. **Mis fotos:** desde cada inscripción con dorsal, botón «Buscar mis fotos» que abre la galería del evento filtrada por ese dorsal. Las fotos compradas aparecen en el pasaporte. Las fotos de un menor solo las ve su apoderado.

## 9. Fase 8 (P0): datos de demostración, guion y prueba del flujo

1. **Seed de demo** (extiende el existente; todo marcado como demostración, sin datos reales de personas):
   - **Lucía Quispe**, 29 años, Arequipa, running y natación, perfil completo con salud, pasaporte público.
   - **Carlos Mendoza**, apoderado, Lima, ciclismo, con **dos hijos a cargo**: Mateo (9 años) y Valeria (15 años).
   - **Rosa Huamán**, 52 años, Cusco, caminatas y trail, perfil a medio completar (para mostrar el asistente).
   - Eventos de los organizadores demo: uno próximo con modalidades para adultos y una **carrera infantil** con categorías por edad, uno gratis, uno con cupo casi lleno, y uno **pasado** con resultados oficiales cargados y otro pasado **sin** cronometraje (con resultados autodeclarados).
   - Inscripciones en todos los estados (pendiente con captura en revisión, confirmada, cancelada), dorsales asignados y un kit entregado.
   - Si existe un álbum demo con fotos permitidas en `public/fotos-dev/` (solo local), vincúlalo al evento pasado. Respeta la regla de fotos del repo: nada de fotos sin registrar fuera de localhost.
2. **Comando único `npm run demo`** desde la raíz: levanta PostgreSQL, backend y web, corre migraciones y el seed de demo, y muestra las cuentas y contraseñas de demo en consola. Documenta en GUION_DEMO.md cómo abrirlo **desde un celular en la misma red Wi-Fi** (web escuchando en `0.0.0.0`, URL con la IP del computador). No contrates hosting ni túneles; si recomiendas uno para mostrarlo fuera de la red local, explícalo en la bitácora sin configurarlo.
3. **E2E de Playwright `demo-deportista.spec.ts`** que recorra el guion completo en viewport de celular (390 × 844): registro con asistente, agregar dos hijos, inscribir a los tres en un evento, subir captura, el organizador confirma, ver QR y `.ics`, guardar un evento, ver resultados y pasaporte. Debe pasar antes del merge final.
4. **Capturas** de cada paso a 390 y 1440 px en `docs/demo-deportista/capturas/` (carpeta ignorada por Git si contienen fotos de `fotos-dev`).
5. Actualiza [GUION_DEMO.md](GUION_DEMO.md) con las cuentas reales del seed y cualquier cambio del recorrido.

## 10. Privacidad, menores y salud (obligatorio en todas las fases)

- **Datos de salud = datos sensibles** (Ley 29733). Son opcionales, con **consentimiento separado y explícito**, versionado, que la persona puede retirar (y el dato se borra). El organizador ve los datos de salud **solo** de los inscritos a sus eventos, **solo** desde una vista de emergencia del evento, y cada consulta queda registrada (quién, cuándo, qué participante). Staff de kits nunca ve salud. Los reportes CSV no incluyen salud.
- **Menores:** consentimiento del apoderado versionado; datos visibles solo para sus apoderados, el organizador de eventos donde estén inscritos (lo mínimo) y el super administrador. Sin perfil público, sin nombre completo en público, sin selfie.
- **Tercero adulto inscrito por otro (ROL-02):** quien paga ve solo nombre, modalidad y estado de pago; no ve documento, salud ni contacto de esa persona una vez que ella reclama su inscripción.
- **QR, enlaces y correos** sin datos personales en la URL.
- Mínimo privilegio y auditoría en cada acceso a datos de otro. Revoca al quitar un apoderado (ESC-09).
- Actualiza los borradores legales (`/privacidad`, `/terminos`, `docs/legal/`) con: perfil deportivo, menores y apoderados, salud, resultados públicos y pasaporte público. Mantén el aviso «Borrador sujeto a revisión legal» y agrega a `docs/legal/README.md` lo que un abogado debe revisar (menores, salud, publicación de resultados).

## 11. Fuera de alcance

- Pasarelas de pago, cobro automático o devoluciones dentro de la plataforma.
- App móvil React Native (solo que siga compilando).
- Clubes y membresías como entidad, circuitos y temporadas, entrenadores, patrocinadores.
- Leer actividades de las APIs de Strava o Garmin.
- Hosting, dominio o proveedor de correo.
- Red social (publicaciones, comentarios, seguidores).

## 12. Bitácora del agente

Anota aquí, al cerrar cada fase: fecha y hora, qué se integró, PR y merge, verificación, pendientes y supuestos.

### Fase 0: integrar lo que ya estaba hecho (2026-12-15, cerrada)

- **Integrado** en `main`/`master` con merge commit (sin squash). GitHub marcó todos los PR de las pilas como integrados: [runkay-backend#1–#5](https://github.com/jdanielarenasv/runkay-backend/pull/5) (merge `a2c69de8`), [runkay-web#1–#10](https://github.com/jdanielarenasv/runkay-web/pull/10) (merge `d87dc1c`), [runkay-mobile#1–#5](https://github.com/jdanielarenasv/runkay-mobile/pull/5) (merge `f0980c7`) y la plataforma (runkay-platform#1–#11 más el PR de esta rama).
- **Etiqueta `pre-demo-deportista`** en los cuatro repos sobre el `main`/`master` anterior: plataforma `fbc6fb0`, backend `bb66501c`, web `88622e8`, mobile `1b5a8b7`. Para volver atrás: `git checkout pre-demo-deportista` en cada repo.
- **Ramas fuera de la pila:** `seed-demo-catalog` (backend#1 y plataforma#1, el catálogo de 17 organizadores) no estaba en la rama superior; se integró con un merge sin conflictos en el backend y, en la plataforma, conservando el estado y el handoff de la beta. Ningún PR quedó obsoleto.
- **Cómo:** cada PR de la pila se reapuntó a `main`/`master` y se mergeó el superior; así los de abajo quedan integrados con sus commits.
- **Verificación sobre las ramas superiores:** `npm run verify` 14/14; e2e del backend 46/46 (16 suites) contra una base desechable; `npm run test:stories` 735/735; Playwright de la web 5/5 (1 opcional saltado) contra una base nueva con el seed demo.
- **Arreglo necesario:** los e2e de Playwright no se corrían desde el 2026-12-02 y fallaban por la pantalla de términos (D1), el alta de organizadores por invitación y el límite de 10 accesos por minuto. Se pusieron al día con un ayudante común (`runkay-web/tests/support.ts`), sin borrar ni saltar pruebas.
- **Pendiente:** nada de la fase.

### Fases 1 a 5 (P0) y fase 8: perfil, menores, inscripción familiar, Yape y demo (2026-12-16, cerradas en su P0)

- **Integrado** en `main`/`master` con merge commit: [runkay-backend#6](https://github.com/jdanielarenasv/runkay-backend/pull/6) (merge `b5e271ef`), [runkay-web#11](https://github.com/jdanielarenasv/runkay-web/pull/11) (merge `72541f3`) y [runkay-platform#13](https://github.com/jdanielarenasv/runkay-platform/pull/13) (reglas compartidas, documentación y referencias a esos merges). Mobile sin cambios.
- **Fase 1 (P0):** perfil de deportista por secciones con indicador de avance, bienvenida en 3 pasos con «Completar después» y oferta de agregar hijos, datos del perfil que llenan la inscripción con la casilla para guardar cambios, salud opcional con consentimiento aparte. Swagger y migración `CreateAthleteProfiles1795583000000`.
- **Fase 2 (P0):** menores sin cuenta a cargo de su apoderado, «Personas a mi cargo», relación y declaración versionada, reglas en `@runkay/rules`, varios apoderados invitados por correo, el principal quita a otros, documento repetido → 409 que pide la invitación, menores nunca públicos ni con correos. E2E de un padre con hijos de 9 y 15 años (`athlete-registrations`). Cumplir 18: aviso en la ficha (el traspaso es P1).
- **Fase 3 (P0):** `participantProfileId` separado de quien inscribe (sin migración destructiva), asistente Quiénes → Datos → Modalidad → Condiciones → Resumen, modalidad por participante filtrada por edad y sexo el día del evento, edades mínima y máxima editables por el organizador, autorización del apoderado por menor, una orden con total, cupos con el evento bloqueado, gratis confirmada. «Otra persona» (3b, P1) no se muestra.
- **Fase 4 (P0):** captura de Yape (JPEG, PNG o WebP hasta 5 MB, privada, número de operación opcional) → «Pago en revisión»; el organizador confirma o rechaza con motivo, agrupado por orden; correos por `MailSender`.
- **Fase 5 (P0):** Mis inscripciones, QR con código opaco, `.ics`, «Cerca de mí» por región del perfil, «Para mis hijos», orden por fecha, guardar eventos y «Guardados». P1 pendientes: página de kits, dorsales, cancelar, recordatorios; P2: ceder cupo.
- **Fase 8:** `npm run demo` con el seed de la demo, `runkay-web/tests/demo-deportista.spec.ts` a 390×844 (pasos 1 a 7 y 11 del guion), capturas a 390 y 1440 en `docs/demo-deportista/capturas/` (ignoradas por Git a propósito: quedan en el equipo), cuentas en GUION_DEMO.md.
- **Privacidad (sección 10):** salud solo en la vista de emergencia del organizador (o super administrador) con registro de cada consulta, fuera del CSV y de los correos; QR, enlaces y correos sin datos personales en la URL; borradores de `/privacidad` y `/terminos` al día (versión `2026-12-16`, siguen como «Borrador sujeto a revisión legal») y puntos para el abogado en `docs/legal/README.md`.
- **Verificación:** `npm run verify` 14/14; e2e del backend 49/49 (17 suites) en base desechable y `db:check` sin diferencias; `npm run test:stories` 757/757; Playwright de la web 5/5 (1 opcional saltado) y guion 6/6; pantallas revisadas a 390 y 1440 px; CI de runkay-platform#13 en verde.
- **Revisión:** `/code-review` antes del push encontró y se corrigió: el formulario corto asociaba a otra persona al perfil del titular; la vista de emergencia mostraba el contacto del perfil en lugar del de la inscripción; confirmar una orden no era atómico; la migración podía darle al titular el documento de un hijo y su reversión fallaba a medias; un nombre `null` se guardaba como «null»; el celular se exigía por la edad de hoy y no la del evento.
- **Arreglos vistos al recorrer la demo en el celular:** `next dev` bloqueaba sus recursos al entrar por la IP de la red (ningún botón respondía); la estrella de guardar quedaba debajo del enlace de la tarjeta; el `Stepper` partía las etiquetas letra por letra; la tabla de inscritos permitía confirmar una inscripción de una orden sin revisar la captura.
- **Pendientes:** P1 de las fases 2 a 5 (kits, dorsales, cancelar, recordatorios, otro adulto, edición por el organizador de cancelación, devoluciones y autorización, traspaso al cumplir 18), fases 6 (resultados) y 7 (pasaporte y fotos), P2 (ceder cupo). Unificar las regiones de la web y de `@runkay/rules`. `npm run demo -- --prod` sigue sin probar (la cookie `Secure` impide entrar por `http://IP`).
- **Supuestos:** en DECISIONES.md (2026-12-15 y 2026-12-16).

### Fase 5 (P1): entrega de kits y dorsales (2026-12-16, cerrada)

- **Integrado** con merge commit: [runkay-backend#7](https://github.com/jdanielarenasv/runkay-backend/pull/7) (merge `61c716ad`), [runkay-web#12](https://github.com/jdanielarenasv/runkay-web/pull/12) (merge `72ad45d`) y [runkay-platform#14](https://github.com/jdanielarenasv/runkay-platform/pull/14) (`kits.ts` en `@runkay/rules`, documentación y referencias). Mobile sin cambios.
- **Hecho:** `/dashboard/eventos/{id}/kits` (enlace «Kits y dorsales» en Inscritos): el QR abre la página con el código, o se escribe el código que «Mis inscripciones» muestra bajo el QR; tarjeta con solo nombre, modalidad, categoría, talla y dorsal; «Marcar kit entregado» una vez, con quién, a quién y cuándo. Dorsales numerados en bloque por modalidad desde un número (saltando los usados) o uno por uno, únicos entre las inscripciones activas del evento; se ven en «Mis inscripciones», y en eventos pasados «Buscar mis fotos» abre la galería filtrada por dorsal. Migración `AddRegistrationBibUnique1795584000000`.
- **Verificación:** `npm run verify` 14/14; e2e del backend 51/51 (18 suites) y `db:check` sin diferencias; historias 764/764; guion de la demo 7/7 (pasos 1 a 8 y 11) a 390×844 con capturas a 390 y 1440; CI de runkay-platform#14 en verde.
- **Revisión:** `/code-review` encontró y se corrigió: el dorsal de una inscripción cancelada quedaba ocupado para siempre; los dorsales antiguos sin normalizar podían repetirse (`08` y `8`); un dorsal manual durante la numeración en bloque terminaba en 500; la búsqueda por dorsal de la lista no normalizaba; faltaban errores en Swagger.
- **Pendientes de este P1:** carga de dorsales por CSV, entrega por nombre sin código y un rol de «equipo de kits».
- **Supuestos:** en DECISIONES.md (2026-12-16, kits y dorsales).

### Fase 5 (P1): cancelar la inscripción (2026-12-16, cerrada)

- **Integrado** con merge commit: [runkay-backend#8](https://github.com/jdanielarenasv/runkay-backend/pull/8) (merge `1ee2fda0`), [runkay-web#13](https://github.com/jdanielarenasv/runkay-web/pull/13) (merge `b6b517b`) y [runkay-platform#15](https://github.com/jdanielarenasv/runkay-platform/pull/15) (`cancellations.ts` en `@runkay/rules`, documentación y referencias). Mobile sin cambios.
- **Hecho:** el organizador decide en el formulario del evento si se permite cancelar, hasta qué fecha y hora (no después del inicio) y la política de devoluciones (texto libre; Runkay no devuelve dinero). Quien inscribió cancela desde «Mis inscripciones» con un diálogo que muestra la política; no se puede con el kit entregado, con el pago en revisión, fuera de plazo ni si el evento no lo permite. Al cancelar baja el total de la orden pendiente o rechazada y, si no queda nadie, la orden queda cancelada; el QR solo se muestra en inscripciones confirmadas.
- **Verificación:** `npm run verify` 14/14; backend 312/312 y e2e 52/52 (18 suites) en base desechable; Vitest 241; historias 765/765; guion de la demo 7/7 (el paso 7 abre el diálogo de cancelación) con capturas a 390 y 1440; CI de runkay-platform#15 en verde.
- **Revisión:** `/code-review` encontró y se corrigió: el total de una orden en revisión cambiaba al cancelar; el QR seguía visible en canceladas; carrera entre cancelar y entregar el kit (ahora en la misma transacción); el plazo se comparaba con la fecha de la modalidad y no con la del evento; saltos de línea `\r\n` en la política; el contrato para Mobile en HANDOFF.
- **Pendientes de este P1:** cancelación por el apoderado de un menor que inscribió otra cuenta, reembolsos dentro de Runkay (fuera de alcance) y aviso por correo al organizador.
- **Supuestos:** en DECISIONES.md (2026-12-16, cancelación).

### Fase 5 (P1): recordatorios y campana de avisos (2026-12-16, cerrada)

- **Integrado** con merge commit: [runkay-backend#9](https://github.com/jdanielarenasv/runkay-backend/pull/9) (merge `59fd29ad`), [runkay-web#14](https://github.com/jdanielarenasv/runkay-web/pull/14) (merge `2fcc814`) y [runkay-platform#16](https://github.com/jdanielarenasv/runkay-platform/pull/16) (documentación, `RUNKAY_REMINDER_WORKER_INTERVAL_MS` y referencias). Mobile sin cambios.
- **Hecho:** trabajo programado `ReminderWorker` (como la cola de fotos, cada 10 minutos y al arrancar; 10 s en la demo) que envía 7 días y 1 día antes del evento, a quien pagó cada orden confirmada, un correo con los datos de cada participante y el mismo aviso en la campana. Campana `NotificationBell` en la barra superior del panel con los 20 avisos más recientes, contador sin leer y «Marcar todo como leído»; también avisa la revisión de pagos. Tabla `notifications` (migración `CreateNotifications1795585000000`), `GET /api/notifications/mine` y `POST /api/notifications/mine/read`.
- **Verificación:** `npm run verify` 14/14; backend 320/320 y e2e 53/53 (18 suites) en base desechable; historias 770/770; guion de la demo 7/7 con la campana en el paso 7 (capturas a 390 y 1440); CI de runkay-platform#16 en verde.
- **Revisión:** `/code-review` encontró y se corrigió: órdenes sin inscripciones confirmadas que volvían en cada vuelta y podían desplazar a otras; un correo fallido se perdía para siempre (ahora se quita el aviso y se reintenta); una orden con error detenía a las demás; la campana no mostraba el detalle (el motivo de un rechazo) ni avisaba si fallaba marcar como leído.
- **Pendientes de este P1:** avisos para el organizador, campana en tiempo real y campana en Mobile.
- **Supuestos:** en DECISIONES.md (2026-12-16, recordatorios).

### Fase 6 (P1): resultados (2026-12-16, cerrada)

- **Integrado** con merge commit: [runkay-backend#10](https://github.com/jdanielarenasv/runkay-backend/pull/10) (merge `2d187f16`), [runkay-web#15](https://github.com/jdanielarenasv/runkay-web/pull/15) (merge `3509288`) y [runkay-platform#17](https://github.com/jdanielarenasv/runkay-platform/pull/17) (reglas `results.ts`, documentación y referencias). Mobile sin cambios.
- **Hecho:** CSV oficial por modalidad (UTF-8 o Windows-1252, vinculado por dorsal y luego documento, «Por vincular» a mano); tiempo autodeclarado de quien inscribió con enlace de Strava o Garmin, siempre «No oficial» y ocultable por el organizador; resultados tardíos sin borrar el autodeclarado (prima el oficial); página pública `/eventos/{id}/resultados` con la clasificación comunitaria aparte y su advertencia, menores y no vinculados con iniciales. Tabla `event_results` (migración `CreateEventResults1795586000000`) y siete endpoints (FEATURES.md y Swagger). Seed con oficiales de la Media Maratón del Sur y el tiempo de Valeria en la Rodada.
- **Verificación:** `npm run verify` 14/14; backend 324/324 y e2e 54/54 (19 suites) en base desechable; historias 779/779; guion de la demo 8/8 con el paso 9 (capturas 12 y 13 a 390 y 1440) tras `npm run demo -- --reset`.
- **Revisión:** `/code-review` encontró y se corrigió: «Registrar mi tiempo» aparecía aunque la modalidad ya tuviera oficiales (ahora un aviso para escribir al organizador); tiempos de más de 99 horas o documentos largos tumbaban la carga con un 500; el CSV de Excel en Windows-1252 perdía las tildes; el límite de 1 MB de las acciones de Next; el teclado numérico del iPhone sin «:»; el nombre del archivo quedaba tras la carga; un id inválido daba error en vez de 404; claves repetidas en la tabla pública; y el dorsal tenía prioridad sobre el documento solo a veces. El seed no registraba la entidad nueva y la página pública no era de cliente: los encontró el guion.
- **Pendientes de esta fase:** archivo GPX/FIT como evidencia, desvincular desde el panel y motivo al ocultar un tiempo.
- **Supuestos:** en DECISIONES.md (2026-12-16, resultados).

### Fase 7 (P1): pasaporte deportivo (2026-12-16, cerrada)

- **Integrado** con merge commit: [runkay-backend#11](https://github.com/jdanielarenasv/runkay-backend/pull/11) (merge `9b0b391b`), [runkay-web#16](https://github.com/jdanielarenasv/runkay-web/pull/16) (merge `1fd0e2c`) y [runkay-platform#18](https://github.com/jdanielarenasv/runkay-platform/pull/18) (reglas `passport.ts`, documentación y referencias). Mobile sin cambios.
- **Hecho:** `/dashboard/pasaporte` con logros (primer evento, tres disciplinas, cinco eventos, primera media maratón y maratón, mejora de marca), mejores tiempos, marcas declaradas, historial con la fuente del resultado, próximos eventos y fotos compradas donde aparece el dorsal de la persona; el de cada menor en `/dashboard/pasaporte/{id}`, solo para sus apoderados; pasaporte público opcional de un adulto en `/deportistas/{slug}` (`noindex`), apagado por defecto. El seed suma la Travesía a Nado Mollendo y un álbum de demostración con una compra de Lucía.
- **Verificación:** `npm run verify` 14/14; reglas 155/155; backend 328/328 y e2e 54/54 (19 suites) en base desechable; historias 784/784; guion de la demo 9/9 con el paso 10 (capturas 14 a 16 a 390 y 1440) tras `npm run demo -- --reset`.
- **Revisión:** `/code-review` encontró y se corrigió: la API pública enviaba el dorsal (con él se llega a las fotos), la categoría y la inscripción de cada evento y el enlace de evidencia de las marcas declaradas (ahora se copia campo por campo, con prueba unitaria y e2e); slugs que podían quedar con guiones dobles; «21K» y «Media maratón» contaban como distancias distintas; eventos de organizadores desactivados en el público; fotos con dorsal solo sugerido o sin procesar; «menor» se calculaba solo por no tener cuenta (ahora también por la fecha de nacimiento).
- **Pendientes de esta fase:** «Mis fotos» como sección propia y búsqueda por selfie para adultos (ya existe en la galería), y logros por evento en Mobile.
- **Supuestos:** en DECISIONES.md (2026-12-16, pasaporte).

### Sección 10: borradores legales con resultados y pasaporte (2026-12-16, cerrada)

- **Integrado** con merge commit: [runkay-web#17](https://github.com/jdanielarenasv/runkay-web/pull/17) (merge `6cf9b7b`) y [runkay-platform#19](https://github.com/jdanielarenasv/runkay-platform/pull/19) (`docs/legal/README.md`, decisiones y referencia).
- **Hecho:** `/privacidad` dice qué datos de resultados y pasaporte se guardan, qué muestran y qué nunca muestran la página pública de resultados y el pasaporte público, que las fotos compradas solo las ve quien las compró y que un menor nunca tiene pasaporte público; `/terminos` describe los tiempos autodeclarados y remite la venta de fotos a sus términos. Perfil deportivo, menores, apoderados y salud ya estaban desde el P0. `docs/legal/README.md` suma lo que un abogado debe revisar del pasaporte público, la publicación de resultados y las fotos en el pasaporte. Sigue el aviso «Borrador sujeto a revisión legal».
- **Verificación:** Vitest 242 (prueba nueva de los textos), lint, tsc e historias de `LegalDocumentView`.
- **Supuestos:** `LEGAL_VERSION` sigue en `2026-12-16` porque esa versión no se publicó en ningún entorno (DECISIONES.md).

### Fase 3b (P1): otra persona adulta, y traspaso al cumplir 18 (2026-12-16, cerrada)

- **Integrado** con merge commit: [runkay-backend#12](https://github.com/jdanielarenasv/runkay-backend/pull/12) (merge `b8d31672`), [runkay-web#18](https://github.com/jdanielarenasv/runkay-web/pull/18) (merge `e555d69`) y [runkay-platform#20](https://github.com/jdanielarenasv/runkay-platform/pull/20) (reglas `claims.ts`, documentación y referencias). Mobile sin cambios.
- **Hecho:** «Otra persona (adulta)» en la inscripción (nombre, documento, fecha de nacimiento, correo y celular; menor de 18 → ofrece agregarla a cargo). Al inscribirla le llega un enlace de un solo uso a `/reclamar`: crea su cuenta (sin bienvenida) o entra con la suya, y el perfil, la inscripción y su historial pasan a ser suyos. Antes de reclamar, quien pagó corrige sus datos o reenvía el enlace desde «Mi perfil»; después solo ve nombre, modalidad y estado del pago. Al cumplir 18, la ficha del menor permite invitarlo a tener su cuenta; al aceptar, los apoderados dejan de ver sus datos. El seed suma a Diego (18, a cargo de Carlos) y el guion el paso 12.
- **Verificación:** `npm run verify` 14/14; reglas 159/159; backend 328/328 y e2e 56/56 (20 suites, con la de migraciones) en base desechable; Vitest 244; historias 801/801; guion de la demo 10/10 (pasos 1 a 12, capturas 12-* a 390 y 1440) tras `npm run demo -- --reset`.
- **Revisión:** `/code-review` encontró y se corrigió: `GET /registration-orders/{id}` mostraba a quien pagó el dorsal y el código del kit de quien ya reclamó; reenviar la invitación de los 18 dejaba viva la anterior; la inscripción reclamada seguía siendo de quien pagó (cancelaba él y ella no podía declarar su tiempo); un perfil propio con datos pero sin bienvenida se borraba al reclamar; la fusión podía mezclar el tipo y el número de documento; la fecha de Diego en el seed dejaba de valer en 2027. Además, el paso «Datos» de la inscripción rechazaba región, distrito, parentesco, talla de zapatilla y club (error previo, encontrado por el guion).
- **Pendientes de esta fase:** la persona que reclama no recibe aviso en la campana; un enlace viejo no se puede reenviar tal cual (se manda uno nuevo).
- **Supuestos:** en DECISIONES.md (2026-12-16, otra persona adulta y 18 años).


### Fase 5 (P1): dorsales por CSV (2026-12-16, cerrada)

- **Integrado** con merge commit: [runkay-backend#13](https://github.com/jdanielarenasv/runkay-backend/pull/13) (merge `fd5ae784`), [runkay-web#19](https://github.com/jdanielarenasv/runkay-web/pull/19) (merge `3af5b19`) y [runkay-platform#21](https://github.com/jdanielarenasv/runkay-platform/pull/21) (reglas `csv.ts` y `kits.ts`, documentación y referencias). Mobile sin cambios.
- **Hecho:** el CSV de inscritos suma la columna «Dorsal»; el organizador la llena y la sube desde «Entrega de kits» («Cargar dorsales»). Cada línea se busca por documento (y modalidad si viene); se aplica lo que se puede en una transacción y se listan los problemas por línea. Con esto queda completo el punto 4 del P1 de la fase 5 (en bloque por modalidad, por CSV o uno por uno). El guion lo usa en el paso 8 (Valeria, 314).
- **Verificación:** `npm run verify` 14/14; reglas 169/169; backend 328/328 y e2e 57/57 (20 suites, con la de migraciones) en base desechable; Vitest 245; historias 802/802; guion de la demo 10/10 tras `npm run demo -- --reset`.
- **Revisión:** `/code-review` encontró y se corrigió: documentos con puntos, guiones o ceros a la izquierda no coincidían; las inscripciones canceladas se exportaban con dorsal; las filas sin cambios contaban como asignadas; un dorsal repetido se detectaba antes de saber a quién correspondía. Sin corregir (previo, también en resultados): el límite de 1 MB del texto se mide en caracteres, no en bytes.
- **Supuestos:** en DECISIONES.md (2026-12-16, dorsales por CSV).

### Fase 5 (P2): ceder el cupo (2026-12-16, cerrada)

- **Integrado** con merge commit: [runkay-backend#14](https://github.com/jdanielarenasv/runkay-backend/pull/14) (merge `867ef7b8`), [runkay-web#20](https://github.com/jdanielarenasv/runkay-web/pull/20) (merge `3c2cb1e`) y [runkay-platform#22](https://github.com/jdanielarenasv/runkay-platform/pull/22) (reglas `transfers.ts`, documentación y referencias). Mobile sin cambios.
- **Hecho:** el organizador permite ceder el cupo y fija el plazo en el formulario del evento. Quien tiene una inscripción confirmada, sin el kit entregado, la ofrece desde «Mis inscripciones» escribiendo un correo. A la otra persona le llega un enlace a `/ceder-cupo`. La acepta con su cuenta y los términos vigentes, si tiene el perfil completo, es adulta y cumple la modalidad. La inscripción pasa a su perfil con un QR nuevo; el pago sigue con quien pagó. Hasta que la acepta, el cupo es de quien lo ofreció, que puede anular el ofrecimiento. Con esto queda completo el punto 7 (P2) de la fase 5. Seed: la Caminata permite ceder. Guion: paso 13 (Jorge le cede su caminata a Lucía).
- **Arreglo de paso:** los recordatorios de 7 días y 1 día van a cada cuenta dueña de sus inscripciones. Antes, quien pagó recibía los datos de quien ya había reclamado su perfil (fase 3b).
- **Verificación:** `npm run verify` 14/14; reglas 175/175; backend 336/336 y e2e 58/58 (21 suites, con la de migraciones) en una base desechable; Vitest 246; historias 811/811; guion de la demo 11/11 (pasos 1 a 13, capturas 13-* a 390 y 1440) tras `npm run demo -- --reset`.
- **Revisión:** `/code-review` encontró estos problemas, todos corregidos:
  - Un correo que no salía dejaba sin enlace vivo y la web decía que se había enviado.
  - Quien aceptaba no recibía recordatorios.
  - El envío de ofrecimientos no tenía límite.
  - Faltaba la aceptación legal de quien acepta.
  - El mensaje para un menor era engañoso.
  - Un ofrecimiento anulado se informaba como «ya aceptado».
  - Ofrecer y aceptar a la vez podían cruzarse.
- **Pendientes de esta fase:** quien acepta no recibe aviso en la campana (solo correos). En desarrollo, Next mostraba «1 Issue» en las páginas con sesión. Aquí se dijo que no lo causaba esta fase, y no era así: era el plazo de `TransferSlot` (ver «Arreglo antes de la demo: el «1 Issue»»).
- **Supuestos:** en DECISIONES.md (2026-12-16, ceder el cupo).

### Arreglo antes de la demo: el «1 Issue» de `next dev` (2026-12-16, cerrado)

- **Integrado** con merge commit: [runkay-web#21](https://github.com/jdanielarenasv/runkay-web/pull/21) (merge `24b90d4`) y el PR de la plataforma con la referencia y la documentación.
- **Hecho:** el globo rojo «1 Issue» eran dos errores de hidratación por fechas con hora que Node y Chrome escriben distinto. Uno era el plazo para ceder el cupo (`long` + `short`: «, 8:00» en Node y «a las 8:00» en Chrome). El otro, el espacio de «a. m.» en la tabla de inscritos y en Kits. `formatPeruDateAtTime` y `formatPeruShortDateTime` (`ui/Typography.tsx`) los escriben igual en los dos lados. El guion falla si se ve el globo.
- **Verificación:** Vitest 249, historias 811/811, guion 11/11 tras `--reset`. Recorrido de 27 páginas a 390 y 1440, sin globo.
- **Pendientes:** ninguno. El aviso de View Transition se arregló aparte (abajo). El «404 de `/dashboard/reportes`» no era un error: esa dirección no existe.

### Arreglo antes de la demo: aviso de View Transition en la consola (2026-12-16, cerrado)

- **Integrado** con merge commit: [runkay-web#22](https://github.com/jdanielarenasv/runkay-web/pull/22) (merge `97d16fc`) y el PR de la plataforma con la referencia y la documentación.
- **Hecho:** se quitó `@view-transition` del sitio público. Chrome la abortaba en las cargas completas hacia páginas sin `PublicShell` («InvalidStateError… opt-in disabled» en la consola), y a menudo también cuando las dos páginas la activaban.
- **Verificación:** cuatro navegaciones completas con Playwright, dos veces, sin el aviso; Turborepo de la web 5/5.
- **Pendiente:** un error de hidratación en la portada al recargarla entera; se arregló el camino real, las migas de pan (abajo).

### Arreglo antes de la demo: migas de pan sin recargar la página (2026-12-16, cerrado)

- **Integrado** con merge commit: [runkay-web#23](https://github.com/jdanielarenasv/runkay-web/pull/23) (merge `f973312`) y el PR de la plataforma con la referencia y la documentación.
- **Hecho:** las migas de pan de las vistas públicas recargaban la página entera. Al volver a «Inicio», `next dev` daba a veces un error de hidratación en la portada (el globo «1 Issue»). `SiteBreadcrumbs` navega sin recargar en las 14 vistas, y una prueba lo vigila.
- **Verificación:** Vitest 250, historias 811/811, guion 11/11 tras `--reset`. Ocho clics en «Inicio», sin recarga ni errores.
- **Pendiente:** el error al forzar una recarga completa de la portada; se arregló abajo.

### Arreglo antes de la demo: error de hidratación de la portada al recargar (2026-12-16, cerrado)

- **Integrado** con merge commit: [runkay-web#24](https://github.com/jdanielarenasv/runkay-web/pull/24) (merge `0f9be35`) y el PR de la plataforma con la referencia y la documentación.
- **Hecho:** en `next dev`, con los scripts en caché, React hidrataba antes de recibir todos los datos de la página, se suspendía dentro de `div.home` y un error de React 19.2.3 lo reportaba como desajuste. `HydrateWhenParsed` (layout raíz, solo fuera de producción) espera a que el HTML termine de leerse, con tope de 1 s. Pasaba en cualquier recarga con caché, no solo con `location.href`.
- **Verificación:** sin el cambio 9/20 recargas con error, con él 0/20; 0/120 en todas las variantes; build de producción 0/60. Vitest 254, historias 811/811, guion 11/11.

### Antes de la demo: Next 16.5.2 y Storybook 10.6 (2026-12-16, cerrado)

- **Integrado** con merge commit: [runkay-web#25](https://github.com/jdanielarenasv/runkay-web/pull/25) (merge `9fea2e0`), [runkay-backend#15](https://github.com/jdanielarenasv/runkay-backend/pull/15) (merge `200fa254`), [runkay-mobile#6](https://github.com/jdanielarenasv/runkay-mobile/pull/6) (merge `c1a77d7`) y el PR de la plataforma con el lockfile, las referencias y la documentación.
- **Hecho:** Next 16.5.2 y Storybook 10.6.10 en web; Storybook 10.6/10.7 en mobile; typescript-eslint 8.76 en backend. React de Next 16.5.2 corrige el error de hidratación de la portada, así que se quitó `HydrateWhenParsed`. Detalle en HANDOFF.md.
- **Verificación:** Vitest 250, historias 811/811, guion 11/11 en frío; backend 336; mobile 574. Recargas con caché en `/`, `/eventos` y `/creditos` sin errores.
- **Pendiente:** probar el Storybook de mobile en un emulador o dispositivo.
