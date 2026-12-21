# Cobros con Yape, firma de documentos, código por WhatsApp y fotos sin comisión: instrucciones para ejecutar de forma autónoma

**Autor:** el dueño del producto (Daniel), 17 de diciembre de 2026.
**Para:** el agente de Claude Code en VS Code, abierto en la raíz de `runkay-platform`.
**Se lanza con:** `/cobros-firmas`.

Este documento **es la aprobación del dueño** para todo lo que lista. Las decisiones salieron del chat del 17 de diciembre y están resumidas en la sección 1. Si algo no está aquí ni en el código, no lo inventes: anótalo en la bitácora como pendiente.

---

## 0. Cómo trabajar

1. Lee `AGENTS.md`, `CONTRIBUTING.md`, `docs/HANDOFF.md`, `FEATURES.md`, `docs/despliegue.md`, `docs/legal/` y este documento antes de tocar código. Revisa la bitácora del final: si ya hay bloques cerrados, continúa desde el primero que falte.
2. Trabaja en la rama `feat/cobros-firmas` en la plataforma y en cada submódulo que cambie. Revisa `git status` en todos y conserva los cambios ajenos. Trabaja de corrido, sin pedir OK entre bloques. Pregunta solo ante una decisión irreversible y dudosa.
3. **Autorización:** el dueño autorizó por escrito, el 17 de diciembre, **commit, push, pull request y merge** a `main`/`master` para este trabajo («deja todo en el repo para que visual studio ejecute todo esto», en respuesta a la pregunta de si el agente lo construye y lo lleva a `main`). Condiciones:
   - Antes del primer merge, crea y sube la etiqueta `pre-cobros-firmas` en cada repo que vayas a integrar.
   - Integra con merge commit (sin squash): primero los submódulos, después la plataforma con las referencias actualizadas.
   - Integra **por bloque** (A, B, C…), cada uno solo con la verificación en verde. Si un bloque no queda verde, déjalo en su rama y anótalo en la bitácora.
   - Nunca `push --force`, `reset --hard` ni `clean`.
   - **La demo del sábado 19 de diciembre no se puede romper.** Antes de cada merge, levanta `npm run demo` y recorre el guion de `docs/demo-deportista/GUION_DEMO.md`. Entre el viernes 18 a las 20:00 y el domingo 20 (hora de Lima) no integres nada a `main`: sigue trabajando en la rama.
4. Siguen todas las reglas de `AGENTS.md`:
   - migraciones no destructivas y registradas;
   - reglas compartidas en `@runkay/rules` con sus pruebas;
   - componentes y tokens del Design System, con historia e inventario;
   - textos en español;
   - Swagger y `FEATURES.md` al día;
   - secretos solo por variables de entorno, documentadas en `docs/despliegue.md`, `.env.example` y `docker-compose.yml`.
5. **Nada de pasarelas de pago** (Culqi, Niubiz, Izipay, Mercado Pago ni otras): el dueño las descartó. Runkay **no recibe ni retiene dinero**: el pago va directo del deportista al organizador o al fotógrafo.
6. **No contrates ni configures cuentas** de Meta, AWS ni ningún proveedor. Deja los adaptadores listos y los pasos para el dueño en `docs/despliegue.md`.
7. **Datos personales:**
   - Las capturas de pago, los documentos firmados y el texto leído de las capturas son privados.
   - Nunca van a los logs, ni completos ni en parte. Enmascara los números (`+51 9•• ••• 123`).
   - El repo es público: **no subas capturas reales de Yape** ni documentos reales. Para pruebas, genera imágenes y PDF sintéticos dentro de las pruebas. Si el dueño deja capturas reales en `pagos-dev/` (agrégala a `.gitignore`), úsalas solo en local para calibrar la lectura.
8. **Verificación antes de cada merge:**
   - `npm run verify`;
   - e2e del backend contra una base desechable;
   - `npm run db:check`;
   - `npm run test:stories` en web;
   - revisión en el navegador a **390 px y 1440 px**, con capturas en `docs/cobros-firmas/capturas/` (fuera de Git);
   - `/code-review` de lo que cambió.
9. Al cerrar cada bloque, actualiza `FEATURES.md`, `docs/HANDOFF.md`, `docs/PROJECT_STATUS.md` y la bitácora del final.

## 1. Decisiones del dueño (17 de diciembre)

| Tema | Decisión |
| --- | --- |
| Comisión de fotos | **0 %**. Runkay no cobra al fotógrafo por ahora. |
| Cobro de inscripciones y fotos | **Yape directo** al organizador o al fotógrafo, con **QR**. Lo descrito en esta tabla se hace en el bloque C. |
| Lectura de la captura | Una lectura automática (OCR gratuito en el servidor de Runkay) revisa la captura y dice **«Coincide»** o **«Revisar»**. |
| Confirmación del pago | **El organizador (o fotógrafo) siempre confirma.** Lo hace comparando el código de seguridad de la captura con la notificación de su Yape. Nunca se confirma un pago solo. |
| Código por celular | **Meta, WhatsApp Cloud API**, con una plantilla de autenticación. **Runkay asume el costo** (≈ S/ 0,10 por código, tarifa de Meta para Perú desde el 1 de octubre de 2026). No hay SMS. |
| Firma de documentos | **Firma electrónica propia de Runkay**, gratis y sin imprimir. El organizador sube el PDF y el deportista (o su apoderado) lo lee, firma con el dedo o con su nombre, y confirma con un código. Runkay sella el PDF con una hoja de firmas y un registro de evidencias. Se llama **«firma electrónica»**, nunca «firma digital». Requiere revisión de abogado antes de producción. |
| Búsqueda por selfie | **Amazon Rekognition** (ya construido). **Runkay paga el costo** (≈ US$ 0,001 por foto analizada y por búsqueda). Debe tener un límite mensual para que el gasto no se dispare. |

