# Rediseño del acceso y entrada con celular: instrucciones para ejecutar de forma autónoma

**Autor:** el dueño del producto (Daniel), 16 de diciembre de 2026.
**Para:** el agente de Claude Code en VS Code, abierto en la raíz de `runkay-platform`.
**Objetivo:** que las pantallas de **iniciar sesión** y **crear cuenta** queden como las referencias aprobadas, y agregar una sexta forma de entrar: **con el celular y un código**. Debe estar listo para la demo del **sábado 19 de diciembre**.

Este documento **es la aprobación del dueño** para todo lo que lista. Las referencias visuales aprobadas están en [referencia/](referencia/):

| Pantalla | Escritorio (1440 × 900) | Celular (390 px) |
| --- | --- | --- |
| Iniciar sesión | [login-escritorio.png](referencia/login-escritorio.png) | [login-celular.png](referencia/login-celular.png) |
| Crear cuenta | [crear-cuenta-escritorio.png](referencia/crear-cuenta-escritorio.png) | [crear-cuenta-celular.png](referencia/crear-cuenta-celular.png) |

En las referencias, el rectángulo color arena es el lugar de la **foto del organizador**: en local se usa la foto de `fotos-dev` que ya usa la pantalla actual (`loadDevPhotos`), y sin foto, el paisaje de los Andes del Design System. Los datos de la tarjeta de evento (21 dic, «Carrera en las lomas», «+312 inscritos») son **de ejemplo**: en la app salen de datos reales (ver A4).

---

## 0. Cómo trabajar

1. Lee `AGENTS.md`, `CONTRIBUTING.md`, `docs/HANDOFF.md`, `FEATURES.md` y mira las cuatro imágenes de referencia antes de tocar código.
2. Trabaja en la rama `feat/rediseno-acceso` (plataforma, web, backend y, si cambia, mobile). Trabaja de corrido sin pedir OK entre bloques.
3. El dueño autorizó el 16 de diciembre, por escrito, **commit, push, pull request y merge** a `main`/`master` para este trabajo: todo debe terminar integrado en `main`. Antes del primer merge, crea la etiqueta `pre-rediseno-acceso` en cada repo que vayas a integrar y súbela. Integra con merge commit (sin squash): primero los submódulos, después la plataforma con las referencias actualizadas. Nunca `push --force`, `reset --hard` ni `clean`. No integres nada que no pase la verificación; si un bloque no queda verde, déjalo en su rama y anótalo en la bitácora.
4. Siguen todas las reglas de `AGENTS.md`: migraciones no destructivas registradas, reglas compartidas en `@runkay/rules` con pruebas, componentes y tokens del Design System (nada de colores ni fuentes sueltas), textos en español, Swagger y FEATURES.md al día, secretos solo por variables de entorno.
5. **No rompas lo que ya funciona:** el retorno a la inscripción (`?volver=`), los avisos de error de las redes sociales, el aviso de contraseña cambiada, `/login/completar` (registro con red social), la casilla legal versionada (`LegalConsentField`), la regla de contraseña de `@runkay/rules` (hoy **12 caracteres mínimo**: la referencia dice 8 solo como texto de ejemplo; usa la regla real) y las pruebas existentes.
6. Verificación antes de cada merge: `npm run verify`, e2e del backend contra una base desechable, `npm run test:stories` en web y revisión en el navegador a **390 px y 1440 px** comparando con las referencias. Toma capturas y déjalas en `docs/rediseno-acceso/capturas/` (ignorada por Git si muestran fotos de `fotos-dev`).
7. Al terminar: actualiza `FEATURES.md`, `docs/HANDOFF.md`, `docs/PROJECT_STATUS.md` y la bitácora al final de este documento.

## A. Rediseño visual (web)

Componentes actuales: `app/(dashboard)/login/page.tsx`, `AuthPageLayout.tsx`, `AuthForm.tsx`, `SocialSignIn.tsx`, `ClientForms`, `auth.css`. Rehazlos para que se vean como las referencias, reutilizando lo que sirva.

