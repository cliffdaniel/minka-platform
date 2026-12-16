# Rediseño del acceso y entrada con celular: instrucciones para ejecutar de forma autónoma

**Autor:** el dueño del producto (Daniel), 16 de diciembre de 2026.
**Para:** el agente de Claude Code en VS Code, abierto en la raíz de `minka-platform`.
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
4. Siguen todas las reglas de `AGENTS.md`: migraciones no destructivas registradas, reglas compartidas en `@minka/rules` con pruebas, componentes y tokens del Design System (nada de colores ni fuentes sueltas), textos en español, Swagger y FEATURES.md al día, secretos solo por variables de entorno.
5. **No rompas lo que ya funciona:** el retorno a la inscripción (`?volver=`), los avisos de error de las redes sociales, el aviso de contraseña cambiada, `/login/completar` (registro con red social), la casilla legal versionada (`LegalConsentField`), la regla de contraseña de `@minka/rules` (hoy **12 caracteres mínimo**: la referencia dice 8 solo como texto de ejemplo; usa la regla real) y las pruebas existentes.
6. Verificación antes de cada merge: `npm run verify`, e2e del backend contra una base desechable, `npm run test:stories` en web y revisión en el navegador a **390 px y 1440 px** comparando con las referencias. Toma capturas y déjalas en `docs/rediseno-acceso/capturas/` (ignorada por Git si muestran fotos de `fotos-dev`).
7. Al terminar: actualiza `FEATURES.md`, `docs/HANDOFF.md`, `docs/PROJECT_STATUS.md` y la bitácora al final de este documento.

## A. Rediseño visual (web)

Componentes actuales: `app/(dashboard)/login/page.tsx`, `AuthPageLayout.tsx`, `AuthForm.tsx`, `SocialSignIn.tsx`, `ClientForms`, `auth.css`. Rehazlos para que se vean como las referencias, reutilizando lo que sirva.

### A1. Estructura de la página (escritorio)
- Dos mitades. **Izquierda:** fondo crema, arriba el logo de Minka y a la derecha el enlace para cambiar de modo («¿No tienes cuenta? **Crear cuenta**» / «¿Ya tienes cuenta? **Entrar**»). El formulario va centrado, de unos 420 px de ancho, **sin tarjeta blanca alrededor**. Abajo, discretos: «¿Organizas eventos? Pide tu acceso de organizador» (enlace a la forma de contacto que ya exista; si no existe, a `/contacto` o al correo de contacto configurado) y «Ver eventos sin cuenta».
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
- Crear cuenta: nombre y apellido, correo, contraseña con **barra de seguridad de 3 tramos** y una ayuda que use la regla real de `@minka/rules`, casilla legal sin marcar (la existente), botón «Crear cuenta →». Si algún campo requerido actual no aparece en la referencia, mantenlo con el mismo estilo.
- Campos de 54 px de alto, radio 16, fondo blanco, foco con anillo verde. Botón principal verde Minka, alto 56, píldora, con sombra suave.
- Los errores de validación y de servidor siguen apareciendo en español en el lugar donde ya aparecen.

### A3. Celular (390 px)
- Cabecera de unos 250 px con el panel verde claro y curvas de nivel, bordes inferiores redondeados: logo arriba a la izquierda y botón píldora blanco para cambiar de modo a la derecha; debajo, el título del panel a la izquierda y una miniatura de la foto (unos 130 × 140, redondeada) a la derecha.
- Debajo, el formulario completo a todo el ancho con 22 px de margen, y al final «¿Nuevo en Minka? Crea tu cuenta gratis» / «¿Ya tienes cuenta? Entrar».
- Sin chips ni tarjeta de evento en celular.

### A4. Datos del panel: nada inventado
- **Tarjeta de evento** (iniciar sesión, escritorio): el próximo evento público publicado según el endpoint que ya existe, con día y mes, disciplina y distancias, nombre y el número real de inscritos confirmados si el endpoint público lo expone (si no, sin número). Los círculos de avatares son decorativos y sin fotos de personas. Si no hay eventos próximos, no se muestra la tarjeta.
- La pastilla «Cerca de ti» solo si el evento es de la región del perfil de quien visita; como en esta pantalla no hay sesión, **cámbiala por «Próximo evento»**.
- Pastilla de crear cuenta: «Gratis para deportistas».
- **Beneficios de crear cuenta:** solo funciones que estén en `FEATURES.md` en `main`. Propuesta: «Inscríbete en minutos y paga con Yape», «Inscribe a tus hijos desde tu cuenta», «Tu historial, tus logros y tus fotos». Si alguna aún no existe en `main`, reemplázala por una que sí exista y anótalo.

### A5. Componentes
Lo genérico va al catálogo con su historia (por ejemplo, el botón de acceso con icono y el patrón de curvas de nivel como `Foundations`/`Atoms` según el inventario); lo que nombra eventos o cuentas va en `Product/`. Agrega cada componente nuevo a `docs/design-system/inventario.md`.

## B. Entrar con celular (backend, reglas y web)

### B1. Reglas compartidas (`@minka/rules`)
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
- Cambiar el nombre o la marca Minka (el nombre sigue en evaluación).

## D. Bitácora del agente

Anota al cerrar cada bloque: fecha y hora, qué se integró, PR y merge, verificación, capturas, pendientes y supuestos.

- _(vacío)_