---

## A. Fotos sin comisión (pequeño, primero)

- En `@runkay/rules` (`photo-orders.ts`): `DEFAULT_PHOTO_COMMISSION_PERCENT = 0`. La variable `RUNKAY_PHOTO_COMMISSION_PERCENT` sigue existiendo para cambiarla en el futuro. Actualiza las pruebas.
- Revisa cada texto que mencione la comisión en web, correos, el panel del fotógrafo y `docs/legal/terminos-compra-fotos.md`. Con 0 %, di **«Runkay no cobra comisión: recibes el 100 % de cada venta»**. El libro de ganancias sigue anotando la comisión (0) por si cambia.
- Los pedidos ya creados conservan su porcentaje guardado: no reescribas datos.

## B. Código por WhatsApp con Meta

Hoy el puerto `OneTimeCodeSender` tiene los adaptadores `log` y `webhook` (`runkay-backend/src/modules/auth/infrastructure/one-time-code-senders.ts`).

### B1. Adaptador `meta`
- Agrega `RUNKAY_PHONE_CODE_SENDER=meta`, que envía por la **WhatsApp Cloud API** de Meta:
  - `POST https://graph.facebook.com/<versión>/<PHONE_NUMBER_ID>/messages`, con `Authorization: Bearer <token>`.
  - Mensaje de tipo `template` y categoría **autenticación**, con el código como parámetro del cuerpo y del botón «Copiar código». Usa el formato de la documentación oficial de Meta, consultada al implementar, y deja el enlace en el código.
- Variables, todas obligatorias salvo las que tienen valor por defecto:
  - `RUNKAY_META_WA_TOKEN`: token de usuario del sistema.
  - `RUNKAY_META_WA_PHONE_NUMBER_ID`
  - `RUNKAY_META_WA_TEMPLATE`: nombre de la plantilla aprobada.
  - `RUNKAY_META_WA_TEMPLATE_LANG`: por defecto `es`.
  - `RUNKAY_META_GRAPH_VERSION`: fija una versión vigente al implementar y documenta cómo subirla.
- Validación y fallas:
  - Si falta algo, avisa sin mostrar valores y cae a `log`, como hoy. En producción, sin canales, el botón Celular dice «Pronto podrás entrar con tu celular».
  - Con `meta`, el único canal es `whatsapp`. La web ya arma las opciones desde `channels`: comprueba que con un solo canal no aparezca la elección SMS/WhatsApp.
  - Errores de Meta: el usuario ve el mensaje de `send_failed` ya existente. El log lleva solo el código de error de Meta, nunca el número, el código ni el token.

### B2. Tope de gasto
Cada código lo paga Runkay. Agrega `RUNKAY_PHONE_CODE_DAILY_LIMIT` (por defecto **300** códigos por día, en total, para todo Runkay), con su regla y su prueba en `@runkay/rules`.
- Al llegar al tope, `start` responde un error claro en español («Por hoy no podemos enviar más códigos; entra con tu correo o con Google») y la web lo muestra en el paso del número.
- Avisa al super administrador una vez por día, con un correo y un aviso en la campana.
- Muestra en las métricas del super administrador los códigos enviados en el mes y el costo estimado. Usa `RUNKAY_PHONE_CODE_COST_PEN`, por defecto `0.10`, y di que es una estimación.

### B3. Pruebas y documentación
- Pruebas del adaptador con un `HttpClient` falso:
  - cuerpo y cabeceras correctos;
  - respuesta de error de Meta;
  - tiempo agotado;
  - el token no aparece en ningún mensaje de error.
- Prueba del tope diario.
- En `docs/despliegue.md`, sección **«WhatsApp con Meta (pasos del dueño)»**:
  1. Crear y verificar la empresa en Meta Business.
  2. Registrar un número de celular para Runkay.
  3. Crear la plantilla de autenticación en español (texto sugerido, botón «Copiar código») y esperar su aprobación.
  4. Crear un usuario del sistema con el permiso `whatsapp_business_messaging` y generar el token.
  5. Agregar un medio de pago en Meta.
  6. Llenar las variables.

## C. Yape con QR y lectura de la captura

Hoy, en la inscripción, el deportista ve el número y el titular de Yape del organizador, sube la captura y el organizador confirma o rechaza en `OrderReviewPanel`. La orden está en `registration_orders`, con `proofKey`, `operationNumber`, `reviewedAt` y demás columnas. Mejóralo así.

### C1. QR de Yape en el perfil
- **Organizador** (`OrganizerProfileForm`) y **fotógrafo** (perfil del fotógrafo) pueden subir la **imagen de su QR de Yape**, con la ayuda: «En tu Yape: Menú → Mi QR → Descargar».
- La imagen se sube así:
  - PNG o JPG de hasta 2 MB;
  - se vuelve a codificar con `sharp`, sin datos EXIF;
  - se guarda en el almacenamiento de archivos;
  - se comprueba que contiene un QR legible con una librería de código abierto con licencia permisiva (por ejemplo, `jsqr`). Si no hay QR, se rechaza con un mensaje claro.
- Migración no destructiva: clave del QR en cada perfil.
- El QR **solo se muestra a quien tiene un pago pendiente con ese organizador o fotógrafo**, nunca en páginas públicas.

### C2. Paso de pago
- Monto exacto en grande, el QR, el número y el titular con botón «Copiar», y tres pasos cortos:
  1. Escanea o yapea al número.
  2. Paga **exactamente** S/ X.
  3. Sube la captura.