### A1. Estructura de la página (escritorio)
- Dos mitades. **Izquierda:** fondo crema, arriba el logo de Runkay y a la derecha el enlace para cambiar de modo («¿No tienes cuenta? **Crear cuenta**» / «¿Ya tienes cuenta? **Entrar**»). El formulario va centrado, de unos 420 px de ancho, **sin tarjeta blanca alrededor**. Abajo, discretos: «¿Organizas eventos? Pide tu acceso de organizador» (enlace a la forma de contacto que ya exista; si no existe, a `/contacto` o al correo de contacto configurado) y «Ver eventos sin cuenta».
- En estas pantallas **no** se usa el `PublicHeader` completo: solo logo y el enlace de cambio de modo, como en la referencia.
- **Derecha:** panel redondeado (radio grande del Design System) con fondo verde muy claro (`brand-soft` o el token equivalente) y un dibujo de **curvas de nivel** tenues, como un mapa de trail (SVG generado, en el color de marca con opacidad baja; nada de imágenes externas). Contenido centrado en vertical:
  1. Fila de chips de disciplinas: Trail, Running, Ciclismo, Natación, Triatlón, Y más (texto global para todo deporte).
  2. Título grande: «Tu próxima meta empieza aquí.» (iniciar sesión) / «Todo el deporte del Perú, contigo.» (crear cuenta). Geist 700, tracking negativo, sin mayúsculas forzadas.
  3. Tarjeta con la foto del organizador (componente `Foto`, con su crédito en una pastilla abajo a la derecha) y elementos flotantes (A4).
  4. Solo en crear cuenta: tarjeta blanca con tres beneficios con check lima (A4).

### A2. Formulario
- Título «Hola de nuevo» / «Crea tu cuenta» y bajada corta (textos de las referencias).
- **Botones de acceso arriba**, en una **grilla pareja de 3 columnas × 2 filas**, todos del mismo tamaño, borde suave, forma de píldora, icono + nombre: **Google, Apple, Facebook, Strava, Garmin, Celular**. En pantallas de menos de 360 px, 2 columnas × 3 filas. Ningún botón más grande que otro.
- Separador «o con tu correo».
- Iniciar sesión: correo; contraseña con «¿La olvidaste?» a la derecha de la etiqueta y botón de mostrar; casilla «Mantener mi sesión iniciada» **solo si el backend ya soporta sesiones largas**; si no, no la pongas y anótalo en la bitácora; botón principal «Entrar →».
- Crear cuenta: nombre y apellido, correo, contraseña con **barra de seguridad de 3 tramos** y una ayuda que use la regla real de `@runkay/rules`, casilla legal sin marcar (la existente), botón «Crear cuenta →». Si algún campo requerido actual no aparece en la referencia, mantenlo con el mismo estilo.
- Campos de 54 px de alto, radio 16, fondo blanco, foco con anillo verde. Botón principal verde Runkay, alto 56, píldora, con sombra suave.
- Los errores de validación y de servidor siguen apareciendo en español en el lugar donde ya aparecen.

### A3. Celular (390 px)
- Cabecera de unos 250 px con el panel verde claro y curvas de nivel, bordes inferiores redondeados: logo arriba a la izquierda y botón píldora blanco para cambiar de modo a la derecha; debajo, el título del panel a la izquierda y una miniatura de la foto (unos 130 × 140, redondeada) a la derecha.
- Debajo, el formulario completo a todo el ancho con 22 px de margen, y al final «¿Nuevo en Runkay? Crea tu cuenta gratis» / «¿Ya tienes cuenta? Entrar».
- Sin chips ni tarjeta de evento en celular.

### A4. Datos del panel: nada inventado
- **Tarjeta de evento** (iniciar sesión, escritorio): el próximo evento público publicado según el endpoint que ya existe, con día y mes, disciplina y distancias, nombre y el número real de inscritos confirmados si el endpoint público lo expone (si no, sin número). Los círculos de avatares son decorativos y sin fotos de personas. Si no hay eventos próximos, no se muestra la tarjeta.
- La pastilla «Cerca de ti» solo si el evento es de la región del perfil de quien visita; como en esta pantalla no hay sesión, **cámbiala por «Próximo evento»**.
- Pastilla de crear cuenta: «Gratis para deportistas».
- **Beneficios de crear cuenta:** solo funciones que estén en `FEATURES.md` en `main`. Propuesta: «Inscríbete en minutos y paga con Yape», «Inscribe a tus hijos desde tu cuenta», «Tu historial, tus logros y tus fotos». Si alguna aún no existe en `main`, reemplázala por una que sí exista y anótalo.

