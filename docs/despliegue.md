# Despliegue de Runkay

Runkay is the product name (formerly Minka). Since the internal rename (December 20, 2026) variables are `RUNKAY_*`, services, containers and the network `runkay-*`, local databases `runkay*`, cookies `runkay_*` and headers `x-runkay-*`; for one release the old names still work: [Renamed variables, cookies and headers](#renamed-variables-cookies-and-headers-minka--runkay). Domains: [Runkay domains](#runkay-domains).

Estado al 2026-12-06 (Bloque D2). El proyecto está listo para desplegarse en cualquier servicio que ejecute contenedores Docker y ofrezca PostgreSQL 16. Todavía no hay hosting, dominio ni proveedor de correo elegidos: ver [Pendientes que dependen del dueño](#pendientes-que-dependen-del-dueño).

## Resumen

| Pieza | Imagen o servicio | Puerto | Salud |
| --- | --- | --- | --- |
| API (NestJS) | `runkay-backend/Dockerfile` | 4000 | `GET /api/health` (base de datos y almacenamiento) |
| Web (Next.js) | `runkay-web/Dockerfile` | 3000 | `GET /health` (solo el servidor de la web) |
| Base de datos | PostgreSQL 16 (administrada o el servicio `postgres` del compose) | 5432 | — |
| Archivos subidos (logos) | Disco del backend en `RUNKAY_STORAGE_DIR` (volumen `backend_storage`) | — | Incluido en `/api/health` |

Las dos imágenes se construyen desde la raíz de la plataforma (`docker compose build`, o `docker build -f runkay-backend/Dockerfile .`). Corren con un usuario sin privilegios, con el código en solo lectura, sin devDependencies y con `HEALTHCHECK`.

**La web se construye para cada entorno:** Next fija `NEXT_PUBLIC_API_URL` al compilar. Es la dirección de la API que usa el navegador, por ejemplo para los logos. Pásala al construir (`NEXT_PUBLIC_API_URL=https://api.runkay.pe docker compose build runkay-web`) y reconstruye la imagen si cambia. Si la imagen se construyó con localhost, la web no arranca en producción.

## Pasos de un despliegue

1. Define las variables de la [tabla](#variables-de-entorno) en el gestor de secretos del hosting, no en archivos del repositorio.
2. Respalda la base si ya tiene datos (`scripts/backup.sh`, ver [Respaldos](#respaldos-y-recuperación)).
3. Construye las imágenes, la web con `NEXT_PUBLIC_API_URL` del entorno.
4. Arranca la API. Al arrancar:
   - revisa las variables obligatorias y, si falta alguna, se detiene con la lista de lo que falta, sin mostrar valores;
   - corre las migraciones pendientes en una sola transacción, con un candado de PostgreSQL (`pg_advisory_lock`): si arrancan varias instancias, una migra y las demás esperan.
5. Arranca la web. También se detiene si le falta una variable obligatoria.
6. Comprueba `GET https://api.runkay.pe/api/health` y `GET https://runkay.pe/health`.

### Migraciones

- `DB_SYNC` es `false` por defecto: el esquema sale solo de las migraciones versionadas (`runkay-backend/src/shared/infrastructure/migrations.ts`). `DB_SYNC=true` existe únicamente para desarrollo local; nunca lo uses en producción.
- Para correr las migraciones como paso aparte del despliegue: `DB_MIGRATIONS_RUN=false` en la API y, antes de arrancarla, `node dist/scripts/migrate.js` dentro de la imagen del backend.
- `node dist/scripts/migrate.js --check` (o `npm run db:check` en `runkay-backend`) no cambia nada. Falla si hay migraciones pendientes o si el esquema no coincide con las entidades. Sirve para revisar una base antes o después de desplegar.
- Probado en tres casos: una base vacía, una copia de la base local (con migraciones a medias) y una base creada antes solo por la sincronización. En los tres el esquema queda igual a las entidades y no se pierde ningún dato. La prueba `test/migrations.e2e-spec.ts` repite los casos de la base vacía y de la base sincronizada en cada corrida del CI.

## Variables de entorno

Los ejemplos son de forma, no valores reales. «Obligatoria» significa que la API o la web no arrancan en producción (`NODE_ENV=production`) sin ella.

### Renamed variables, cookies and headers (minka → runkay)

On 2026-12-20 every `MINKA_*` variable became `RUNKAY_*` with the same meaning and value (`NEXT_PUBLIC_*` did not change). For **one release** the old names still work so a server whose dashboard was not updated keeps running:
- **Variables:** the API, its scripts (seeders, importers, migrations), the web server (pages, route handlers, `proxy.ts`), `next.config.ts` and the tests read every `RUNKAY_X` through `readEnv` (`@runkay/rules`, `packages/rules/src/env.ts`). When `RUNKAY_X` is missing or blank it uses `MINKA_X` and logs once per process «MINKA_X is deprecated: rename it to RUNKAY_X» (names only, never the value). `scripts/beta/load-env.sh`, `scripts/beta/api-env.py` and `scripts/demo.mjs` accept an old `.env.beta`, `.env.minka-demo` and `.demo/secrets.json` the same way.
- **Headers between the web and the API:** the API reads `x-runkay-proxy-key`, `x-runkay-client-ip` and `x-runkay-client-agent`, or the `x-minka-*` ones when those are missing. The web sends both names, because the beta API may still run the previous version.
- **Cookies:** the web writes only `runkay_session`, `runkay_beta`, `runkay_signup`, `runkay_oauth_<provider>` and `runkay_pedido_<id>`, and reads the `minka_*` ones when the new one is missing. The beta gate also accepts a cookie signed with the old `minka-beta:` salt and replaces it with `runkay_beta` (same expiry), so nobody types the code again.
- **Mobile:** the session moves from the keychain service `pe.minka.mobile.session` to `pe.runkay.mobile.session` the first time it is read (the app's bundle ID changed too, so testers reinstall anyway).
- **Removal:** one release after the owner renamed the variables in Vercel and on the Vultr server, delete these fallbacks (`readEnv`'s legacy branch, the `LEGACY_*` header and cookie names, the old salt, the keychain move); see docs/HANDOFF.md, «Old-name fallbacks».

### API (backend)

| Variable | Para qué sirve | Obligatoria | Ejemplo |
| --- | --- | --- | --- |
| `NODE_ENV` | `production` en todo despliegue. Con otro valor, Swagger y CORS quedan abiertos, los correos (con sus enlaces) se escriben en el log y las consultas SQL también | Sí (`production`) | `production` |
| `PORT` | Puerto HTTP de la API | No (4000) | `4000` |
| `DATABASE_URL` | Conexión a PostgreSQL. No puede usar la contraseña de ejemplo `runkay_secret` (ni la anterior, `minka_secret`) | Sí | `postgresql://runkay:<contraseña>@db.interna:5432/runkay` |
| `DB_SYNC` | Sincronizar el esquema desde las entidades. Solo desarrollo | No (`false`) | `false` |
| `DB_MIGRATIONS_RUN` | Correr las migraciones pendientes al arrancar. `false` las deja para `migrate.js` | No (`true`) | `true` |
| `RUNKAY_SITE_URL` | Dirección pública de la web: enlaces de los correos, retorno de las redes sociales y origen permitido por CORS. Debe ser https | Sí | `https://runkay.pe` |
| `RUNKAY_ALLOWED_ORIGINS` | Orígenes del navegador que pueden llamar a la API, separados por comas. Vacía: solo el de `RUNKAY_SITE_URL` | No | `https://runkay.pe,https://www.runkay.pe` |
| `RUNKAY_ENABLE_DOCS` | `true` publica Swagger (`/api/docs`) en producción. Apagado por defecto | No | `true` |
| `RUNKAY_PROXY_KEY` | Clave compartida con la web, de al menos 32 caracteres. La web firma con ella la IP de cada persona; sin ella, todos comparten la IP del servidor de la web y el límite de intentos sería uno solo para todos. Genera una con `openssl rand -hex 32` | Sí | `<64 caracteres hex>` |
| `RUNKAY_STORAGE_PROVIDER` | Dónde se guardan los archivos subidos (logos y fotos): `disk` (la carpeta de `RUNKAY_STORAGE_DIR`) o `s3` (un bucket compatible con S3, con las variables `S3_*`). Ver [Almacenamiento de fotos](#almacenamiento-de-fotos) | No (`disk`) | `s3` |
| `RUNKAY_STORAGE_DIR` | Carpeta de los archivos subidos con `disk`. Debe sobrevivir a los redespliegues (volumen) | No (`./storage`; en la imagen, `/app/storage`) | `/app/storage` |
| `S3_BUCKET`, `S3_REGION` | Bucket y región. Con `RUNKAY_STORAGE_PROVIDER=s3` son obligatorias: sin ellas la API no arranca en producción | Con `s3` | `runkay-fotos`, `sa-east-1` |
| `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY` | Credenciales de un usuario que solo puede leer, escribir y borrar en ese bucket | Con `s3` | `<id>`, `<secreto>` |
| `S3_ENDPOINT`, `S3_FORCE_PATH_STYLE` | Solo para un servicio compatible que no es AWS (Cloudflare R2, MinIO…): su dirección y `true` si pide rutas en lugar de subdominios | No | `https://<cuenta>.r2.cloudflarestorage.com` |
| `RUNKAY_PHOTO_WORKER_INTERVAL_MS` | Cada cuánto busca la API fotos por procesar (marca de agua, miniatura). `0` lo apaga (las pruebas lo apagan solas) | No (3000) | `3000` |
| `RUNKAY_REMINDER_WORKER_INTERVAL_MS` | Cada cuánto busca la API recordatorios de evento por enviar (correo y campana, 7 días y 1 día antes, a quien pagó). `0` lo apaga (las pruebas lo apagan solas). Con varias instancias no se duplican | No (600000) | `600000` |
| `RUNKAY_DOWNLOAD_SECRET` | Firma los enlaces de descarga de las fotos compradas (vencen a los 7 días) y de los documentos firmados (15 minutos desde la web; 7 días en el correo con la copia). Al menos 32 caracteres: `openssl rand -hex 32`. Cambiarla anula los enlaces ya enviados | Sí | `<64 caracteres hex>` |
| `RUNKAY_PHOTO_COMMISSION_PERCENT` | Comisión de Runkay por pedido de fotos, de 0 a 100; se descuenta de la parte del fotógrafo. El dueño decidió **0 %** el 2026-12-17: dejarla vacía. Cada pedido guarda la suya | No (0) | `0` |
| `RUNKAY_BIB_READER` | Lectura automática de dorsales: `none` o `rekognition`. `filename` es un lector falso de desarrollo y la API no arranca con él en producción. Lo leído queda «sugerido» hasta que el fotógrafo lo confirma | No (`none`) | `rekognition` |
| `REKOGNITION_REGION`, `REKOGNITION_ACCESS_KEY_ID`, `REKOGNITION_SECRET_ACCESS_KEY` | Región y credenciales de Amazon Rekognition, compartidas por la lectura de dorsales y la búsqueda por selfie. El usuario solo debe poder llamar lo que se use: `rekognition:DetectText` (dorsales) y `CreateCollection`, `IndexFaces`, `SearchFacesByImage`, `DeleteFaces` y `DeleteCollection` sobre colecciones `minka-album-*` (selfie). La región decide dónde viven los datos faciales ([Búsqueda por selfie](#búsqueda-por-selfie-y-datos-faciales)) | Con `rekognition` | `us-east-1`, `<id>`, `<secreto>` |
| `RUNKAY_FACE_SEARCH` | Búsqueda de fotos por selfie: `none` o `rekognition`. `filename` es un falso de desarrollo (lee «rostro-ana» del nombre del archivo) y la API no arranca con él en producción. Sin servicio, ningún álbum ofrece la selfie | No (`none`) | `rekognition` |
| `RUNKAY_FACE_COLLECTION_PREFIX` | Prefijo de las colecciones de rostros (una por álbum: `<prefijo>-album-<id>`). Distinto por ambiente si comparten cuenta. El valor por defecto sigue siendo `minka` y la beta usa `minka-beta`: nombran colecciones que ya existen en AWS | No (`minka`) | `runkay-prod` |
| `RUNKAY_FACE_RETENTION_DAYS` | Días después del evento en que se borran los datos faciales de cada álbum. **Decisión pendiente del dueño** | No (90) | `90` |
| `RUNKAY_FACE_SEARCH_HOURLY_LIMIT` | Búsquedas por selfie por hora desde una misma IP en un mismo álbum | No (5) | `5` |
| `RUNKAY_FACE_MATCH_THRESHOLD` | Similitud mínima (80 a 100 %) para que una foto cuente como de la persona | No (90) | `90` |
| `RUNKAY_FACE_SEARCH_MAX_RESULTS` | Fotos que devuelve, como máximo, una búsqueda | No (50) | `50` |
| `RUNKAY_ADULT_SELFIE_MIN_AGE` | Adult-only selfie search (albums of events with minors, «Búsqueda por selfie solo para adultos»): only faces whose estimated age range starts at this age or more are indexed, and a selfie must look that age. Whole number from 18 to 99; an invalid value stops the API in production | No (21) | `21` |
| `RUNKAY_FACE_MONTHLY_IMAGE_LIMIT` | Tope de imágenes por mes de Lima para todo Runkay: fotos analizadas más búsquedas por selfie (cada una la paga Runkay). Al llegar, la selfie dice «La búsqueda por selfie no está disponible por ahora; busca por tu número de dorsal», las fotos nuevas esperan al mes siguiente y el super administrador recibe un aviso ([Amazon Rekognition](#amazon-rekognition-pasos-del-dueño)) | No (5000) | `5000` |
| `RUNKAY_FACE_COST_USD` | Costo estimado por imagen, en dólares, para las métricas del super administrador. Es una estimación, no la factura de AWS | No (0.001) | `0.001` |
| `RUNKAY_FACE_WORKER_INTERVAL_MS` | Cada cuánto se indexan rostros de fotos nuevas y se borran los datos vencidos; `0` lo apaga (no se borra nada) | No (60000) | `60000` |
| `RUNKAY_PAYMENT_PROVIDER` | Cobro de los pedidos de fotos. Siempre se paga por Yape directo al fotógrafo (`yape-direct`): sin valor o con `yape-direct`, un fotógrafo sin Yape no vende. `simulated` (solo desarrollo) además vende los álbumes de fotógrafos sin Yape con pago simulado, que el super administrador marca desde «Pedidos de fotos». En producción la API no arranca con `simulated` ni con otro valor | No | — |
| `RUNKAY_MAIL_PROVIDER` | `smtp` en producción. `log` solo sirve para desarrollo | Sí (`smtp`) | `smtp` |
| `RUNKAY_MAIL_FROM` | Remitente, de un dominio verificado en el proveedor | Sí | `Runkay <no-responder@runkay.pe>` |
| `SMTP_HOST` | Servidor SMTP del proveedor ([Correo](#correo-smtp)) | Sí | `smtp.proveedor.example` |
| `SMTP_PORT` | 587 (STARTTLS) o 465 (TLS directo) | Sí | `587` |
| `SMTP_SECURE` | `true` para 465. Vacía: se deduce del puerto | No | `` |
| `SMTP_USER` | Usuario SMTP del proveedor | Sí | `<usuario>` |
| `SMTP_PASSWORD` | Contraseña o clave SMTP del proveedor | Sí | `<secreto>` |
| `RUNKAY_ADMIN_EMAIL` | Correo del super administrador. Vacío: `admin@runkay.test`. En la beta, el `BETA_ADMIN_EMAIL` del dueño. Ese correo queda reservado: nadie puede registrarse con él. Al arrancar, una cuenta antigua `admin@minka.pe` pasa a este correo (o, si ya existe, a `retired-admin-<id>@runkay.invalid`). |
| `RUNKAY_ADMIN_PASSWORD` | Crea `RUNKAY_ADMIN_EMAIL` (por defecto `admin@runkay.test`) como super administrador si no existe, o reemplaza su contraseña antigua por defecto. De 12 caracteres a 72 bytes. Conviene quitarla después del primer arranque | No | `<contraseña larga>` |
| `RUNKAY_COMPANY_LEGAL_NAME`, `RUNKAY_COMPANY_RUC`, `RUNKAY_COMPANY_ADDRESS`, `RUNKAY_PRIVACY_EMAIL` | Datos de la empresa en la constancia del Libro de Reclamaciones. Sin ellos, dice «POR COMPLETAR» y el arranque avisa | No (avisa) | `<razón social>` |
| `RUNKAY_OAUTH_REDIRECT_ORIGINS` | Orígenes extra permitidos como retorno de las redes sociales | No | `https://staging.runkay.pe` |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Acceso con Google. Sin las dos, el botón no aparece | No | `<id>` |
| `FACEBOOK_APP_ID`, `FACEBOOK_APP_SECRET` | Acceso con Facebook | No | `<id>` |
| `APPLE_CLIENT_ID`, `APPLE_TEAM_ID`, `APPLE_KEY_ID`, `APPLE_PRIVATE_KEY` | Acceso con Apple. La llave `.p8` va en una línea con `\n` | No | `<id>` |
| `STRAVA_CLIENT_ID`, `STRAVA_CLIENT_SECRET` | Acceso con Strava | No | `<id>` |
| `GARMIN_CLIENT_ID`, `GARMIN_CLIENT_SECRET` | Acceso con Garmin (requiere aprobación de Garmin) | No | `<id>` |
| `RUNKAY_PHONE_CODE_SENDER` | Entrar con celular: `log`, `meta` (WhatsApp Cloud API) o `webhook` ([Entrar con celular](#entrar-con-celular-sms-y-whatsapp)). Con `log` en producción no hay canales y el botón «Celular» dice «Pronto podrás entrar con tu celular» | No (`log`) | `webhook` |
| `RUNKAY_PHONE_CODE_WEBHOOK_URL` | Dirección HTTPS que recibe cada código para enviarlo por SMS o WhatsApp | Con `webhook` | `https://mensajes.runkay.pe/otp` |
| `RUNKAY_PHONE_CODE_WEBHOOK_TOKEN` | Secreto que la API manda como `Authorization: Bearer` | Con `webhook` | `<secreto>` |
| `RUNKAY_PHONE_CODE_CHANNELS` | Canales que ofrece el proveedor, separados por comas: `whatsapp`, `sms` | No (los dos) | `whatsapp,sms` |
| `RUNKAY_META_WA_TOKEN` | Token del usuario del sistema de Meta con el permiso `whatsapp_business_messaging` ([WhatsApp con Meta](#whatsapp-con-meta-pasos-del-dueño)) | Con `meta` | `<secreto>` |
| `RUNKAY_META_WA_PHONE_NUMBER_ID` | Identificador del número de WhatsApp de Runkay en Meta (no es el número) | Con `meta` | `123456789012345` |
| `RUNKAY_META_WA_TEMPLATE` | Nombre de la plantilla de autenticación aprobada | Con `meta` | `minka_codigo` |
| `RUNKAY_META_WA_TEMPLATE_LANG` | Idioma de la plantilla | No (`es`) | `es` |
| `RUNKAY_META_GRAPH_VERSION` | Versión de la Graph API de Meta | No (`v27.0`) | `v27.0` |
| `RUNKAY_PHONE_CODE_DAILY_LIMIT` | Códigos por día para todo Runkay (cada uno lo paga Runkay). Al llegar, «Por hoy no podemos enviar más códigos…» y un aviso al super administrador | No (300) | `300` |
| `RUNKAY_PHONE_CODE_COST_PEN` | Tarifa estimada por código en soles, para las métricas del super administrador | No (0.10) | `0.10` |
| `RUNKAY_WHATSAPP_NOTICE_SENDER` | Avisos por WhatsApp (inscripción, pago, documentos, recordatorio, fotos): `log` o `meta`, con el mismo token y número de `RUNKAY_META_WA_*` y las seis plantillas de [whatsapp-templates.md](beta-launch/whatsapp-templates.md). Con `log` en producción los avisos quedan como omitidos | No (`log`) | `meta` |
| `RUNKAY_WHATSAPP_NOTICE_DAILY_LIMIT` | Avisos por día para todo Runkay, aparte del tope de códigos. Al llegar, los que faltan pasan al día siguiente y el super administrador recibe un aviso una vez por día | No (200) | `200` |
| `RUNKAY_WHATSAPP_NOTICE_COST_PEN` | Tarifa estimada por aviso (plantilla de utilidad) en soles, para las métricas del super administrador | No (0.10) | `0.10` |
| `RUNKAY_WHATSAPP_NOTICE_TEMPLATE_PREFIX` | Prefijo de los nombres de las seis plantillas (`<prefijo>_<tipo>`). `minka` mientras Meta no apruebe las copias `runkay_*`; luego `runkay`. Solo minúsculas, números y `_` sueltos | No (`minka`) | `runkay` |
| `RUNKAY_WHATSAPP_NOTICE_WORKER_INTERVAL_MS` | Cada cuánto envía la API los avisos pendientes. `0` lo apaga | No (60000) | `60000` |
| `RUNKAY_PAYMENT_PROOF_READER` | Lector de las capturas de Yape ([Capturas de Yape](#capturas-de-yape-y-qr)): `tesseract` (lee dentro de la API, sin servicios externos) o `none` (todas quedan «Revisar a mano»). Con otro valor la API usa `none` y avisa al arrancar; en producción no arranca | No (`tesseract`) | `tesseract` |
| `RUNKAY_PAYMENT_PROOF_WORKER_INTERVAL_MS` | Cada cuántos milisegundos busca capturas sin leer (desde 1000; otro valor usa 5000). No apaga la lectura: para eso está `RUNKAY_PAYMENT_PROOF_READER=none` | No (5000) | `5000` |
| `RUNKAY_SEED_PASSWORD` | Solo para `npm run seed:demo`, que no corre en producción | No | — |

### Web

| Variable | Para qué sirve | Obligatoria | Ejemplo |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_API_URL` | Dirección pública de la API, **fijada al construir la imagen** (argumento de build). No puede ser localhost en producción | Sí (al construir) | `https://api.runkay.pe` |
| `API_URL` | Dirección interna de la API para el servidor de la web (red privada). Vacía: usa la pública | No | `http://runkay-backend:4000` |
| `RUNKAY_SITE_URL` | Dirección pública de la web, con https | Sí | `https://runkay.pe` |
| `RUNKAY_PROXY_KEY` | La misma clave de la API | Sí | `<la misma de la API>` |
| `RUNKAY_CONTACT_EMAIL` | Correo para que los organizadores pidan su cuenta. Sin él, la portada no muestra el botón | No | `organizadores@runkay.pe` |
| `RUNKAY_COMPANY_*`, `RUNKAY_PRIVACY_EMAIL` | Las mismas cuatro de la API, para `/terminos`, `/privacidad` y `/libro-de-reclamaciones`. Se leen en cada pedido | No (avisa) | — |
| `RUNKAY_FACE_RETENTION_DAYS`, `RUNKAY_FACE_SEARCH_HOURLY_LIMIT`, `RUNKAY_ADULT_SELFIE_MIN_AGE` | Los mismos valores de la API, para que el aviso `/busqueda-por-selfie` diga los plazos vigentes (and the adult-only age) | No (90, 5 and 21) | `90` |
| `RUNKAY_BRAND_ROOT_DOMAIN` | Brand subdomains (events-brands block G): the bare domain of the web, so each brand answers at `{slug}.<domain>`. Unset by default and in the beta: brands live at `/marcas/{slug}` only. Server only (no public twin: the browser does not need it). Must be the domain of `RUNKAY_SITE_URL`. See [Brand subdomains](#brand-subdomains-events-brands-block-g) | No | `runkay.pe` |
| `PORT` | Puerto del servidor de la web | No (3000) | `3000` |

### Solo para `docker-compose.yml`

| Variable | Para qué sirve | Ejemplo |
| --- | --- | --- |
| `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB`, `POSTGRES_PORT` | El PostgreSQL del compose. En producción, una contraseña propia | `runkay` |
| `BACKEND_PORT`, `WEB_PORT`, `METRO_PORT` | Puertos publicados en la máquina | `4000` |

**Renamed services (December 2026):** the compose services and containers are now `runkay-backend`, `runkay-web` and `runkay-mobile-metro`. Containers made before the rename (`minka-backend`, `minka-web`, `minka-mobile-metro`) are orphans that may still hold ports 4000, 3000 and 8081: `make up` and `make down` pass `--remove-orphans`, or run `docker compose down --remove-orphans` once. That removes only the old containers, never the volumes, so the data stays.

**Renamed database container and network (internal rename, block C):** PostgreSQL runs in `runkay-postgres` on the network `runkay-network`. The two volumes keep their names on purpose, `minka-platform_postgres_data` and `minka-platform_backend_storage` (`name:` in `docker-compose.yml`): they hold the data, and the compose project name changes when the folder is renamed. The prefix is `RUNKAY_VOLUME_PREFIX` (default `minka-platform`). Before this change a checkout's volumes were named after its folder, so a clone in another folder (for example `runkay-platform`) must set `RUNKAY_VOLUME_PREFIX` to that folder's name in `.env`, or Docker creates a new, empty volume. A checkout in `minka-platform` needs nothing; when block E renames the folder, the pinned default keeps its volumes. New setups default to user `runkay`, database `runkay_db` and password `runkay_secret`. To move an existing machine:
1. `docker stop minka-postgres && docker rm minka-postgres` (never `-v`: the volume stays), then `docker compose up -d postgres`.
2. `scripts/rename-local-db.sh` (try `--dry-run` first): backs up each `minka*` database with `scripts/backup.sh --db-only`, renames it to `runkay*` and renames the role `minka` to `runkay` (a SCRAM password is kept; an MD5 one needs `RUNKAY_DB_PASSWORD`).
3. In `.env`, set `POSTGRES_USER=runkay`, `POSTGRES_DB=runkay_db` and the same user and database in `DATABASE_URL` (the password does not change: if `.env` has no `POSTGRES_PASSWORD`, add `POSTGRES_PASSWORD=minka_secret`, the old default, because the new default `runkay_secret` would not match), then `docker compose up -d postgres` again. `npm run demo` reads `POSTGRES_*` from the root `.env` like Docker Compose.

La app móvil no usa variables de entorno: su API y su sitio van en `runkay-mobile/app.json` (`apiUrl`, `siteUrl`) y deben ser https fuera de desarrollo.

### Ensayo local de las imágenes

`make up` levanta las imágenes de producción con `RUNKAY_SITE_URL=http://localhost:3000`. En ese caso (la web en localhost), la API y la web no se detienen por lo que les falte: lo muestran como aviso, con el título «Ensayo local», para que se pueda probar el stack completo sin un proveedor de correo. En esa configuración los correos no se envían. En cualquier otra dirección, la falta de una variable obligatoria impide arrancar.

## Almacenamiento de fotos

Los fotógrafos suben sus fotos a un álbum (Bloque E1). Cada foto queda en cuatro rutas del almacenamiento:

| Ruta | Qué es | Quién la ve | Peso típico |
| --- | --- | --- | --- |
| `albums/{albumId}/incoming/{photoId}` | Lo que subió el fotógrafo, tal cual. Se borra al terminar de procesarla | Nadie | El de la cámara (hasta 25 MB) |
| `albums/{albumId}/original/{photoId}.jpg` | La original, girada según su EXIF, sin ubicación GPS y con la hora de captura. Es la que se entregará al comprador (Bloque E2) | Nadie por ahora: es privada | 5 a 10 MB (24 MP) |
| `albums/{albumId}/preview/{photoId}.jpg` | Vista previa de 1280 px, calidad 70, con marca de agua «{organizador} · Foto: {fotógrafo}» o el texto propio del álbum; si el texto cambia, la cola la rehace desde la original | Público, si el álbum está publicado | 150 a 250 KB |
| `albums/{albumId}/thumb/{photoId}.jpg` | Miniatura de 400 px con la misma marca de agua | Público si está publicado; en borrador, solo el panel | 25 a 40 KB |

El procesamiento corre dentro de la API, con una cola en PostgreSQL (`FOR UPDATE SKIP LOCKED`, sin Redis): varias instancias pueden trabajar a la vez sin tomar la misma foto. Usa `sharp`, y la marca de agua necesita una fuente instalada: la imagen de la API instala `fontconfig` y `font-dejavu`. Si se despliega sin Docker, instala una fuente DejaVu o la marca de agua sale sin texto.

**Con `disk`** (el valor por defecto) todo va a `RUNKAY_STORAGE_DIR`: sirve con una sola instancia y un volumen persistente que entre en el respaldo. **Con varias instancias, o un hosting sin disco persistente, usa `s3`.** No hace falta migrar nada para empezar con `s3`, pero las fotos que ya estaban en disco no se copian solas.

**La web reenvía las fotos.** El navegador sube cada foto a la web (`/dashboard/fotos/{id}/subir`), que la pasa en flujo a la API con el token de la sesión. Si hay un proxy delante (nginx, el balanceador del hosting), debe aceptar cuerpos de al menos 26 MB en la web y en la API (en nginx, `client_max_body_size 30m;`).

### Volumen y costo estimado

Estimación para planificar, no una cotización: los precios son los de lista de Amazon S3 Standard a diciembre de 2026 y cambian por región y en el tiempo. Revísalos en la calculadora del proveedor antes de decidir.

| Supuesto | Valor |
| --- | --- |
| Fotos por evento grande | 2000 |
| Original guardada | 7 MB |
| Vista previa y miniatura | 0,25 MB |
| Total por evento | unos 14,5 GB |

| Región | Guardar 1 evento al mes | Guardar 50 eventos (725 GB) al mes | Transferencia a internet por GB |
| --- | --- | --- | --- |
| `us-east-1` (Virginia) | unos US$ 0,33 | unos US$ 17 | unos US$ 0,09 |
| `sa-east-1` (São Paulo) | unos US$ 0,59 | unos US$ 29 | unos US$ 0,15 |

La transferencia depende de las visitas: 10 000 vistas previas son unos 2,5 GB. Lo que más pesa son las originales, así que el costo lo decide **cuánto tiempo se guardan**, que todavía no está decidido (ver [Pendientes](#pendientes-que-dependen-del-dueño)). Un servicio compatible sin costo de salida, como Cloudflare R2, cambia sobre todo el costo de transferencia; se usa con `S3_ENDPOINT`.

## Capturas de Yape y QR

El pago de una inscripción va directo al Yape del organizador, y el de un pedido de fotos, al del fotógrafo: Runkay no cobra ni retiene dinero. La API guarda dos tipos de imagen privada en el mismo almacenamiento que las fotos:

| Ruta | Qué es | Quién la ve |
| --- | --- | --- |
| `yape-qr/organizers/{userId}/{hash}.png`, `yape-qr/photographers/{userId}/{hash}.png` | El QR de Yape del perfil, vuelto a codificar sin EXIF (se guarda solo si tiene un código QR legible; el anterior se borra) | Su dueño y quien tiene un pago pendiente con él |
| La captura del pago de cada orden (`payment-proofs/…`) y de cada pedido de fotos (`payment-proofs/photo-orders/{id}/…`) | La imagen tal cual la subió quien pagó | Quien pagó, el organizador del evento (o el fotógrafo del pedido) y el super administrador |

**Lectura de la captura.** Con `RUNKAY_PAYMENT_PROOF_READER=tesseract` (por defecto) la API lee cada captura en segundo plano con tesseract.js y el idioma español que trae el paquete npm `@tesseract.js-data/spa`: no descarga nada al arrancar ni manda la imagen fuera. Lee de a una (≈ 1 s por captura, hasta 60 s antes de rendirse; una captura que falla queda para revisar a mano sin frenar a las demás) y guarda solo el monto, la fecha y hora, el destinatario, el código de seguridad, el número de operación, el hash SHA-256 de la imagen, el resultado y sus motivos; **el texto completo no se guarda ni va a los logs**. Si falla, la orden queda para revisar a mano y el log solo dice el número de la orden y el error. Con varias instancias, dos pueden leer la misma captura a la vez: se guarda la primera lectura y solo si la captura no cambió mientras tanto.

No hay costo por captura ni proveedor que contratar. Si la lectura consume demasiada memoria en un servidor chico, `RUNKAY_PAYMENT_PROOF_READER=none` la apaga sin perder nada: el organizador revisa a mano como antes.

## Documentos para firmar

Los PDF que sube el organizador y los firmados se guardan en el mismo almacenamiento privado que las fotos. No hay variables nuevas ni proveedor que contratar: el código que confirma la firma va por el correo (SMTP) o, si la cuenta no tiene correo, por WhatsApp con el mismo envío y el mismo tope diario que la entrada con celular.

| Ruta | Qué es | Quién la ve |
| --- | --- | --- |
| `documents/{eventId}/originals/…` | Cada versión del PDF tal como la subió el organizador (hasta 10 MB, con su huella SHA-256) | Quien debe firmarla, el organizador del evento y el super administrador |
| `documents/{eventId}/signed/{uuid}.pdf` | El PDF con la «Hoja de firmas» agregada | Quien firmó, el apoderado del menor, el organizador del evento y el super administrador, siempre con enlaces que vencen (`RUNKAY_DOWNLOAD_SECRET`) |

La evidencia de cada firma (tabla `document_signatures`) no se edita ni se borra desde la plataforma, y hoy no hay borrado automático: el plazo de conservación es una decisión pendiente (ver [legal/documentos-firmados.md](legal/documentos-firmados.md)). Los PDF, la imagen de la firma, la IP y el texto de los códigos nunca van a los logs. Un respaldo de la base sin el almacenamiento deja la evidencia sin sus PDF: respáldalos juntos.

## Búsqueda por selfie y datos faciales

Un deportista puede encontrar sus fotos en **un** álbum con una selfie (Bloque E3), si el fotógrafo la encendió y el evento no tiene categorías de menores. Los datos faciales son datos sensibles: esto es lo que hace hoy el código.

| Dato | Dónde vive | Cuánto tiempo |
| --- | --- | --- |
| La selfie | En ningún lado. La web la pasa en flujo a la API, que la procesa en memoria (reducida a 1600 px) y la envía a Rekognition `SearchFacesByImage`, que no la guarda. No se escribe en disco, en el almacenamiento ni en los registros | Lo que dura la búsqueda |
| Vectores de los rostros de las fotos | En la **colección de Rekognition del álbum** (`<prefijo>-album-<id>`), en la región de `REKOGNITION_REGION`. Son vectores, no imágenes | Hasta el borrado: `RUNKAY_FACE_RETENTION_DAYS` días después del fin del evento, al apagar la selfie, si el evento pasa a tener menores o si se borra el álbum |
| Qué rostro está en qué foto | Tabla `photo_faces` (id de la foto, id del rostro de Rekognition, álbum). Ningún vector en nuestra base | Igual que la colección |
| Cada búsqueda | Tabla `face_searches`: álbum, versión del aviso aceptada, resultado, cuántas fotos encontró y una **huella HMAC de la IP** (no la IP), para el límite por hora | Sin borrado automático (decisión pendiente) |
| Cada borrado | Tabla `face_data_deletions` (motivo, fotos y rostros) y una línea en el registro de la API (`Rostros`) | Sin borrado automático |

**Los datos salen del país.** Rekognition no tiene región en el Perú. La más cercana es São Paulo (`sa-east-1`), pero no está confirmado que tenga las operaciones de colecciones de rostros: hay que verificarlo en la lista de regiones de Amazon antes de elegir; si no, `us-east-1`. En cualquier caso es una **transferencia internacional de datos biométricos y debe revisarla un abogado** antes de encender la selfie en producción (también el aviso `docs/legal/busqueda-por-selfie.md` y la política de privacidad, que hoy dice que no se usa reconocimiento facial).

El trabajo programado (`RUNKAY_FACE_WORKER_INTERVAL_MS`) corre dentro de la API: indexa las fotos nuevas de los álbumes con la selfie activa (`IndexFaces`, hasta tres intentos por foto) y borra las colecciones vencidas, apagadas o de eventos con menores. Si no hay servicio configurado, no borra nada y espera a que vuelva. Una foto retirada por un pedido de retiro deja de salir en las búsquedas en el momento, pero su vector sigue en la colección hasta que esta se borre.

**Adult-only albums** («Búsqueda por selfie solo para adultos», for events with minors): for each photo the worker first checks its confirmed bibs (a bib of a registration in a modality with minors: the photo is not analysed), then calls `DetectFaces` with `AGE_RANGE`, paints solid rectangles over the faces whose estimated range starts below `RUNKAY_ADULT_SELFIE_MIN_AGE` (in memory, with `sharp`), and indexes the masked image with `IndexFaces` asking for `AGE_RANGE` too. A face the indexer still estimates below the minimum age is deleted at once (`DeleteFaces`) and logged as a warning. Detection results are never stored. A search first calls `DetectFaces` on the selfie: if its largest face is not estimated at the minimum age, the search is refused. Confirming a kids-race bib later on an indexed photo deletes its faces. Turning the option on deletes the face data indexed so far (reason `adults_only`) and indexes again; turning it off on an event with minors deletes it (reason `minors`).

**Tope de gasto.** Cada foto analizada (`IndexFaces`) y cada búsqueda (`SearchFacesByImage`) es una imagen que paga Runkay. In adult-only albums each photo and each search costs two (`DetectFaces` first), and both are reserved before calling the service; what does not reach it goes back. Se cuentan por mes de Lima en la tabla `provider_usage` (servicio `face_image`), reservando antes de llamar al servicio, y no se pasa de `RUNKAY_FACE_MONTHLY_IMAGE_LIMIT` (5000 por defecto, en total para todo Runkay). Al llegar al tope:

- los álbumes se siguen publicando y la búsqueda por dorsal sigue igual;
- la selfie deja de ofrecerse en la galería y la API responde 409 con «La búsqueda por selfie no está disponible por ahora; busca por tu número de dorsal»;
- las fotos nuevas quedan en cola, sin gastar intentos, y se analizan el mes siguiente.

Al cruzar el 80 % y al llegar al tope, cada super administrador recibe un correo y un aviso en la campana, una vez por mes cada uno. En Inicio ve las imágenes del mes y su costo estimado (`GET /api/metrics/face-images`, con `RUNKAY_FACE_COST_USD`): es una estimación, no la factura de AWS. Una llamada que falla antes de llegar al servicio no cuenta. El adaptador `filename` de desarrollo también cuenta, para poder probar el tope.

### Costo estimado de la selfie

Cálculo propio para planificar, no una cotización: precios de lista de Rekognition del primer tramo en `us-east-1` según fuentes de terceros de 2025 (US$ 0,001 por imagen en `IndexFaces` y en `SearchFacesByImage`; US$ 0,00001 por rostro guardado al mes). La página oficial de precios no se pudo consultar: confírmalos en la calculadora de Amazon y en la región que se elija.

| Álbum de 5000 fotos con 3000 búsquedas | Costo |
| --- | --- |
| Indexar 5000 fotos | unos US$ 5,00 |
| 3000 búsquedas | unos US$ 3,00 |
| Guardar unos 15 000 rostros (3 por foto) | unos US$ 0,15 al mes; US$ 0,45 en 90 días |
| **Total** | **unos US$ 8,45 por álbum** |

Con el tope por defecto (5000 imágenes al mes), el gasto de la selfie no pasa de unos US$ 5 al mes más el guardado de los rostros.

### Amazon Rekognition (pasos del dueño)

La API ya trae el adaptador (`RUNKAY_FACE_SEARCH=rekognition`); falta la cuenta. Antes de encender la selfie en producción, el abogado debe revisar el aviso, la transferencia internacional y la política de privacidad (ver arriba).

1. **Crear la cuenta de AWS** en aws.amazon.com con un correo de Runkay, no uno personal. Activa la verificación en dos pasos (MFA) del usuario raíz y no lo uses para nada más.
2. **Activar los créditos de la capa gratuita para cuentas nuevas.** Al crear la cuenta, AWS ofrece créditos de bienvenida y más créditos por completar actividades de inicio. Revisa en la página de la capa gratuita (Free Tier) cuánto dan hoy, hasta cuándo valen y si cubren Rekognition, y anótalo.
3. **Elegir una región que tenga Rekognition con colecciones de rostros.** Revisa en la lista de regiones de Rekognition si São Paulo (`sa-east-1`, la más cercana) tiene `IndexFaces` y `SearchFacesByImage`; si no, usa `us-east-1`. La región decide dónde viven los datos faciales, así que va en la revisión del abogado.
4. **Crear un usuario con permisos mínimos** en IAM (no el usuario raíz), con una clave de acceso y solo esta política (cambia `<región>`, `<cuenta>` y el prefijo si usas otro `RUNKAY_FACE_COLLECTION_PREFIX`):

   ```json
   {
     "Version": "2012-10-17",
     "Statement": [
       {
         "Effect": "Allow",
         "Action": [
           "rekognition:CreateCollection",
           "rekognition:IndexFaces",
           "rekognition:SearchFacesByImage",
           "rekognition:DeleteFaces",
           "rekognition:DeleteCollection"
         ],
         "Resource": "arn:aws:rekognition:<región>:<cuenta>:collection/minka-album-*"
       },
       { "Effect": "Allow", "Action": "rekognition:DetectText", "Resource": "*" }
     ]
   }
   ```

   `DetectText` solo hace falta si se leen dorsales con Rekognition (`RUNKAY_BIB_READER=rekognition`). La API manda las imágenes a Rekognition en la petición: Rekognition no lee el bucket. Si las fotos también se guardan en S3 con este usuario, agrega `s3:GetObject`, `s3:PutObject`, `s3:DeleteObject` y `s3:ListBucket` solo sobre ese bucket ([Almacenamiento de fotos](#almacenamiento-de-fotos)).
5. **Configurar una alerta de presupuesto de AWS** (Billing → Budgets): un presupuesto de costo mensual, por ejemplo US$ 10, con avisos por correo al 80 % y al 100 %. Es la red de seguridad por si algo se escapa del tope de Runkay.
6. **Llenar las variables:** `RUNKAY_FACE_SEARCH=rekognition`, `REKOGNITION_REGION`, `REKOGNITION_ACCESS_KEY_ID` y `REKOGNITION_SECRET_ACCESS_KEY`. Opcionales: `RUNKAY_FACE_MONTHLY_IMAGE_LIMIT` (5000) y `RUNKAY_FACE_COST_USD` (0.001, la tarifa de la región elegida). Al arrancar, la API avisa en el log si falta alguna, sin mostrar valores. Después, prueba con un álbum de fotos propias: Inicio debe mostrar las imágenes del mes.

## Seguridad de la API

- **CORS:** en producción solo los orígenes de `RUNKAY_ALLOWED_ORIGINS` (o el de `RUNKAY_SITE_URL`). En desarrollo, abierto.
- **Cabeceras (helmet):** la API no sirve páginas, así que su política de contenido es `default-src 'none'; frame-ancestors 'none'`. También manda `nosniff`, `Referrer-Policy: no-referrer`, HSTS y no manda `X-Powered-By`. `Cross-Origin-Resource-Policy: cross-origin` deja que la web muestre los logos. Swagger UI, cuando está activo, tiene su propia política.
- **Swagger:** apagado en producción salvo `RUNKAY_ENABLE_DOCS=true`.
- **Límite de intentos (`@nestjs/throttler`), por IP de la persona:**

  | Endpoint | Límite |
  | --- | --- |
  | Login, registro, acceso y registro con una red social, cambio y recuperación de contraseña, invitaciones | 10 por minuto |
  | Libro de Reclamaciones | 10 por hora |

  La recuperación de contraseña tiene además un límite de 3 correos por hora a una misma dirección. La IP sale de la cabecera que firma la web con `RUNKAY_PROXY_KEY`. Sin la clave o con una firma inválida, se usa la IP de la conexión. Lo prueba `test/security.e2e-spec.ts`.
- **Web:** `nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, HSTS y sin `X-Powered-By`. La política de contenido (CSP) de la web queda pendiente: necesita nonces en los scripts de Next.
- **HTTPS:** lo termina el hosting o un proxy delante de los contenedores. La API y la web no manejan certificados.

## Salud y registros

- `GET /api/health` responde 200 si PostgreSQL contesta (en menos de 3 segundos) y si el almacenamiento acepta escrituras: guarda y borra un archivo de prueba. Si no, responde 503 con el componente caído. Es público y no trae datos personales.
- `GET /health` (web) responde 200 sin consultar la API.
- Los registros no imprimen contraseñas, tokens ni enlaces:
  - en producción el correo es siempre SMTP, y el adaptador SMTP no escribe nada en el log;
  - el adaptador de log, si alguna vez corriera con `NODE_ENV=production`, no escribe el cuerpo (lo vigila una prueba);
  - los fallos de envío registran solo el id de la cuenta o el código del reclamo;
  - el arranque y `migrate.js` muestran solo el mensaje del error, nunca la URL de la base;
  - la verificación de variables nombra la variable que falla, nunca su valor.
- `NODE_ENV=development` activa el log de consultas SQL, con sus parámetros. Nunca lo uses en producción.

## Respaldos y recuperación

Scripts en `scripts/`, probados el 2026-12-06 con la base local: 31 cuentas, 122 eventos y 19 archivos. Tras restaurar en una base desechable coincidieron las filas de cada tabla y los archivos, y la imagen nueva de la API arrancó sobre lo restaurado y lo migró sin perder datos.

### Respaldar

```sh
scripts/backup.sh               # escribe en ./backups (ignorada por Git)
scripts/backup.sh /ruta/segura  # otra carpeta
```

- Escribe `runkay-db-<fecha>.dump` (pg_dump en formato custom), `runkay-storage-<fecha>.tar.gz` (los logos y las fotos) y un `.sha256` con sus sumas. Los archivos solo los puede leer el usuario que los creó. Avisa si el `.tar.gz` sale sin ningún archivo.
- **Con `RUNKAY_STORAGE_PROVIDER=s3` los archivos no entran en este respaldo:** el script respalda solo la base y lo avisa. El bucket se protege aparte, con versionado de objetos (para recuperar lo borrado) o réplica a otra cuenta o región. Sin eso, una base restaurada tiene álbumes y pedidos pagados cuyas fotos ya no existen.
- Por defecto lee del compose (servicios `postgres` y `runkay-backend`). Para una base administrada: `RUNKAY_BACKUP_DATABASE_URL=<url> scripts/backup.sh` (usa el `pg_dump` de la imagen `postgres:16-alpine`). Para una carpeta de archivos en el disco: `RUNKAY_BACKUP_STORAGE_DIR=<carpeta>`.
- No borra respaldos anteriores: la rotación es una decisión del dueño (ver abajo).

### Restaurar

```sh
scripts/restore.sh backups/runkay-db-<fecha>.dump runkay_restaurada \
                   backups/runkay-storage-<fecha>.tar.gz /ruta/archivos-restaurados
```

- Restaura siempre en una base **nueva**: falla si ya existe y nunca toca la que está en uso. Los archivos se extraen en una carpeta vacía.
- Antes de crear la base revisa la carpeta de archivos (que sea una carpeta vacía en la que se pueda escribir), que el `.tar.gz` se pueda leer, las sumas, la URL y que el `.dump` se pueda leer (`pg_restore --list`). Si algo de eso falla, no crea nada. Un `.dump` que pasa la revisión y falla a mitad de la carga (por ejemplo, sin espacio en disco) deja la base nueva a medias: bórrala antes de reintentar.
- Verifica las sumas SHA-256 de los archivos que se le pasan si encuentra el `.sha256` junto al `.dump`, y falla si un archivo no tiene su suma ahí (es de otro respaldo). Para restaurar solo la base basta copiar el `.dump` y el `.sha256`; el `.tar.gz` puede estar en otra carpeta.
- Las rutas relativas se toman desde la carpeta donde se llama al script.
- Para pasar a usar lo restaurado: detén la API, apunta `DATABASE_URL` a la base nueva y `RUNKAY_STORAGE_DIR` (o el volumen) a la carpeta nueva, y arranca. Las migraciones dejan el esquema al día. La base anterior queda intacta hasta que el dueño decida qué hacer con ella.
- Con una base administrada: `RUNKAY_RESTORE_DATABASE_URL=<url de una base que permita CREATE DATABASE>`. La URL puede traer o no el nombre de la base y opciones como `?sslmode=require`: la restauración usa la misma URL con el nombre de la base nueva. No se acepta `dbname=` en las opciones, porque mandaría sobre el nombre de la base.

### Frecuencia recomendada

| Qué | Cuándo | Cuántos guardar |
| --- | --- | --- |
| Base y archivos | Todos los días, en la madrugada (hora del Perú) | 7 diarios, 4 semanales y 3 mensuales |
| Base y archivos | Antes de cada despliegue que trae migraciones | El último, hasta el siguiente despliegue |
| Prueba de restauración | Una vez al mes, sobre una base desechable | — |

Los respaldos deben salir del servidor donde corre Runkay: otro proveedor o un bucket con acceso restringido. Contienen datos personales (documentos, celulares, fechas de nacimiento), así que van cifrados en reposo y con acceso solo para quien los necesita. Si la base es administrada y tiene respaldos automáticos con recuperación a un punto en el tiempo, úsalos además de este respaldo lógico, no en su lugar: el `.dump` permite restaurar en cualquier otro PostgreSQL.

## Correo (SMTP)

El adaptador SMTP sirve con cualquier proveedor: cambiar de proveedor es cambiar las variables `SMTP_*` y `RUNKAY_MAIL_FROM`. Cualquiera de los tres pide verificar el dominio del remitente con registros DNS: SPF, DKIM y, recomendado, DMARC. Por eso depende de tener el dominio. Los planes y precios cambian: revísalos en la página de cada proveedor antes de decidir.

| | Amazon SES | Resend | Brevo |
| --- | --- | --- | --- |
| `SMTP_HOST` | `email-smtp.<región>.amazonaws.com` | `smtp.resend.com` | `smtp-relay.brevo.com` |
| `SMTP_PORT` | `587` (o `465` con `SMTP_SECURE=true`) | `587` (o `465`) | `587` |
| `SMTP_USER` | Usuario SMTP que genera la consola de SES (no es la llave de IAM) | `resend` | El login SMTP de la cuenta |
| `SMTP_PASSWORD` | Contraseña SMTP de SES | Una API key de Resend | Una clave SMTP de Brevo |
| A favor | Cobro por uso muy bajo a gran volumen; buena entregabilidad; conviene si el hosting termina en AWS | La configuración más simple; panel claro con el estado de cada envío; plan gratuito para empezar | Plan gratuito con límite diario; panel en español; también ofrece campañas si algún día se aprueban |
| En contra | La cuenta empieza en *sandbox* (solo envía a direcciones verificadas) y hay que pedir salir; requiere una cuenta de AWS | Proveedor más nuevo; a volumen alto cuesta más que SES | El plan gratuito agrega su marca y tiene límite diario; su foco es el marketing |

**Recomendación para la beta: Resend.** El volumen de la beta es bajo (invitaciones, cambios de contraseña y constancias de reclamos) y Resend es el que menos pasos pide para que los correos lleguen. Además, su panel deja ver si un correo se entregó, lo que ayuda a soporte. Si después el volumen crece o el hosting queda en AWS, pasar a Amazon SES es cambiar cinco variables.

## Entrar con celular (SMS y WhatsApp)

La API envía los códigos de un solo uso (6 dígitos, 10 minutos, 5 intentos) por el puerto `OneTimeCodeSender`, con tres adaptadores según `RUNKAY_PHONE_CODE_SENDER`:

| Valor | Uso |
| --- | --- |
| `log` (por defecto) | Fuera de producción escribe el código en el log, con el número enmascarado (`+51 9•• ••• 123`), para probar sin proveedor. En producción no escribe ni envía nada: `GET /api/auth/phone` responde `available: false` y la web muestra «Pronto podrás entrar con tu celular». |
| `meta` | **El elegido por el dueño (2026-12-17).** Envía por la WhatsApp Cloud API de Meta (`POST https://graph.facebook.com/<versión>/<RUNKAY_META_WA_PHONE_NUMBER_ID>/messages` con `Authorization: Bearer <RUNKAY_META_WA_TOKEN>`) un mensaje `template` con la plantilla de autenticación `RUNKAY_META_WA_TEMPLATE`; el código va en el cuerpo y en el botón «Copiar código». El único canal es WhatsApp (la web no ofrece SMS). Si Meta responde un error, la persona ve «No pudimos enviar el código…» y el log lleva solo el código de error de Meta. Si falta una variable, avisa en el log sin mostrar valores y queda en `log`. Pasos para el dueño en [WhatsApp con Meta](#whatsapp-con-meta-pasos-del-dueño). |
| `webhook` | Por cada código hace `POST` a `RUNKAY_PHONE_CODE_WEBHOOK_URL` con `Authorization: Bearer <RUNKAY_PHONE_CODE_WEBHOOK_TOKEN>` y el cuerpo JSON `{ "to": "+51987654321", "channel": "whatsapp" \| "sms", "message": "Tu código de Runkay es 123456. Vence en 10 minutos. No lo compartas con nadie." }`. Cualquier respuesta 2xx es un envío correcto; otra, o 10 s sin respuesta, es una falla (la persona ve «No pudimos enviar el código…» y el código queda anulado). En producción la dirección debe ser `https://`. Si falta una variable, la API avisa en el log y queda en `log`. |

El dueño eligió **Meta (WhatsApp Cloud API)** el 2026-12-17; no hay SMS. La cuenta de Meta **todavía no está creada**: hasta que el dueño siga los pasos de abajo, producción no ofrece el celular. El adaptador `webhook` queda para un proveedor intermedio si algún día hace falta.

**Tope de gasto.** Cada código lo paga Runkay (≈ S/ 0,10 en el Perú, tarifa de Meta para mensajes de autenticación desde el 1 de octubre de 2026). Se cuentan los códigos que salen cada día de Lima en la tabla `provider_usage`, y al llegar a `RUNKAY_PHONE_CODE_DAILY_LIMIT` (300 por defecto, en total para todo Runkay) la API responde 429 con «Por hoy no podemos enviar más códigos; entra con tu correo o con Google» y no envía nada. La primera vez del día avisa a cada super administrador con un correo y un aviso en la campana. Un envío que falla no cuenta, y con el adaptador `log` (desarrollo) no se cuenta nada: no envía ni cuesta. En Inicio, el super administrador ve los códigos del mes y su costo estimado (`GET /api/metrics/phone-codes`, con `RUNKAY_PHONE_CODE_COST_PEN`): es una estimación, no la factura de Meta.

Nunca van al log un código (salvo con `log` fuera de producción), su hash ni un número completo. Los códigos se guardan con bcrypt en `phone_sign_in_challenges`; los límites (5 códigos por número cada hora, uno cada 30 segundos y 10 pedidos por minuto por IP del cliente) se cuentan en la base, así que valen con varias instancias de la API, salvo el de IP.

### WhatsApp con Meta (pasos del dueño)

Nada de esto lo hace el agente: son cuentas y pagos de Runkay.

1. **Empresa en Meta Business.** Crear (o usar) la cuenta comercial de Runkay en https://business.facebook.com y completar la verificación de la empresa (Configuración del negocio → Centro de seguridad → Verificación). Sin verificar, Meta limita cuántos mensajes se pueden enviar.
2. **Número de Runkay.** En WhatsApp Manager, agregar un número de celular que no esté usando la app de WhatsApp (o darlo de baja ahí primero), verificarlo con un código y anotar su **Phone number ID** (no es el número): va en `RUNKAY_META_WA_PHONE_NUMBER_ID`.
3. **Plantilla de autenticación.** WhatsApp Manager → Plantillas → Crear → categoría **Autenticación**, idioma **Español**, entrega «Copiar código». El cuerpo lo fija Meta; en español queda así: «Tu código de verificación es *{{1}}*. Por tu seguridad, no lo compartas.», con el pie «Este código caduca en 10 minutos.» (activar el aviso de seguridad y el vencimiento de 10 minutos, el mismo de Runkay) y el botón «Copiar código». Nombre sugerido: `runkay_codigo` (la beta usa `minka_codigo`, aprobada antes del cambio de nombre interno, hasta que Meta apruebe la copia). Esperar a que quede **Aprobada**; su nombre va en `RUNKAY_META_WA_TEMPLATE` y su idioma (`es`) en `RUNKAY_META_WA_TEMPLATE_LANG`.
4. **Token.** Configuración del negocio → Usuarios del sistema → crear uno (rol Administrador), asignarle la app y la cuenta de WhatsApp con control total, y generar un token **sin vencimiento** con los permisos `whatsapp_business_messaging` y `whatsapp_business_management`. Va en `RUNKAY_META_WA_TOKEN`; guárdalo solo en las variables del hosting.
5. **Medio de pago.** En WhatsApp Manager → Configuración de pagos, agregar una tarjeta: Meta cobra cada mensaje de autenticación (≈ S/ 0,10 en el Perú). Sin medio de pago, Meta rechaza los envíos después de los gratuitos.
6. **Variables.** `RUNKAY_PHONE_CODE_SENDER=meta` y las de arriba. Opcionales: `RUNKAY_PHONE_CODE_DAILY_LIMIT` (300), `RUNKAY_PHONE_CODE_COST_PEN` (0.10) y `RUNKAY_META_GRAPH_VERSION`. Al arrancar, la API avisa en el log si falta alguna (sin mostrar valores) y, mientras falte, el botón «Celular» dice «Pronto podrás entrar con tu celular». Probar entrando con un celular propio.

**Subir la versión de la Graph API.** El código usa `v27.0` (la vigente el 2026-12-17; Meta mantiene cada versión unos dos años, ver https://developers.facebook.com/docs/graph-api/changelog). Para cambiarla basta `RUNKAY_META_GRAPH_VERSION=v28.0` y reiniciar la API; si Meta cambia el formato del mensaje, se ajusta `runkay-backend/src/modules/auth/infrastructure/meta-one-time-code-sender.ts` (el enlace a la documentación está en ese archivo) y se cambia `DEFAULT_META_GRAPH_VERSION`.

### WhatsApp notices (beta-launch block G)

Besides the sign-in code, the API sends six **utility** notices by WhatsApp with the same Meta token and number:
- registration received, with how to pay (only when the organizer has a Yape);
- payment confirmed;
- payment rejected, with the reason;
- documents pending, 3 days before the event;
- the reminder the day before, with kit pickup;
- photos ready.

**Who receives them.** Only accounts that turned on «Recibir avisos por WhatsApp» in their profile, which is off by default and needs a phone. The consent is stored with its version and date. Minors never receive anything. Email and the bell work without it.

**Cost.** Runkay pays each notice. `RUNKAY_WHATSAPP_NOTICE_DAILY_LIMIT` caps them per day, separately from the code cap. The super admin sees today's usage and the estimated cost (`RUNKAY_WHATSAPP_NOTICE_COST_PEN`) in «Servicios que paga Runkay».

**Delivery.**
- Each notice is sent once per account and occasion.
- A failure is retried twice (after 5 and 30 minutes) and never blocks the action that caused it.
- Only Meta's error code is stored. Logs show the masked phone, never the token or the number.

**Template names.** The API sends `<prefix>_<kind>`, with the prefix from `RUNKAY_WHATSAPP_NOTICE_TEMPLATE_PREFIX` (default `minka`, the names Meta approved before the internal rename). Once Meta approves the `runkay_*` copies, set it to `runkay` (and `RUNKAY_META_WA_TEMPLATE=runkay_codigo` for the sign-in code); nothing else changes. Only lower-case letters, digits and single underscores: anything else stops the API in production.

**Owner's steps.**
1. Submit the six templates in [whatsapp-templates.md](beta-launch/whatsapp-templates.md) in WhatsApp Manager (category Utility, Spanish) and wait for approval.
2. Set `RUNKAY_WHATSAPP_NOTICE_SENDER=meta`.

With the Meta test number, notices reach only the recipients verified in the Meta app.

## CI

**Paused since 2026-12-20 (owner's decision, to save GitHub Actions minutes):** `.github/workflows/ci.yml` no longer runs on pull requests or pushes, only by hand (Actions tab > CI > Run workflow). Every pull request is validated locally with `npm run verify` and the checks in CONTRIBUTING.md. When it runs, it does:

- **verify:** instala con `npm ci`, revisa el compose y corre `turbo run lint typecheck test build` para backend, web y mobile (sin emulador), con caché de npm y de Turborepo.
- **backend-e2e:** levanta un PostgreSQL 16 propio, corre las migraciones sobre la base vacía con `migrate.js` (que falla si el esquema no queda igual a las entidades) y después todos los e2e.

No despliega ni publica imágenes. Los submódulos son privados, así que el checkout necesita el secreto `RUNKAY_SUBMODULES_TOKEN` en el repositorio `runkay-platform` (mientras no exista, el CI usa el anterior `MINKA_SUBMODULES_TOKEN`; renombrar los repositorios no invalida el token). Es un token de GitHub de solo lectura (contenido) sobre `runkay-backend`, `runkay-web` y `runkay-mobile`. Sin él, el CI falla al descargar los submódulos.

Las historias de Storybook (`npm run test:stories` en la web) no están en el CI: necesitan Playwright con navegador y se siguen corriendo localmente.

## Private beta (beta-launch, December 2026)

Written in English (owner's language rule of December 17). The private beta runs on **Vercel** (web) and **Render** (API, Docker), with **Neon** (PostgreSQL 16) and **Cloudflare R2** (files). The owner's checklist and the values to hand over are in [beta-launch/OWNER_SETUP.md](beta-launch/OWNER_SETUP.md).

### Beta gate

| Variable | Where | What it does |
| --- | --- | --- |
| `RUNKAY_BETA_MODE` | API and web | `true` turns the private beta on: the gate, the banner «Versión beta de demostración. Los datos pueden cambiar.», `noindex` everywhere and `robots.txt` with `Disallow: /`. Off by default |
| `RUNKAY_BETA_ACCESS_CODE` | API and web | The code guests type once per browser (8 to 64 characters, case sensitive). Required with `RUNKAY_BETA_MODE=true`: neither the API nor the web starts in production without it. Changing it signs every browser out |

- **Web:** `runkay-web/proxy.ts` sends every page, public ones included (`/verificar`, photos, events), to `/beta?volver=<path>` until the browser has the `runkay_beta` cookie: httpOnly, `SameSite=Lax`, `Secure` in production, signed with HMAC-SHA256 under a key derived from `RUNKAY_PROXY_KEY` and the code, valid for 30 days. Requests that are not pages (server actions, uploads, `/media/...`) get 401. Open without the code: `/beta`, `/health`, `/robots.txt` and the static files. Every response carries `X-Robots-Tag: noindex, nofollow`.
- **Code check:** the web calls `POST /api/beta-access`, which compares the code in constant time and allows 10 tries per client IP every 10 minutes (the IP the web signs with `RUNKAY_PROXY_KEY`). The code never goes to a log.
- **API:** with the beta on, every call without the web's `X-Runkay-Proxy-Key` gets 403 «Esta beta es privada: entra desde la web con el código de acceso.», public endpoints included. Only `GET /api/health` stays open for Render's health check. The mobile app cannot use the beta API (out of scope).
- **Build time too:** pages Next prerenders as static content keep the environment of the build, so `RUNKAY_BETA_MODE` and `RUNKAY_BETA_ACCESS_CODE` must also be set when building (Vercel does it: `vercel pull` brings the Production variables to `vercel build`). The gate itself runs on every request in `proxy.ts`.
- **Images:** the browser never calls the API. Public logos and watermarked photos go through the web at `/media/...` (`app/media/[...path]/route.ts`), which only serves `organizers|photographers/<id>/logo` and `photos/<id>/thumb|preview`; in the beta they are `Cache-Control: private` so Vercel's CDN keeps nothing.

### Hosts and promotion

- **API on Render:** blueprint [`render.yaml`](../render.yaml): Docker from `runkay-backend/Dockerfile`, health check `/api/health`, **auto deploy off**, plan Standard while photos are imported (Starter afterwards). Migrations run on start as always. Secrets are typed in Render's dashboard (`sync: false`), never in the blueprint.
- **Web on Vercel:** deployed from this computer with the CLI, because the submodules are private and so that nothing deploys on its own (`runkay-web/vercel.json` turns Git deploys off). Project Root Directory `runkay-web`, Node 22. Variables in Vercel (Production): `NEXT_PUBLIC_API_URL` (Render URL), `RUNKAY_SITE_URL` (the `*.vercel.app` URL), `RUNKAY_PROXY_KEY` (same as the API), `RUNKAY_BETA_MODE=true`, `RUNKAY_BETA_ACCESS_CODE` and `RUNKAY_CONTACT_EMAIL` (optional).
- **Manual promotion:** `scripts/beta/deploy-web.sh` builds and uploads a production deployment without the beta domain and prints its URL; `node scripts/beta/smoke.mjs <that url> <api url>` runs the automatic checks; `scripts/beta/promote.sh` backs up the database, calls Render's deploy hook, waits for `/api/health` and runs `vercel promote`. `scripts/beta/promotion-window.mjs` refuses from Friday, December 18 at 18:00 to Sunday the 20th (Lima) unless `RUNKAY_PROMOTE_OWNER_OK=1`, which only the owner's request in chat justifies.
- **Production safety:** `NODE_ENV=production`, SMTP, Meta and R2 as in the blueprint, no `simulated` payments (the API refuses to start with it). `seed:demo` refuses to run with `RUNKAY_BETA_MODE=true`; the beta has its own idempotent seed (`seed:beta`, block F).

### Loading Perú Trail Series

After the first API deploy has run the migrations, from the owner's computer: `scripts/beta/import-peru-trail-series.sh` (dry run) and then `--apply`. It uses `BETA_DATABASE_URL`, `BETA_PTS_ORGANIZER_EMAIL`, `BETA_DEMO_PASSWORD` and the `S3_*` values from `.env.beta` (`RUNKAY_STORAGE_PROVIDER=s3` so a logo lands in R2), never starts the API's workers and can be run again. Details in [`imports/peru-trail-series/README.md`](../imports/peru-trail-series/README.md).

### Demo accounts

`scripts/beta/seed-beta-demo.sh` (dry run), then `--apply`. It needs the `BETA_ADMIN_EMAIL`, `BETA_*_EMAIL`, `BETA_DEMO_*_PHONE`, `BETA_DEMO_PASSWORD` and `BETA_DEMO_YAPE_*` values in `.env.beta`. The `S3_*` values are needed too, because the waiver PDF goes to the bucket. It is idempotent and never runs `seed:demo`. The walkthrough is in [beta-launch/DEMO_SCRIPT.md](beta-launch/DEMO_SCRIPT.md).

### Importing photos

`scripts/beta/import-album-photos.sh <event-slug>` (dry run) and then `--apply` (add `--confirm-high-confidence` to confirm bibs read at 0.95 or more). It needs `BETA_PTS_PHOTOGRAPHER_EMAIL`, the `S3_*` and `REKOGNITION_*` values in `.env.beta`. It runs on the owner's computer: batches of 20 originals (`--batch`, at most about 0.5 GB in memory), processed one at a time, so the API instance's memory is not involved. Each photo uses one Rekognition image of the monthly cap (`RUNKAY_FACE_MONTHLY_IMAGE_LIMIT`, 5000, shared with selfie search); four events of about 2000 photos need two months, or a higher cap approved by the owner. Re-running is safe.

## Brand subdomains (events-brands block G)

Written in English (owner's language rule of December 17). Built and tested, **off** until `runkay.pe` is bought and its DNS is set ([Runkay domains](#runkay-domains)). Keep it off in the private beta: `*.vercel.app` does not allow wildcard subdomains.

- **On:** `RUNKAY_BRAND_ROOT_DOMAIN=<domain>` on the web. `https://timon.<domain>/` shows the brand page of `timon`; its events, results and podiums stay on the subdomain; sign in, the panel, registration, photos, passports, circuits, the catalog and legal pages go to `https://<domain>` (307), where the session cookie lives, so nothing about sessions or OAuth changes. `www.<domain>` goes to `<domain>` (308). Reserved subdomains (`api`, `admin`, `beta`… from `@runkay/rules` `RESERVED_BRAND_SLUGS`), malformed and deeper ones answer 404, and so does an unknown brand. Any other host (the `*.vercel.app` URL, an IP) behaves as if the variable were unset. The brand page's canonical and share address become `https://{slug}.<domain>/`.
- **Off (default):** nothing changes, paths only (`/marcas/{slug}`).
- **API:** nothing to configure. The browser never calls the API (images go through the web's `/media`), so CORS (`RUNKAY_ALLOWED_ORIGINS`) needs no subdomains; e-mails and OAuth keep using `RUNKAY_SITE_URL`.
- **Beta gate:** if the beta and the subdomains are ever on together, each subdomain asks for the code once (its own `runkay_beta` cookie), because the gate page `/beta` is served on the subdomain.
- **Startup check:** in production the web does not start if the variable is not a bare domain (no `https://`, port, path or `*.`) or is not the host of `RUNKAY_SITE_URL`.
- **Try it locally:** `RUNKAY_BRAND_ROOT_DOMAIN=runkay.localhost RUNKAY_SITE_URL=http://runkay.localhost:3200 npx next dev -H localhost -p 3200` and open `http://timon.runkay.localhost:3200/` (Chrome resolves `*.localhost` to this computer). With `RUNKAY_BRAND_ROOT_DOMAIN=localhost` the brand pages work at `http://timon.localhost:3200/` too, but Next sees every local request as `localhost`, so global paths are then served on the subdomain instead of redirected. Bind with `-H localhost`, not `-H 127.0.0.1`: with `127.0.0.1` Next fetches the brand home's internal rewrite as an external page and the brand is lost.

### Owner's steps to turn it on

1. **Buy the domain:** `runkay.pe` (the product is Runkay since 2026-12-20).
2. **DNS:** the apex `<domain>` and a wildcard `*.<domain>` for the web. Vercel issues wildcard certificates only when the domain uses Vercel's nameservers, so the simplest path is to point the domain's nameservers to Vercel and keep any other record (for example `api.<domain>` for the API, which an explicit record keeps out of the wildcard) in Vercel's DNS.
3. **Vercel:** add `<domain>` and `*.<domain>` to the web project (Settings → Domains). `*.vercel.app` does not allow wildcard subdomains, so this needs the own domain.
4. **Variables:** set `RUNKAY_SITE_URL=https://<domain>` and `RUNKAY_BRAND_ROOT_DOMAIN=<domain>` on the web (Production), point the API's `RUNKAY_SITE_URL` to the same address, and redeploy the web. Check `https://<a brand slug>.<domain>/`, an event and its podiums, a reserved subdomain such as `https://admin.<domain>/` (404) and an unknown one (404).

## Runkay domains

The product is called Runkay since 2026-12-20. `runkay.pe`, `runkay.com` and `runkay.com.pe` were free that day and none is bought yet: until then the beta keeps its `*.vercel.app` and Render addresses and nothing here applies. `runkay.pe` is the main domain; the other two only redirect to it. Variables are named `RUNKAY_*` (renamed from `MINKA_*` on 2026-12-20; see [Renamed variables](#renamed-variables-minka--runkay)).

1. **Buy** `runkay.pe`, `runkay.com` and `runkay.com.pe`.
2. **DNS for `runkay.pe`:** point its nameservers to Vercel (Vercel issues wildcard certificates only for domains on its nameservers). In Vercel's DNS keep the apex `runkay.pe` and the wildcard `*.runkay.pe` for the web, and add an explicit record for the API, for example `api.runkay.pe` → the Render service (an explicit record wins over the wildcard; `api` is a reserved brand slug, so no brand can take it). Add `api.runkay.pe` as a custom domain in Render too.
3. **Vercel (web project → Settings → Domains):** add `runkay.pe`, `www.runkay.pe` and `*.runkay.pe`.
4. **Variables, then redeploy both:**
   - web (Production): `RUNKAY_SITE_URL=https://runkay.pe`, `RUNKAY_BRAND_ROOT_DOMAIN=runkay.pe` and, if the API moves to its own host, `NEXT_PUBLIC_API_URL=https://api.runkay.pe` (fixed at build time, so rebuild);
   - API: `RUNKAY_SITE_URL=https://runkay.pe` (e-mail links, OAuth return, CORS) and, if it is set, `RUNKAY_ALLOWED_ORIGINS=https://runkay.pe,https://www.runkay.pe`.
   - Check `https://runkay.pe/`, `https://timon.runkay.pe/` (Timón's brand page, see [Brand subdomains](#brand-subdomains-events-brands-block-g)), `https://admin.runkay.pe/` (404) and sign in.
5. **E-mail sending domain:** add `runkay.pe` in the mail provider ([Correo (SMTP)](#correo-smtp)), copy its SPF, DKIM and DMARC records into Vercel's DNS and wait until it says verified. Then set `RUNKAY_MAIL_FROM=Runkay <no-responder@runkay.pe>` on the API. Until then keep the address that is verified today: only the sender name changes to «Runkay».
6. **Redirects:** add `runkay.com`, `www.runkay.com`, `runkay.com.pe` and `www.runkay.com.pe` to the same Vercel project and set each one to redirect (308) to `https://runkay.pe` (Settings → Domains → Redirect to). They need no wildcard and no e-mail records. Doing it at the registrar instead also works.
7. **Social sign-in:** in each console (Google, Facebook, Apple, Strava, Garmin) add `https://runkay.pe/auth/<proveedor>/callback` as a return address.

## Pendientes que dependen del dueño

Nada de esto está contratado ni decidido. Cada punto bloquea el despliegue real, salvo los marcados como opcionales.

1. **Dominio:** comprar `runkay.pe` (y `runkay.com` y `runkay.com.pe` para redirigir) y definir las direcciones, por ejemplo `runkay.pe` para la web y `api.runkay.pe` para la API ([Runkay domains](#runkay-domains)). Con eso se completan `RUNKAY_SITE_URL`, `NEXT_PUBLIC_API_URL` y `RUNKAY_MAIL_FROM`.
2. **Hosting de contenedores con HTTPS:** dónde corren la API y la web, quién emite y renueva los certificados, y dónde se guardan los secretos.
3. **Base de datos administrada (PostgreSQL 16)** o, si es en el mismo servidor, un volumen con respaldos fuera de él. Definir si tiene recuperación a un punto en el tiempo.
4. **Almacenamiento de archivos:** logos y fotos van al disco del backend (`disk`) o a un bucket compatible con S3 (`s3`, desde el Bloque E1). Elegir proveedor y región, crear el bucket privado y un usuario que solo acceda a él, y decidir **cuánto tiempo se guardan las originales** de las fotos: es lo que define el costo (ver [Volumen y costo estimado](#volumen-y-costo-estimado)).
5. **Proveedor de correo:** elegirlo (la recomendación es Resend), verificar el dominio con SPF, DKIM y DMARC, y crear las credenciales SMTP.
6. **Opcional: proveedor de SMS o WhatsApp** para entrar con celular. Sin él, el botón «Celular» dice «Pronto podrás entrar con tu celular» y lo demás funciona igual ([Entrar con celular](#entrar-con-celular-sms-y-whatsapp)).
7. **Secretos de producción:** generar `RUNKAY_PROXY_KEY`, la contraseña de PostgreSQL y, si se usa, `RUNKAY_ADMIN_PASSWORD`, y guardarlos en el gestor del hosting.
8. **Destino de los respaldos y quién los programa:** dónde se copian (fuera del servidor) y el cron diario (ver [Frecuencia recomendada](#frecuencia-recomendada)).
9. **GitHub:** crear el secreto `RUNKAY_SUBMODULES_TOKEN` (antes `MINKA_SUBMODULES_TOKEN`) para que corra el CI, y decidir si `main` exige que el CI pase antes de mergear. Hoy `runkay-platform` es público y los submódulos privados: confirmar que así lo quieres.
10. **Datos de la empresa** (del Bloque D1): razón social, RUC, domicilio y correo de privacidad.
11. **Registro de imágenes** (opcional al principio): dónde se publican las imágenes construidas si el hosting no las construye desde el repositorio.
12. **Monitoreo** (opcional): quién revisa `GET /api/health` desde fuera y cuánto tiempo se guardan los logs del hosting.
13. **Redes sociales** (opcional): registrar en cada consola (Google, Facebook, Apple, Strava, Garmin) la dirección de retorno con el dominio real, `https://runkay.pe/auth/<proveedor>/callback`.
14. **WhatsApp con Meta:** empresa verificada, número, plantilla de autenticación aprobada, token del usuario del sistema y medio de pago ([pasos](#whatsapp-con-meta-pasos-del-dueño)).
15. **Venta de fotos (Bloque E2):** la comisión ya está decidida (0 % desde el 2026-12-17; `RUNKAY_PHOTO_COMMISSION_PERCENT` la cambia), el cobro (ya decidido: Yape directo al fotógrafo, sin comisión), si se leen dorsales automáticamente (Rekognition u otro; cuesta por imagen) y la revisión legal de los términos de compra de fotos (`docs/legal/terminos-compra-fotos.md`), incluidos medios de pago y devoluciones. Generar `RUNKAY_DOWNLOAD_SECRET`.
16. **Búsqueda por selfie (Bloque E3):** si se usa, con qué región y la cuenta de AWS (pasos en [Amazon Rekognition](#amazon-rekognition-pasos-del-dueño); el tope mensual ya está en 5000 imágenes) ([Búsqueda por selfie](#búsqueda-por-selfie-y-datos-faciales)); la revisión legal del aviso, de la transferencia internacional y de la política de privacidad (al encenderla hay que cambiarla y subir `LEGAL_VERSION`); el plazo de conservación (`RUNKAY_FACE_RETENTION_DAYS`, hoy 90 días), el umbral (90 %), el límite por hora (5) y el máximo de resultados (50); qué hacer con los eventos con menores (blocked unless the album turns on adult-only search, decided on December 19; the lawyer still has to review it) y cuánto se guardan los registros de búsquedas y de borrados.
17. **Brand subdomains (events-brands block G):** buy `runkay.pe`, wildcard DNS, the domain and `*.<domain>` in Vercel, then `RUNKAY_BRAND_ROOT_DOMAIN` and a redeploy ([steps](#owners-steps-to-turn-it-on)).