- En celular: «Si pagas desde este mismo celular, descarga el QR o yapea al número».
- Sin QR cargado, queda como hoy: número y titular.
- El número de operación pasa a ser **opcional** para el deportista. La lectura lo llena.

### C3. Lectura automática de la captura (backend)
- **Puerto `PaymentProofReader`** con dos adaptadores:
  - `tesseract`: `tesseract.js`, licencia Apache 2.0, con los datos del idioma español **instalados desde npm y sin descargas en tiempo de ejecución**;
  - `none`: no lee y deja «Revisar a mano».
- Variable `RUNKAY_PAYMENT_PROOF_READER`: por defecto `tesseract`, también en producción (no tiene costo). Si no carga, usa `none` y avisa al arrancar.
- La lectura corre **en segundo plano**, en la cola o el worker existente, y no bloquea la subida.
- Saca de la captura, si aparecen: monto, fecha y hora, nombre del destinatario (Yape lo muestra recortado), número de operación y **código de seguridad** (3 dígitos).
- El analizador del texto es una función pura con pruebas. Usa varias variantes de captura: pantalla de «¡Yapeaste!», tema claro y oscuro, recortada y con zoom. Genera las imágenes **dentro de las pruebas** con `sharp` a partir de SVG con textos similares. Nunca uses capturas reales en el repo.
- **Resultado** (`coincide`, `revisar` o `ilegible`) con sus motivos. Los motivos y sus textos van en `@runkay/rules`, para que API y web digan lo mismo:
  - el monto no es igual al total de la orden;
  - el destinatario no coincide con el titular de Yape del perfil (comparación tolerante a tildes, mayúsculas y recortes);
  - la fecha es anterior a la creación de la orden o más de 72 horas posterior;
  - **el número de operación ya se usó** en otra orden del mismo destinatario;
  - **la misma imagen ya se subió** en otra orden (hash SHA-256 de la imagen original);
  - no se encontró el código de seguridad.
- Migración no destructiva con columnas explícitas en `registration_orders`:
  - monto leído, fecha leída, destinatario leído, código de seguridad, hash de la imagen;
  - resultado y motivos;
  - fecha de lectura.
  
  Llena `operationNumber` si el deportista no lo escribió.
- Índice que haga eficiente la búsqueda de operaciones e imágenes repetidas.
- El texto completo leído **no se guarda**: solo los campos.

### C4. Revisión del organizador
En `OrderReviewPanel` y en la vista de la orden:
- Una etiqueta **Coincide** (verde), **Revisar** (ámbar, con los motivos) o **No se pudo leer**.
- El **código de seguridad en grande**, con el texto: «Compáralo con la notificación de tu Yape. Si es el mismo, el pago es real».
- Monto, hora y número de operación leídos. La captura se abre al tocar.
- Confirmar y rechazar funcionan como hoy, **uno por uno**: no hay «confirmar todos». Una orden marcada «Revisar» pide un toque más («Ya lo comprobé en mi Yape»).
- En las métricas del organizador: cuántas órdenes coinciden, cuántas están por revisar y cuántas tienen capturas repetidas.

### C5. Pruebas
- Unitarias del analizador y del resultado.
- e2e: subir captura → lectura → orden con resultado → confirmar.
- Operación repetida e imagen repetida.
- La lectura falla y la orden sigue en revisión manual.
- El QR solo es visible con un pago pendiente.

## D. Firma de documentos sin imprimir

Módulo nuevo en el backend (`documents` o dentro de `events`; decide según la arquitectura) y pantallas en web.

### D1. El organizador sube documentos al evento
En la gestión del evento, sección **«Documentos para firmar»**:
- Sube un **PDF** de hasta 10 MB. Comprueba el tipo real del archivo y cuenta las páginas con `pdf-lib` (MIT).
- Le pone un título (por ejemplo, «Deslinde de responsabilidad» o «Autorización del apoderado») y elige **quién firma**:
  - cada participante adulto;
  - el apoderado de cada menor;
  - o ambos.
- Al subir, guarda el **hash SHA-256 del original**.
- Un documento con firmas **no se edita**: subir un cambio crea una **versión nueva**. Las firmas anteriores siguen ligadas a su versión, y el organizador decide si la versión nueva pide firmar otra vez.
- Ve la lista por documento: firmado o pendiente, por participante. Descarga cada PDF firmado y, si es simple de hacer, todos en un ZIP.

### D2. El deportista firma
- **Dónde:** en el asistente de inscripción, después de elegir a los participantes y antes del pago, un paso **«Firma los documentos»**. También desde «Mis inscripciones» si quedó pendiente.
- Una inscripción con firmas pendientes queda marcada como **«Falta firmar»**. El organizador lo ve en la lista, y el check-in del kit lo advierte.
- **Lectura:** el PDF se ve dentro de la página, cómodo en celular (`pdfjs-dist`, Apache 2.0, con el worker servido por Runkay). Antes de firmar marca «Leí el documento completo».
- **Firma:**
  - con el dedo o el mouse (canvas), o escribiendo su nombre completo;
  - se muestra su nombre y su documento tal como están en su perfil;
  - para un menor: «Firmo como apoderado de <nombre del menor>».
- **Confirmación con código:**
  - un código de 6 dígitos, con las mismas reglas del código del celular (10 minutos, 5 intentos);
  - se envía **por correo** (gratis), o por WhatsApp solo si la cuenta no tiene correo (usa `OneTimeCodeSender` y respeta el tope de B2);
  - los códigos se guardan como hash.