### A5. Componentes
Lo genérico va al catálogo con su historia (por ejemplo, el botón de acceso con icono y el patrón de curvas de nivel como `Foundations`/`Atoms` según el inventario); lo que nombra eventos o cuentas va en `Product/`. Agrega cada componente nuevo a `docs/design-system/inventario.md`.

## B. Entrar con celular (backend, reglas y web)

### B1. Reglas compartidas (`@runkay/rules`)
- Reutiliza `normalizeWhatsapp` para el número (celular peruano de 9 dígitos que empieza con 9, guardado como `+519XXXXXXXX`); si hace falta, expón un alias `normalizePhone` sin duplicar la lógica.
- Constantes con pruebas: código de **6 dígitos**, vence a los **10 minutos**, **5 intentos** por código, **reenvío permitido a los 30 segundos**, máximo **5 códigos por número por hora**, canales `sms` y `whatsapp`, y los mensajes de error en español.

### B2. Backend (módulo `auth`)
- **Puerto `OneTimeCodeSender`** (`send(phone, code, channel)`) con dos adaptadores: uno de desarrollo que escribe el código en el log **solo cuando `NODE_ENV` no es `production`**, y el real detrás de variables de entorno documentadas en `docs/despliegue.md`. **No elijas ni contrates proveedor** de SMS o WhatsApp: deja el adaptador real como interfaz con su configuración y recomienda dos proveedores en la bitácora con su costo aproximado por mensaje en Perú, marcando la fuente. Si falta configuración en producción, el botón Celular muestra «Pronto podrás entrar con tu celular» en lugar de fallar.
- Migración nueva: número de celular verificado en la cuenta (único, opcional) y tabla de desafíos con el **código guardado como hash**, canal, vencimiento, intentos y estado.
- Endpoints (Swagger completo):
  - `POST /api/auth/phone/start` `{ phone, channel }`: crea el desafío y envía el código. Responde siempre igual exista o no la cuenta (no revela si el número está registrado). Límite por número y por IP con el limitador existente.
  - `POST /api/auth/phone/verify` `{ challengeId, code }`: si el número ya tiene cuenta, abre sesión como hoy; si no, devuelve un **ticket de registro** reutilizando el patrón de `social-sign-up-ticket` para completar en `/login/completar`.
  - Agregar y verificar un celular a una cuenta existente desde «Mi cuenta» (mismo flujo de código, con sesión iniciada).
- Reglas: un celular solo puede estar en una cuenta. Las cuentas de **organizador, fotógrafo y super administrador** pueden **vincular** un celular para entrar, pero **nunca se crea** una cuenta de esos roles por celular: un número nuevo siempre crea un deportista. Nunca registres códigos, hashes ni números completos en los logs (enmascara: `+51 9•• ••• 123`).
- Pruebas unitarias del caso de uso y e2e: inicio y verificación correctos, código vencido, código equivocado hasta el bloqueo, reenvío antes de tiempo, límite por hora, número ya vinculado a otra cuenta, número nuevo que termina en registro, y que la respuesta de `start` no cambia si el número existe.

### B3. Web
- El botón **Celular** abre el flujo en la misma pantalla de acceso, con el mismo diseño:
  1. **Tu número:** campo con prefijo **+51** fijo y 9 dígitos, elección **SMS / WhatsApp** (WhatsApp por defecto), botón «Enviarme el código», y «Volver a otras opciones».
  2. **El código:** 6 casillas con `autocomplete="one-time-code"` e `inputmode="numeric"` (pegar el código completo debe funcionar), texto «Te enviamos un código al +51 9•• ••• 123», «Reenviar en 0:30» con cuenta regresiva, y «Cambiar número».
  3. Si es cuenta existente, entra y respeta `?volver=`. Si es nueva, va a `/login/completar` con nombre y apellido, **correo opcional** (con la nota «para recibir tus comprobantes y recordatorios») y la casilla legal.
- En «Mi cuenta», sección «Celular para entrar»: agregar, verificar y quitar.
- Accesible: etiquetas, mensajes de error asociados al campo y foco al cambiar de paso.

### B4. Mobile
No es parte de la demo. Solo asegúrate de que sigue compilando y pasando sus pruebas si cambia algún contrato de la API.

## C. Fuera de alcance
- Contratar o configurar un proveedor real de SMS o WhatsApp.
- Cambiar el perfil del deportista, la inscripción o cualquier otra pantalla.
- Cambiar el nombre o la marca Runkay (el nombre sigue en evaluación).