### D3. Sellado y evidencias
- Con `pdf-lib`, Runkay agrega al final del PDF una **«Hoja de firmas»** con:
  - título y versión del documento, evento y organizador;
  - nombre y documento de quien firma (y del menor representado, si aplica);
  - la imagen de la firma;
  - fecha y hora de Lima;
  - IP y dispositivo resumido;
  - canal del código, enmascarado;
  - hash del original;
  - un **código de verificación** y la dirección `/verificar/<código>`.
- Se calcula el hash del PDF final.
- **Registro de evidencias de solo agregar filas** (como `legal_acceptances`): quién, por quién, qué versión, hashes, fecha, IP, dispositivo y canal.
- **Página pública `/verificar/<código>`:** dice si el documento es válido y muestra título, evento, fecha y hash, más las iniciales de quien firmó. Nada más.
- **Acceso** a los PDF firmados: quien firmó, el apoderado, el organizador del evento y el super administrador. Siempre privado, con enlaces de descarga que vencen.
- **Copias:** quien firma recibe su copia por correo, como adjunto o como enlace con vencimiento, y la tiene en «Mis inscripciones».

### D4. Textos legales
- Usa siempre **«firma electrónica»**.
- Agrega a los borradores de `docs/legal/` (y a la versión vigente en la app si corresponde, subiendo `LEGAL_VERSION`) un apartado sobre los documentos firmados:
  - para qué se usan los datos;
  - cuánto tiempo se guardan (propón un plazo y márcalo para el abogado);
  - que la firma es una firma electrónica en el sentido de la Ley 27269 y su reglamento.
- Marca todo con **«Pendiente de revisión legal»**.

### D5. Pruebas
- Unitarias: hoja de firmas, hashes y versiones.
- e2e:
  - un adulto firma;
  - un apoderado firma por un menor;
  - un código equivocado hasta el bloqueo;
  - un documento con firmas no se puede reemplazar sin crear versión;
  - el acceso a los PDF según el rol;
  - `/verificar` válido e inválido.
- Prueba en el navegador a 390 px de todo el paso de firma.

## E. Fotos pagadas con Yape directo al fotógrafo

Hoy el cobro de fotos tiene `PaymentPort` con `none` y `simulated` (`runkay-backend/src/modules/photos/infrastructure/payments.ts`).
- Adaptador **`yape-direct`**, el de producción cuando el fotógrafo tiene Yape en su perfil. Flujo:
  1. el pedido queda pendiente;
  2. el comprador ve el QR y el número del fotógrafo (C1 y C2) y sube su captura;
  3. la lectura automática revisa la captura (C3);
  4. **el fotógrafo confirma o rechaza** en su panel, con la misma vista de revisión (C4);
  5. al confirmar, el pedido queda pagado, se habilita la descarga y se anota en el libro de ganancias con comisión 0.
- Reutiliza los componentes y el lector de C; no los copies.
- Un fotógrafo sin Yape no puede vender: su álbum muestra «Pronto podrás comprar estas fotos».
- El adaptador `simulated` sigue solo fuera de producción.
- Pruebas e2e del flujo completo y del rechazo.

## F. Búsqueda por selfie con tope de gasto

La búsqueda con Rekognition ya existe. Runkay la paga, así que:
- Agrega `RUNKAY_FACE_MONTHLY_IMAGE_LIMIT`, por defecto **5000** imágenes (fotos analizadas más búsquedas) por mes calendario, con su regla y su prueba.
- Al llegar al tope:
  - los álbumes se siguen publicando y la búsqueda por dorsal sigue funcionando;
  - la búsqueda por selfie dice «La búsqueda por selfie no está disponible por ahora; busca por tu número de dorsal»;
  - las fotos nuevas quedan en cola para analizarse el mes siguiente, sin perderse.
- En las métricas del super administrador: imágenes del mes y costo estimado. Usa `RUNKAY_FACE_COST_USD`, por defecto `0.001` por imagen, y di que es una estimación.
- Al acercarse al tope (80 % y 100 %), avisa al super administrador una sola vez por mes.
- En `docs/despliegue.md`, sección **«Amazon Rekognition (pasos del dueño)»**:
  - crear la cuenta de AWS;
  - activar los créditos de la capa gratuita para cuentas nuevas;
  - elegir una región que tenga Rekognition;
  - crear un usuario con permisos mínimos (solo Rekognition y el bucket);
  - configurar una **alerta de presupuesto de AWS**;
  - llenar las variables.
  
  Las variables y el consentimiento ya existen: no los cambies.

## G. Fuera de alcance
- Pasarelas de pago y cobro automático sin confirmación del organizador.
- Contratar o configurar cuentas de Meta, AWS u otros proveedores.
- SMS.
- Firma digital con DNI electrónico o certificados.
- La app móvil: solo asegúrate de que sigue compilando y pasando sus pruebas si cambia un contrato de la API.
- Cambiar el nombre o la marca Runkay.

## H. Pendientes del dueño (para la bitácora final)
- Meta: empresa verificada, número, plantilla aprobada, token y medio de pago.
- AWS: cuenta, créditos, región, alerta de presupuesto.
- Abogado: documentos firmados electrónicamente, plazos de conservación, uso de capturas y la búsqueda por selfie.
- Capturas reales en `pagos-dev/` (solo local) para calibrar la lectura, si hace falta.

## I. Bitácora del agente

Anota al cerrar cada bloque: fecha y hora, qué se integró, PR y merge, verificación, capturas, supuestos y pendientes.

### Bloque A: fotos sin comisión (2026-12-17, 07:40 de Lima)