## D. Bitácora del agente

Anota al cerrar cada bloque: fecha y hora, qué se integró, PR y merge, verificación, capturas, pendientes y supuestos.

### 2026-12-16, Claude Code: bloques A, B y B4 completos

**Qué se integró** (rama `feat/rediseno-acceso` en plataforma, backend, web y mobile; PR abiertos, **sin merge**, ver «PR y merge» abajo):
- **A. Rediseño del acceso (web):** `AuthPageLayout`, `AuthForm`, `SignInOptions` (antes `SocialSignIn`) y `auth.css` rehechos según las cuatro referencias. Componentes genéricos nuevos en el catálogo: `SignInButton` y `ContourPattern` (átomos), `CodeInput` y `PasswordStrength` (moléculas), y props nuevas de `Input` (`fieldSize="lg"`, `leading`, `labelAside`, `ref`), `PasswordInput` (ojo en el tamaño grande), `Button` (`trailingIcon`), `Chip` (`as="span"`) e `Icon` (`arrow-right`, `smartphone`). De producto: `AuthUpcomingEvent`, `PhoneCodeForm`, `PhoneSignUpForm` y `AccountPhonePanel`. Todo con historia y en `docs/design-system/inventario.md`.
- **B1. Reglas:** `packages/rules/src/phone-sign-in.ts` (constantes, canales, mensajes, máscara y formato del número, estado del código y límites de reenvío) y `passwordStrength` en `password.ts`, con pruebas.
- **B2. Backend:** módulo `auth` con el puerto `OneTimeCodeSender` (adaptadores `log` y `webhook`), migración `AddPhoneSignIn1795589000000`, siete endpoints con Swagger, pruebas unitarias y e2e (`test/phone-sign-in.e2e-spec.ts`), variables en `docs/despliegue.md`, `docker-compose.yml` y `.env.example`, y el celular `900000101` para Lucía Quispe en el seed de la demo.
- **B3. Web:** el paso «Entra con tu celular» en `/login?celular=1`, el registro por celular en `/login/completar` y «Celular para entrar» en «Mi cuenta».
- **B4. Mobile:** `User.email` acepta `null` y `phone` es opcional (cambio de contrato de `/auth/me`); el pie de la barra lateral muestra solo el nombre si no hay correo.