- **Integrado:** [runkay-backend#19](https://github.com/jdanielarenasv/runkay-backend/pull/19) (merge `1596fb96`), [runkay-web#28](https://github.com/jdanielarenasv/runkay-web/pull/28) (merge `ce78d2b`) y [runkay-platform#33](https://github.com/jdanielarenasv/runkay-platform/pull/33) con `@runkay/rules` y las referencias. Etiqueta `pre-cobros-firmas` en plataforma (`95368eb`), backend (`3e11a8d3`) y web (`1d622e1`).
- **Qué cambió:** `DEFAULT_PHOTO_COMMISSION_PERCENT = 0`; `photoCommissionNotice`; `commissionPercent` (vigente) en el panel del fotógrafo y en su libro de ganancias, que muestran «Runkay no cobra comisión: recibes el 100 % de cada venta.». Los pedidos conservan su porcentaje; `.env.example` y `docs/despliegue.md` dicen 0 %.
- **Textos revisados:** panel del fotógrafo, «Ganancias», pedidos y métricas del super administrador (siguen mostrando la comisión anotada, 0 desde ahora), correos (ninguno la nombra) y `docs/legal/terminos-compra-fotos.md` (no la nombra: sin cambios).
- **Verificación:** `npm run verify` 14/14 (rules 185, backend 368, web 260, mobile 574), historias 855/855, e2e 68/68 en una base desechable, `db:check` sin diferencias, guion de la demo 11/11 tras `npm run demo -- --reset`, `/code-review` sin hallazgos importantes. Capturas `a-panel-fotografo` y `a-ganancias` a 390 y 1440 px en `docs/cobros-firmas/capturas/`.
- **Supuestos:** la web no conoce la variable de la comisión: la API le devuelve la vigente. El libro del super administrador no muestra la frase «recibes el 100 %» (habla al fotógrafo).
- **Visto de paso:** había un `next dev` (puerto 3100) y su API (4100) de una sesión anterior, apuntando a la base de la demo con PostgreSQL apagado; impedían levantar la demo (Next no permite dos servidores de desarrollo en la misma carpeta). Se detuvieron.

### Bloque B: código por WhatsApp con Meta y tope de gasto (2026-12-17, 08:10 de Lima)

- **Integrado:** [runkay-backend#20](https://github.com/jdanielarenasv/runkay-backend/pull/20) (merge `af2a3052`), [runkay-web#29](https://github.com/jdanielarenasv/runkay-web/pull/29) (merge `17f1dc5`) y [runkay-platform#34](https://github.com/jdanielarenasv/runkay-platform/pull/34) con `@runkay/rules` y las referencias.
- **Qué cambió:** adaptador `meta` (WhatsApp Cloud API, Graph `v27.0`, plantilla de autenticación con el código en el cuerpo y en el botón «Copiar código»; formato tomado de la documentación oficial de Meta el 17 de diciembre, con los enlaces en `meta-one-time-code-sender.ts`). Tope `RUNKAY_PHONE_CODE_DAILY_LIMIT` (300) con reserva atómica en `provider_usage` (migración nueva, no destructiva); al llegar, 429 «Por hoy no podemos enviar más códigos; entra con tu correo o con Google» y un aviso por día a cada super administrador (correo y campana). `GET /api/metrics/phone-codes` y el panel «Servicios que paga Runkay» en Inicio del super administrador, con el costo estimado (`RUNKAY_PHONE_CODE_COST_PEN`, 0,10). Reglas nuevas en `@runkay/rules` (`usage-limits.ts`) con sus pruebas. Pasos del dueño en `docs/despliegue.md`, «WhatsApp con Meta (pasos del dueño)».
- **Verificación:** `npm run verify` 14/14 (rules 191, backend 378, web 260, mobile 574), historias 860/860, e2e 69/69 en una base desechable, `db:check` sin diferencias, guion de la demo 11/11 tras `npm run demo -- --reset`. Capturas `b-costos-admin` (y su detalle) y `b-login` a 390 y 1440 px en `docs/cobros-firmas/capturas/`. `/code-review`: un hallazgo del bloque, corregido (el adaptador gratuito `log` contaba para el tope y el costo; ahora no cuenta). Los demás hallazgos eran del lector de capturas del bloque C, todavía sin publicar, y se corrigen en ese bloque.
- **Supuestos:** el tope cuenta todo envío que cuesta (`meta` y `webhook`), no solo WhatsApp; el adaptador `log` no cuenta. El aviso al llegar al tope enlaza a Inicio. El costo es una estimación con la tarifa configurada, no la factura de Meta.
- **Pendiente del dueño:** todo lo de Meta (empresa verificada, número, plantilla aprobada, token, medio de pago y variables). Mientras tanto, producción sigue sin canal de celular («Pronto podrás entrar con tu celular»).

### Bloque C: Yape con QR y lectura de la captura (2026-12-17, 09:20 de Lima)

- **Integrado:** [runkay-backend#21](https://github.com/jdanielarenasv/runkay-backend/pull/21) (merge `2df5fb44`), [runkay-web#30](https://github.com/jdanielarenasv/runkay-web/pull/30) (merge `6a70750`) y [runkay-platform#35](https://github.com/jdanielarenasv/runkay-platform/pull/35) (merge `825fe5a`) con `@runkay/rules`, el lockfile, la documentación y las referencias.
- **Qué cambió:** QR de Yape en el perfil del organizador y del fotógrafo (PNG o JPG de hasta 2 MB, vuelto a codificar con `sharp` sin EXIF, guardado solo si `jsqr` encuentra un QR). Solo lo ve quien tiene un pago pendiente con ese organizador. Paso de pago con el monto exacto, el QR con «Descargar QR», el número con «Copiar», el titular y los tres pasos. Lectura de la captura en segundo plano con tesseract.js (`RUNKAY_PAYMENT_PROOF_READER`, `tesseract` por defecto o `none`), sin proveedores ni descargas. Resultado Coincide, Revisar (con motivos) o No se pudo leer, con reglas en `@runkay/rules`. La revisión del organizador muestra el código de seguridad en grande y pide «Ya lo comprobé en mi Yape» si no coincide. Métricas de capturas. Migración `AddYapePayments1795591000000`, solo agrega. El texto leído no se guarda ni va a los logs.
- **Verificación:** `npm run verify` 14/14 (rules 212, backend 408, web 261, mobile 574), historias 868/868, e2e 72/72 en una base desechable, `db:check` sin diferencias. La imagen Docker del backend se construyó y leyó una captura sintética dentro del contenedor de producción. Guion de la demo 11/11 tras `npm run demo -- --reset`, antes y después de los últimos ajustes. `/code-review`: dos hallazgos, corregidos con su prueba. Una captura que fallaba (por ejemplo, el almacenamiento caído) frenaba la lectura de todas las siguientes. Con `RUNKAY_PAYMENT_PROOF_WORKER_INTERVAL_MS=0`, las capturas quedaban «Leyendo la captura…» para siempre; ahora el intervalo no se apaga fuera de las pruebas y para no leer está `none`. En el navegador apareció un desajuste de hidratación (la hora leída se formateaba con `Intl`, que pone espacios distintos en Node y en Chrome); se corrigió con un formato propio y su prueba.
- **Capturas** (en `docs/cobros-firmas/capturas/`, a 390 y 1440 px, con detalle): `c-pago-yape` (paso de pago con QR), `c-perfil-qr` (QR en el perfil), `c-revision` (lectura «Coincide» con el código de seguridad), `c-revision-ilegible` (no se pudo leer, con «Ya lo comprobé en mi Yape»), `c-metricas` y `c-lucia-enviada`. Todo con un QR y una captura sintéticos.
- **Supuestos:** el QR no se interpreta (Yape lo lee al escanear): basta con que haya un código legible. El destinatario se compara con el titular del perfil, tolerando nombres cortados como «Corre Peru Eve*». Las órdenes rechazadas no se leen hasta que suben otra captura. «Coincide» no confirma nada: el organizador siempre confirma de a una. Mobile no muestra el QR ni la lectura (fuera del alcance), pero acepta los campos nuevos.
- **Visto de paso:** `createdAt` de las entidades es `timestamp without time zone`. Con Node en hora de Lima se lee corrido 5 horas; en producción (UTC) no pasa. La lectura lo evita con `AT TIME ZONE current_setting('TimeZone')`. Queda anotado por si otro cálculo compara esas fechas en local.
- **Pendiente del dueño:** si hace falta calibrar con capturas reales, dejarlas en `pagos-dev/` (solo local, fuera de Git). Revisión del abogado sobre el uso de las capturas.

### Bloque D: firma electrónica de documentos (2026-12-17, 10:25 de Lima)

- **Integrado:** [runkay-backend#22](https://github.com/jdanielarenasv/runkay-backend/pull/22) (merge `3f2cdeb9`), [runkay-web#31](https://github.com/jdanielarenasv/runkay-web/pull/31) (merge `9e1833a`) y [runkay-platform#36](https://github.com/jdanielarenasv/runkay-platform/pull/36) (merge `34dc1ec`) con `@runkay/rules`, el lockfile, la documentación y las referencias.
- **Qué cambió:** el organizador sube documentos para firmar en `/dashboard/eventos/{id}/documentos` (PDF de hasta 10 MB, revisado y con páginas contadas con pdf-lib, huella SHA-256). Elige quién firma: cada adulto, el apoderado de cada menor o ambos. Un documento sin firmas se corrige o se quita; con firmas, solo admite versiones nuevas, que pueden pedir firmar otra vez. Ve el estado de cada inscrito, descarga cada firmado y todos en un ZIP (se arma mientras se envía). El deportista firma en «Firma los documentos» (`/dashboard/inscripciones/firmar`): llega desde el asistente de inscripción, antes de pagar, o desde «Mis inscripciones». Ve el PDF en la página con pdf.js (worker servido por la web), marca «Leí el documento completo» y elige por quién firma («Firmo como apoderado de…»). Firma con el dedo o escribiendo su nombre y confirma con un código de 6 dígitos por correo (WhatsApp solo sin correo, con el tope diario del bloque B). La «Hoja de firmas» lleva la evidencia; la tabla `document_signatures` solo agrega filas. `/verificar/<código>` muestra solo las iniciales. «Falta firmar» aparece en inscritos, «Mis inscripciones» y la entrega de kits (avisa, no bloquea). Migración `CreateEventDocuments1795592000000` (solo crea). Borrador legal en `docs/legal/documentos-firmados.md`, pendiente de revisión.
- **Verificación:** `npm run verify` 14/14 (rules 217, backend 438, web 261, mobile 574), historias 883/883, e2e 74/74 en una base desechable, `db:check` sin diferencias. Prueba en el navegador a 390 px de todo el paso de firma (`runkay-web/tests/firma-documentos.spec.ts`, sobre la demo): el organizador sube un PDF sintético, Lucía lo lee, firma con el dedo y confirma con el código de su correo, y la verificación muestra «L. Q. M.». Después, `npm run demo -- --reset` y guion 11/11. `/code-review`: cinco hallazgos importantes, todos corregidos y con su prueba:
  - Una inscripción cedida mostraba al nuevo participante la firma del anterior.
  - La verificación pública contaba a todos los visitantes como la IP del servidor de la web; ahora la web reenvía la IP de cada uno y, si la API no responde, pide reintentar en un minuto.
  - El ZIP cargaba todos los PDF en memoria; ahora va en flujo, con 422 si pasaría de 4 GB.
  - Firmar gastaba el código antes de revisar el original y podía dejar firmas a medias; ahora el original se revisa primero, todo se sella antes de guardar y las evidencias se guardan juntas solo si la versión no cambió.
  - Firmar solo por una parte cerraba el formulario de las demás personas.

  En la revisión del navegador, el PDF se estiraba al pasar a escritorio; ahora cada página se dibuja con un ancho máximo y no se estira.
- **Capturas** (en `docs/cobros-firmas/capturas/`): a 390 y 1440 px, `d-organizador` (documentos con firmados y pendientes), `d-inscritos` y `d-kits` («Falta firmar»), `d-mis-inscripciones` (documentos firmados), `d-firmar` (el paso de firma) y `d-verificar` (válido) y `d-verificar-invalido`. Solo a 390, del paso completo: `d-organizador-documentos`, `d-firma-documento`, `d-firma-lista` y `d-firmado`. Todo con un PDF sintético.
- **Supuestos:**
  - El paso de firma va después de crear la orden y antes de pagar, pero la API no bloquea el pago: la entrega del kit avisa si falta firmar.
  - La firma se ata a la inscripción y al perfil del participante.
  - Un adulto inscrito por otra persona firma desde su propia cuenta; quien lo inscribió no puede firmar por él.
  - Basta un apoderado activo por menor.
  - `LEGAL_VERSION` no se subió: los textos vigentes no cambiaron, y subirla obligaría a las cuentas de la demo a aceptar otra vez.
  - La firma dibujada se envía en 600 × 200 (hasta 60 KB) por el límite de 100 KB del cuerpo JSON.
  - La copia por correo es un enlace de 7 días, nunca el PDF adjunto.
  - La verificación admite 30 consultas por minuto por IP.
  - El seed de la demo no trae documentos, así el guion no cambia; la prueba de firma agrega uno y después se reinicia la demo.
- **Pendiente del dueño:** que el abogado revise `docs/legal/documentos-firmados.md`: la evidencia frente a la Ley 27269 y el Código Civil, y el plazo de conservación (hoy no se borra nada; propuesta: 2 o 10 años después del evento).

### Bloque E: fotos por Yape directo al fotógrafo (2026-12-17, 11:40 de Lima)

- **Integrado:** [runkay-backend#23](https://github.com/jdanielarenasv/runkay-backend/pull/23) (merge `2678092d`), [runkay-web#32](https://github.com/jdanielarenasv/runkay-web/pull/32) (merge `9a4e9cc`) y [runkay-platform#37](https://github.com/jdanielarenasv/runkay-platform/pull/37) (merge `67b4485`) con `@runkay/rules`, la documentación y las referencias.
- **Qué cambió:** adaptador `yape-direct`, que en producción es el único: un fotógrafo con número o QR de Yape vende sus fotos sin comisión y sin que Runkay toque el dinero. El comprador ve en `/pedidos/{id}` el monto exacto, el QR y el número del fotógrafo, y sube la captura con los mismos componentes de las inscripciones. La API la lee con el mismo lector de C3, movido a `shared/` y ahora con dos colas, inscripciones y fotos. El fotógrafo confirma o rechaza con motivo en «Pedidos» (`/dashboard/pedidos-fotos`), con la misma revisión de C4 (`PaymentProofReview`, extraído de `OrderReviewPanel`). Al confirmar, el pedido queda pagado, se habilitan las descargas y el libro anota la venta con comisión 0. Un fotógrafo sin Yape no vende: su álbum dice «Pronto podrás comprar estas fotos». `simulated` queda solo fuera de producción, para fotógrafos sin Yape, y así la demo sigue igual. Migración `AddPhotoYapePayments1795593000000`, que solo agrega.
- **Verificación:** `npm run verify` 14/14 (rules 220, backend 442, web 261, mobile 574), historias 892/892, e2e 76/76 en una base desechable, `db:check` sin diferencias. Prueba en el navegador de todo el flujo sobre la demo (`runkay-web/tests/fotos-yape.spec.ts`); después, `npm run demo -- --reset` y guion 11/11. `/code-review`: dos hallazgos importantes, corregidos con su prueba:
  - La venta por Yape directo sumaba al saldo por liquidar y se le podía pagar dos veces al fotógrafo. Ahora queda `paidDirect`, que cuenta como venta y no se liquida.
  - Si el fotógrafo quitaba su Yape, el comprador ya no podía subir la captura. Ahora puede subirla igual.

  En la revisión del navegador, el álbum que no se vende todavía mostraba los precios; ya no los muestra. La prueba e2e nueva fallaba con la máquina cargada porque Jest corta a los 5 s; ahora tiene 60 s.
- **Capturas** (en `docs/cobros-firmas/capturas/`, a 390 y 1440 px), del flujo completo sobre la demo:
  - `e-comprador-paga-con-yape`: el monto, el número y la subida;
  - `e-comprador-captura-enviada`;
  - `e-fotografo-pedidos`: la revisión con «Ya lo comprobé en mi Yape»;
  - `e-comprador-fotos-listas`;
  - `e-fotografo-ganancias`: «Cobrado por Yape», con saldo por liquidar en 0;
  - `e-album-sin-yape`: el aviso «Pronto podrás comprar estas fotos», tomado de Storybook porque la demo corre con pagos simulados.
- **Supuestos:**
  - Un fotógrafo «tiene Yape» si registró el número o el QR.
  - La comisión por Yape directo es siempre 0, aunque `RUNKAY_PHOTO_COMMISSION_PERCENT` diga otra cosa: Runkay no cobra lo que no pasa por ella.
  - La venta cuenta en el neto del fotógrafo, pero queda `paidDirect` y no suma al saldo por liquidar.
  - El fotógrafo no recibe correo ni aviso en la campana al llegar una captura: la ve en «Pedidos».
  - El super administrador no puede marcar pagado un pedido por Yape.
  - La operación repetida se busca entre los pedidos del mismo fotógrafo. La misma imagen se busca en inscripciones y en fotos.
  - Si el fotógrafo quita su Yape después del pedido, el comprador igual puede subir la captura de lo que ya pagó.
- **Pendiente del dueño:** nada nuevo. La revisión del abogado sobre el uso de las capturas (bloque C) también cubre las de fotos.

### Bloque F: tope de gasto de la búsqueda por selfie (2026-12-17, 11:54 de Lima)

- **Integrado:** [runkay-backend#24](https://github.com/jdanielarenasv/runkay-backend/pull/24) (merge `a3c822a1`), [runkay-web#33](https://github.com/jdanielarenasv/runkay-web/pull/33) (merge `2cb4f10`) y [runkay-platform#38](https://github.com/jdanielarenasv/runkay-platform/pull/38) con `@runkay/rules`, la documentación, las variables y las referencias.
- **Qué cambió:** `RUNKAY_FACE_MONTHLY_IMAGE_LIMIT` (5000 por mes de Lima) y `RUNKAY_FACE_COST_USD` (US$ 0,001), con su regla y sus pruebas en `usage-limits.ts`. `FaceImageQuota` cuenta cada imagen en `provider_usage` (servicio `face_image`) antes de llamar a Rekognition, con la misma reserva atómica del código por WhatsApp. El análisis de fotos toma solo las que caben y reserva exactamente esas; si la reserva falla, las devuelve a la cola sin gastar intentos. La búsqueda reserva una imagen y la devuelve si no llega al servicio. Al tope:
  - los álbumes se publican igual y la búsqueda por dorsal no cambia;
  - la galería deja de ofrecer la selfie y la API responde «La búsqueda por selfie no está disponible por ahora; busca por tu número de dorsal»;
  - las fotos nuevas quedan en cola y se analizan el mes siguiente;
  - el fotógrafo ve su selfie «En pausa» en el álbum, con el motivo.

  Cada super administrador recibe un correo y un aviso en la campana al 80 % y al 100 %, una vez por mes cada uno. En Inicio ve las imágenes del mes con el tope y el costo estimado, marcado como estimación (`GET /api/metrics/face-images`, `ProviderCostsPanel`). Sin migración: la tabla ya existía. En `docs/despliegue.md`, la sección «Amazon Rekognition (pasos del dueño)» con la cuenta, los créditos, la región, el usuario con permisos mínimos (política IAM incluida), la alerta de presupuesto y las variables. Las variables de Rekognition y el consentimiento no cambiaron.
- **Verificación:** `npm run verify` 14/14 (rules 225, backend 446, web 261, mobile 574), historias 894/894, e2e 77/77 en una base desechable, `db:check` sin diferencias y `docker compose config --quiet`. Después, `npm run demo -- --reset` y guion 11/11. `/code-review` encontró varios hallazgos, todos corregidos y cubiertos por pruebas:
  - La reserva se hacía antes de tomar las fotos y podía disparar avisos de más. Ahora reserva lo que tomó.
  - Dos reservas a la vez podían saltarse un umbral. Ahora la reserva devuelve el total.
  - Una reserva se perdía si algo fallaba después. Ahora se devuelve.
  - El fotógrafo seguía viendo «Activa». Ahora ve «En pausa».
  - La galería consultaba el tope aunque ningún álbum tuviera la selfie. Ahora solo si alguno la tiene encendida.
  - La prueba e2e no se podía repetir. Ahora sí.
  - La tarifa podía salir con exponente. Ahora se escribe con sus decimales.
- **Capturas** (en `docs/cobros-firmas/capturas/`, a 390 y 1440 px):
  - `f-panel-costos` (y su `-detalle`): Inicio del super administrador en la demo, con los códigos, las imágenes de la selfie, el tope y el costo estimado;
  - `f-panel-costos-tope`: la tarjeta al llegar al tope;
  - `f-fotografo-selfie-en-pausa`: el álbum del fotógrafo con la selfie «En pausa» y el motivo;
  - `f-selfie-no-disponible`: lo que ve quien busca al tope.

  Las tres últimas se tomaron de Storybook, porque en la demo el tope no se alcanza.
- **Supuestos:**
  - Las fotos analizadas y las búsquedas comparten un solo contador, como dice el punto F.
  - El mes es el calendario de Lima. El tope es para todo Runkay, no por álbum ni por fotógrafo.
  - En la demo y en desarrollo el adaptador `filename` también cuenta, para que el tope se pueda probar sin AWS.
  - Una foto que el servicio no pudo analizar no cuenta. Una búsqueda que no encuentra a nadie sí cuenta, porque Rekognition la cobra igual.
  - Al tope, el aviso al buscar es el mismo que cuando la selfie no está configurada.
- **Pendiente del dueño:** la cuenta de AWS, los créditos, la región y la alerta de presupuesto, siguiendo [la sección nueva de despliegue](../despliegue.md#amazon-rekognition-pasos-del-dueño). La revisión del abogado de la búsqueda por selfie (datos biométricos y transferencia internacional) sigue pendiente desde antes.