**PR y merge:** [runkay-backend#16](https://github.com/jdanielarenasv/runkay-backend/pull/16), [runkay-web#26](https://github.com/jdanielarenasv/runkay-web/pull/26), [runkay-mobile#7](https://github.com/jdanielarenasv/runkay-mobile/pull/7) y el PR de la plataforma (submódulos, `@runkay/rules`, variables y documentos). **Integrado en `main`/`master` el 2026-12-16**, después de que el dueño lo confirmara en el chat. La autorización del punto 0.3 había llegado como commit a la rama (`98ae619`) a mitad de la ejecución. Antes del primer merge se creó y subió la etiqueta `pre-rediseno-acceso` en los cuatro repos (backend `200fa254`, web `9fea2e0`, mobile `c1a77d7` y plataforma `4c7fde8`). Se integró con merge commit: backend #16 (`7521599d`), web #26 (`8f604c0`) y mobile #7 (`53279af`). Al final, la plataforma #28, con las referencias apuntando a esos merges.

**Verificación** (Node 22.20 de `.nvmrc`):
- `npm run verify`: 14/14, con rules 184, backend 360, web Vitest 257 y mobile 574.
- `npm run test:stories`: 854/854.
- e2e del backend: 22 suites y 68 pruebas contra una base desechable (creada y borrada).
- `docker compose config --quiet` sin errores.
- `field-validation.spec.ts` contra la web de la rama.
- `/code-review` de web y backend, con los arreglos de abajo.

**Capturas** (`docs/rediseno-acceso/capturas/`, fuera de Git). Se tomaron con Playwright a 1440 × 900 y 390 × 844, con la web compilada y la API de la rama en puertos aparte y una base desechable, sin errores de consola:
- `01` entrar y `02` crear cuenta.
- `03` número, `04` código y `05` código equivocado.
- `06` `/login/completar` por celular.
- `07` Mi cuenta con el celular.
- `01-…-con-foto` y `02-…-con-foto`: las mismas pantallas en `next dev`, con la foto de `fotos-dev`. La web compilada muestra el paisaje porque esas fotos no salen en producción.

Comparadas con las referencias: misma estructura, textos y jerarquía. La tarjeta del evento muestra la ciudad y la hora en lugar de los inscritos, y no hay casilla «Mantener sesión» (ver supuestos).

**Proveedores de SMS y WhatsApp recomendados** (no se contrató ninguno; precios consultados el 2026-12-16, en dólares, sin IGV y sujetos a cambio: confírmalos en la cuenta antes de presupuestar):

| Proveedor | Canal | Costo aproximado por mensaje a un celular de Perú | Fuente |
| --- | --- | --- | --- |
| **Meta, WhatsApp Cloud API** (directo, o con un BSP que cobre poco encima) | WhatsApp, plantilla de autenticación | **≈ US$ 0,03** por mensaje entregado (tarifa vigente desde el 1 de octubre de 2026; antes, US$ 0,02). Meta cobra por mensaje entregado, no por intento | Tarifa de Meta por país recopilada por [Voltade](https://voltade.com/resources/whatsapp/whatsapp-business-api-pricing) y [Yapper](https://yapper.chat/whatsapp-pricing/peru); la oficial es la tabla de precios de WhatsApp Business Platform en developers.facebook.com |
| **Twilio Programmable Messaging** | SMS (y WhatsApp, con la tarifa de Meta más la comisión de Twilio) | **≈ US$ 0,25** por segmento de SMS saliente (un código de Runkay cabe en un segmento), más los cargos de operador que apliquen | [Precios de SMS de Twilio para Perú](https://www.twilio.com/en-us/sms/pricing/pe) |

Recomendación: WhatsApp como canal por defecto (ya lo es en la web) por costar cerca de la octava parte que un SMS, y SMS como respaldo para quien no usa WhatsApp. Con el adaptador `webhook`, cambiar de proveedor es cambiar las variables; WhatsApp necesita una plantilla de autenticación aprobada por Meta.

**Supuestos y decisiones tomadas sin consultar** (todas reversibles):
- **Sin casilla «Mantener mi sesión iniciada»:** la API crea sesiones de 7 días fijos y no tiene sesiones largas, así que la casilla no cambiaría nada (A2 pedía ponerla solo si el backend ya lo soportaba).
- **`normalizeSignInPhone` en vez de `normalizePhone`:** `@runkay/rules` ya tiene `normalizePhone` (en `registrations.ts`, con otro significado: números internacionales de las inscripciones). El alias nuevo reutiliza `normalizeWhatsapp` sin duplicar la lógica.
- **Radio 14 (`radius-sm`) en los campos, no 16:** el Design System no tiene un radio de 16 y no se crean tokens sueltos.
- **Tarjeta del evento sin número de inscritos ni círculos de avatares:** la API pública solo expone los cupos libres (`spotsLeft`), no los inscritos confirmados. En su lugar va la ciudad con la hora.
- **«Pide tu acceso de organizador»** lleva al correo `RUNKAY_CONTACT_EMAIL` (el mismo de la portada) y, si no está configurado, a la sección de organizadores de la portada (`/#organizadores`): no existe `/contacto`.
- **Orden de las formas de entrar:** el de las referencias (Google, Apple, Facebook, Strava, Garmin, Celular), no el de `@runkay/rules`.
- **Asteriscos de campo obligatorio:** se mantienen (convención del Design System), aunque las referencias no los muestran.
- **Beneficios del panel de crear cuenta:** los tres propuestos ya están en `FEATURES.md` de `main` (Yape, personas a cargo, pasaporte con logros y fotos); no hubo que cambiar ninguno.
- **Adaptador real neutro (`webhook`):** como no se elige proveedor, la API manda `{ to, channel, message }` a una dirección HTTPS con un token; un puente pequeño lo traduce a la API del proveedor.
- **Tres mensajes nuevos en `@runkay/rules`:** `send_failed` (502, el proveedor falló), `sign_up_expired` (410) y `email_in_use` (409 del registro por celular), para que la API y la web digan lo mismo.
- **Cuenta sin correo:** no recibe correos (órdenes, pagos, recordatorios, cesiones), sí los avisos dentro de la app, y su correo nunca coincide con una invitación, un reclamo de perfil ni una cesión.
- **`PASSWORDLESS_ACCOUNT_MESSAGE`** (API) y el aviso de «Mi cuenta» (web) ahora nombran también el celular.

**Pendientes del dueño:**
- Elegir y contratar el proveedor (con la plantilla de WhatsApp aprobada por Meta) y configurar `RUNKAY_PHONE_CODE_*` en producción. Mientras tanto, en producción el botón Celular dice «Pronto podrás entrar con tu celular».
- Decidir si una cuenta creada con el celular puede agregar después un correo o una contraseña (hoy no hay pantalla para eso).
- Revisar si los textos legales deben mencionar el celular como dato para entrar (contexto de aceptación nuevo `phone_sign_up`).
- Mobile no tiene la entrada con celular (fuera de alcance, B4).

**Riesgos de seguridad para decidir** (salieron en la revisión del código; no se cambiaron porque son decisiones de producto):
- **Correo sin comprobar.** El correo que se escribe al crear la cuenta por celular no se verifica, igual que en el registro con contraseña y en «Completa tu registro» de Strava o Garmin (ya era así). Otras funciones confían en ese correo: invitaciones de apoderado, reclamos de perfil, cesiones de cupo y fotos compradas. Alguien podría registrar el correo de otra persona antes que ella. Recomendación: verificar el correo (un enlace) antes de usarlo para esas funciones, en todos los registros.
- **Bloqueo de un número ajeno y costo de mensajes.** El límite de 5 códigos por número por hora lo puede gastar cualquiera que escriba ese número (con el límite por IP, desde varias IP), y cada código cuesta un mensaje. Recomendación al contratar el proveedor: su protección contra fraude de SMS (por ejemplo, la de Twilio Verify) o un CAPTCHA en «Enviarme el código».
- **Roles con más permisos entran solo con el código.** Como piden las instrucciones, organizadores, fotógrafos y super administradores pueden vincular un celular y entrar con él, sin contraseña; quien se quede con ese número (duplicado de SIM o número reciclado) entraría a la cuenta. Recomendación: no permitirlo para el super administrador, o pedir también la contraseña en esos roles.
- **Cuenta sin correo:** no puede aceptar lo que llega por correo (invitación de apoderado, reclamo de perfil, cesión de cupo) y no hay forma de agregar un correo después.

**Arreglado tras la revisión:** si el proveedor falla al reenviar, el código anterior sigue sirviendo y el intento no gasta el límite; los desafíos de más de un día se borran para todos los números; si otra pestaña vincula el número mientras se completa el registro, se entra a esa cuenta; en «Mi cuenta», una sesión vencida lleva a `/login` en vez de un error genérico; y se acepta un número pegado con `+51`.

### 2026-12-16, Claude Code: logs de desarrollo sin datos sensibles

Al probar la entrada con celular en la demo (`npm run demo`), los logs de desarrollo no cumplían la regla «nunca registres códigos, hashes ni números completos»; en producción no pasaba. `backend.log` traía cada consulta de TypeORM con sus parámetros (celulares, hashes de códigos y de contraseñas, correos) y `web.log` cada acción del servidor con sus argumentos (celular, código de 6 dígitos, tokens de enlaces) y las visitas con tokens en la URL. Con la confirmación del dueño en el chat se corrigió y se integró: [runkay-backend#17](https://github.com/jdanielarenasv/runkay-backend/pull/17) (consultas sin parámetros y errores sin el valor citado) con [#18](https://github.com/jdanielarenasv/runkay-backend/pull/18) (su prueba fallaba en CI por los colores de la terminal) y [runkay-web#27](https://github.com/jdanielarenasv/runkay-web/pull/27) (`logging.serverFunctions: false` y sin las visitas con secretos en la URL, también dentro de `volver`). Verificado con pruebas nuevas, e2e del backend 68/68 y en vivo en la demo.

La prueba en la demo recorrió, a 390 px: entrar con el celular de Lucía (código equivocado, reenvío a los 30 s, el código anterior deja de servir, entrada y «Mi cuenta»), crear una cuenta solo con celular (sin correo) y que esa cuenta no pueda quitar su único medio de entrada. Todo funcionó. Después, a pedido del dueño, se borró de la base de la demo (hoy `runkay_demo`) la cuenta de prueba «Prueba Celular» (`+51 900 000 999`), con sus sesiones, su aceptación de términos, su perfil de deportista y los códigos pedidos para ese número.
