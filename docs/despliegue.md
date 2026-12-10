# Despliegue de Minka

Estado al 2026-12-06 (Bloque D2). El proyecto está listo para desplegarse en cualquier servicio que ejecute contenedores Docker y ofrezca PostgreSQL 16. Todavía no hay hosting, dominio ni proveedor de correo elegidos: ver [Pendientes que dependen del dueño](#pendientes-que-dependen-del-dueño).

## Resumen

| Pieza | Imagen o servicio | Puerto | Salud |
| --- | --- | --- | --- |
| API (NestJS) | `minka-backend/Dockerfile` | 4000 | `GET /api/health` (base de datos y almacenamiento) |
| Web (Next.js) | `minka-web/Dockerfile` | 3000 | `GET /health` (solo el servidor de la web) |
| Base de datos | PostgreSQL 16 (administrada o el servicio `postgres` del compose) | 5432 | — |
| Archivos subidos (logos) | Disco del backend en `MINKA_STORAGE_DIR` (volumen `backend_storage`) | — | Incluido en `/api/health` |

Las dos imágenes se construyen desde la raíz de la plataforma (`docker compose build`, o `docker build -f minka-backend/Dockerfile .`). Corren con un usuario sin privilegios, con el código en solo lectura, sin devDependencies y con `HEALTHCHECK`.

**La web se construye para cada entorno:** Next fija `NEXT_PUBLIC_API_URL` al compilar. Es la dirección de la API que usa el navegador, por ejemplo para los logos. Pásala al construir (`NEXT_PUBLIC_API_URL=https://api.tu-dominio docker compose build minka-web`) y reconstruye la imagen si cambia. Si la imagen se construyó con localhost, la web no arranca en producción.

## Pasos de un despliegue

1. Define las variables de la [tabla](#variables-de-entorno) en el gestor de secretos del hosting, no en archivos del repositorio.
2. Respalda la base si ya tiene datos (`scripts/backup.sh`, ver [Respaldos](#respaldos-y-recuperación)).
3. Construye las imágenes, la web con `NEXT_PUBLIC_API_URL` del entorno.
4. Arranca la API. Al arrancar:
   - revisa las variables obligatorias y, si falta alguna, se detiene con la lista de lo que falta, sin mostrar valores;
   - corre las migraciones pendientes en una sola transacción, con un candado de PostgreSQL (`pg_advisory_lock`): si arrancan varias instancias, una migra y las demás esperan.
5. Arranca la web. También se detiene si le falta una variable obligatoria.
6. Comprueba `GET https://api.tu-dominio/api/health` y `GET https://tu-dominio/health`.

### Migraciones

- `DB_SYNC` es `false` por defecto: el esquema sale solo de las migraciones versionadas (`minka-backend/src/shared/infrastructure/migrations.ts`). `DB_SYNC=true` existe únicamente para desarrollo local; nunca lo uses en producción.
- Para correr las migraciones como paso aparte del despliegue: `DB_MIGRATIONS_RUN=false` en la API y, antes de arrancarla, `node dist/scripts/migrate.js` dentro de la imagen del backend.
- `node dist/scripts/migrate.js --check` (o `npm run db:check` en `minka-backend`) no cambia nada. Falla si hay migraciones pendientes o si el esquema no coincide con las entidades. Sirve para revisar una base antes o después de desplegar.
- Probado en tres casos: una base vacía, una copia de la base local (con migraciones a medias) y una base creada antes solo por la sincronización. En los tres el esquema queda igual a las entidades y no se pierde ningún dato. La prueba `test/migrations.e2e-spec.ts` repite los casos de la base vacía y de la base sincronizada en cada corrida del CI.

## Variables de entorno

Los ejemplos son de forma, no valores reales. «Obligatoria» significa que la API o la web no arrancan en producción (`NODE_ENV=production`) sin ella.

### API (backend)

| Variable | Para qué sirve | Obligatoria | Ejemplo |
| --- | --- | --- | --- |
| `NODE_ENV` | `production` en todo despliegue. Con otro valor, Swagger y CORS quedan abiertos, los correos (con sus enlaces) se escriben en el log y las consultas SQL también | Sí (`production`) | `production` |
| `PORT` | Puerto HTTP de la API | No (4000) | `4000` |
| `DATABASE_URL` | Conexión a PostgreSQL. No puede usar la contraseña de ejemplo `minka_secret` | Sí | `postgresql://minka:<contraseña>@db.interna:5432/minka` |
| `DB_SYNC` | Sincronizar el esquema desde las entidades. Solo desarrollo | No (`false`) | `false` |
| `DB_MIGRATIONS_RUN` | Correr las migraciones pendientes al arrancar. `false` las deja para `migrate.js` | No (`true`) | `true` |
| `MINKA_SITE_URL` | Dirección pública de la web: enlaces de los correos, retorno de las redes sociales y origen permitido por CORS. Debe ser https | Sí | `https://tu-dominio` |
| `MINKA_ALLOWED_ORIGINS` | Orígenes del navegador que pueden llamar a la API, separados por comas. Vacía: solo el de `MINKA_SITE_URL` | No | `https://tu-dominio,https://www.tu-dominio` |
| `MINKA_ENABLE_DOCS` | `true` publica Swagger (`/api/docs`) en producción. Apagado por defecto | No | `true` |
| `MINKA_PROXY_KEY` | Clave compartida con la web, de al menos 32 caracteres. La web firma con ella la IP de cada persona; sin ella, todos comparten la IP del servidor de la web y el límite de intentos sería uno solo para todos. Genera una con `openssl rand -hex 32` | Sí | `<64 caracteres hex>` |
| `MINKA_STORAGE_DIR` | Carpeta de los archivos subidos (logos). Debe sobrevivir a los redespliegues (volumen) | No (`./storage`; en la imagen, `/app/storage`) | `/app/storage` |
| `MINKA_MAIL_PROVIDER` | `smtp` en producción. `log` solo sirve para desarrollo | Sí (`smtp`) | `smtp` |
| `MINKA_MAIL_FROM` | Remitente, de un dominio verificado en el proveedor | Sí | `Minka <no-responder@tu-dominio>` |
| `SMTP_HOST` | Servidor SMTP del proveedor ([Correo](#correo-smtp)) | Sí | `smtp.proveedor.example` |
| `SMTP_PORT` | 587 (STARTTLS) o 465 (TLS directo) | Sí | `587` |
| `SMTP_SECURE` | `true` para 465. Vacía: se deduce del puerto | No | `` |
| `SMTP_USER` | Usuario SMTP del proveedor | Sí | `<usuario>` |
| `SMTP_PASSWORD` | Contraseña o clave SMTP del proveedor | Sí | `<secreto>` |
| `MINKA_ADMIN_PASSWORD` | Crea `admin@minka.pe` como super administrador si no existe, o reemplaza su contraseña antigua por defecto. De 12 caracteres a 72 bytes. Conviene quitarla después del primer arranque | No | `<contraseña larga>` |
| `MINKA_COMPANY_LEGAL_NAME`, `MINKA_COMPANY_RUC`, `MINKA_COMPANY_ADDRESS`, `MINKA_PRIVACY_EMAIL` | Datos de la empresa en la constancia del Libro de Reclamaciones. Sin ellos, dice «POR COMPLETAR» y el arranque avisa | No (avisa) | `<razón social>` |
| `MINKA_OAUTH_REDIRECT_ORIGINS` | Orígenes extra permitidos como retorno de las redes sociales | No | `https://staging.tu-dominio` |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Acceso con Google. Sin las dos, el botón no aparece | No | `<id>` |
| `FACEBOOK_APP_ID`, `FACEBOOK_APP_SECRET` | Acceso con Facebook | No | `<id>` |
| `APPLE_CLIENT_ID`, `APPLE_TEAM_ID`, `APPLE_KEY_ID`, `APPLE_PRIVATE_KEY` | Acceso con Apple. La llave `.p8` va en una línea con `\n` | No | `<id>` |
| `STRAVA_CLIENT_ID`, `STRAVA_CLIENT_SECRET` | Acceso con Strava | No | `<id>` |
| `GARMIN_CLIENT_ID`, `GARMIN_CLIENT_SECRET` | Acceso con Garmin (requiere aprobación de Garmin) | No | `<id>` |
| `MINKA_SEED_PASSWORD` | Solo para `npm run seed:demo`, que no corre en producción | No | — |

### Web

| Variable | Para qué sirve | Obligatoria | Ejemplo |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_API_URL` | Dirección pública de la API, **fijada al construir la imagen** (argumento de build). No puede ser localhost en producción | Sí (al construir) | `https://api.tu-dominio` |
| `API_URL` | Dirección interna de la API para el servidor de la web (red privada). Vacía: usa la pública | No | `http://minka-backend:4000` |
| `MINKA_SITE_URL` | Dirección pública de la web, con https | Sí | `https://tu-dominio` |
| `MINKA_PROXY_KEY` | La misma clave de la API | Sí | `<la misma de la API>` |
| `MINKA_CONTACT_EMAIL` | Correo para que los organizadores pidan su cuenta. Sin él, la portada no muestra el botón | No | `organizadores@tu-dominio` |
| `MINKA_COMPANY_*`, `MINKA_PRIVACY_EMAIL` | Las mismas cuatro de la API, para `/terminos`, `/privacidad` y `/libro-de-reclamaciones`. Se leen en cada pedido | No (avisa) | — |
| `PORT` | Puerto del servidor de la web | No (3000) | `3000` |

### Solo para `docker-compose.yml`

| Variable | Para qué sirve | Ejemplo |
| --- | --- | --- |
| `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB`, `POSTGRES_PORT` | El PostgreSQL del compose. En producción, una contraseña propia | `minka` |
| `BACKEND_PORT`, `WEB_PORT`, `METRO_PORT` | Puertos publicados en la máquina | `4000` |

La app móvil no usa variables de entorno: su API y su sitio van en `minka-mobile/app.json` (`apiUrl`, `siteUrl`) y deben ser https fuera de desarrollo.

### Ensayo local de las imágenes

`make up` levanta las imágenes de producción con `MINKA_SITE_URL=http://localhost:3000`. En ese caso (la web en localhost), la API y la web no se detienen por lo que les falte: lo muestran como aviso, con el título «Ensayo local», para que se pueda probar el stack completo sin un proveedor de correo. En esa configuración los correos no se envían. En cualquier otra dirección, la falta de una variable obligatoria impide arrancar.

## Seguridad de la API

- **CORS:** en producción solo los orígenes de `MINKA_ALLOWED_ORIGINS` (o el de `MINKA_SITE_URL`). En desarrollo, abierto.
- **Cabeceras (helmet):** la API no sirve páginas, así que su política de contenido es `default-src 'none'; frame-ancestors 'none'`. También manda `nosniff`, `Referrer-Policy: no-referrer`, HSTS y no manda `X-Powered-By`. `Cross-Origin-Resource-Policy: cross-origin` deja que la web muestre los logos. Swagger UI, cuando está activo, tiene su propia política.
- **Swagger:** apagado en producción salvo `MINKA_ENABLE_DOCS=true`.
- **Límite de intentos (`@nestjs/throttler`), por IP de la persona:**

  | Endpoint | Límite |
  | --- | --- |
  | Login, registro, acceso y registro con una red social, cambio y recuperación de contraseña, invitaciones | 10 por minuto |
  | Libro de Reclamaciones | 10 por hora |

  La recuperación de contraseña tiene además un límite de 3 correos por hora a una misma dirección. La IP sale de la cabecera que firma la web con `MINKA_PROXY_KEY`. Sin la clave o con una firma inválida, se usa la IP de la conexión. Lo prueba `test/security.e2e-spec.ts`.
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

- Escribe `minka-db-<fecha>.dump` (pg_dump en formato custom), `minka-storage-<fecha>.tar.gz` (los logos) y un `.sha256` con sus sumas. Los archivos solo los puede leer el usuario que los creó.
- Por defecto lee del compose (servicios `postgres` y `minka-backend`). Para una base administrada: `MINKA_BACKUP_DATABASE_URL=<url> scripts/backup.sh` (usa el `pg_dump` de la imagen `postgres:16-alpine`). Para una carpeta de archivos en el disco: `MINKA_BACKUP_STORAGE_DIR=<carpeta>`.
- No borra respaldos anteriores: la rotación es una decisión del dueño (ver abajo).

### Restaurar

```sh
scripts/restore.sh backups/minka-db-<fecha>.dump minka_restaurada \
                   backups/minka-storage-<fecha>.tar.gz /ruta/archivos-restaurados
```

- Restaura siempre en una base **nueva**: falla si ya existe y nunca toca la que está en uso. Los archivos se extraen en una carpeta vacía.
- Antes de crear la base revisa la carpeta de archivos (que sea una carpeta vacía en la que se pueda escribir), que el `.tar.gz` se pueda leer, las sumas, la URL y que el `.dump` se pueda leer (`pg_restore --list`). Si algo de eso falla, no crea nada. Un `.dump` que pasa la revisión y falla a mitad de la carga (por ejemplo, sin espacio en disco) deja la base nueva a medias: bórrala antes de reintentar.
- Verifica las sumas SHA-256 de los archivos que se le pasan si encuentra el `.sha256` junto al `.dump`, y falla si un archivo no tiene su suma ahí (es de otro respaldo). Para restaurar solo la base basta copiar el `.dump` y el `.sha256`; el `.tar.gz` puede estar en otra carpeta.
- Las rutas relativas se toman desde la carpeta donde se llama al script.
- Para pasar a usar lo restaurado: detén la API, apunta `DATABASE_URL` a la base nueva y `MINKA_STORAGE_DIR` (o el volumen) a la carpeta nueva, y arranca. Las migraciones dejan el esquema al día. La base anterior queda intacta hasta que el dueño decida qué hacer con ella.
- Con una base administrada: `MINKA_RESTORE_DATABASE_URL=<url de una base que permita CREATE DATABASE>`. La URL puede traer o no el nombre de la base y opciones como `?sslmode=require`: la restauración usa la misma URL con el nombre de la base nueva. No se acepta `dbname=` en las opciones, porque mandaría sobre el nombre de la base.

### Frecuencia recomendada

| Qué | Cuándo | Cuántos guardar |
| --- | --- | --- |
| Base y archivos | Todos los días, en la madrugada (hora del Perú) | 7 diarios, 4 semanales y 3 mensuales |
| Base y archivos | Antes de cada despliegue que trae migraciones | El último, hasta el siguiente despliegue |
| Prueba de restauración | Una vez al mes, sobre una base desechable | — |

Los respaldos deben salir del servidor donde corre Minka: otro proveedor o un bucket con acceso restringido. Contienen datos personales (documentos, celulares, fechas de nacimiento), así que van cifrados en reposo y con acceso solo para quien los necesita. Si la base es administrada y tiene respaldos automáticos con recuperación a un punto en el tiempo, úsalos además de este respaldo lógico, no en su lugar: el `.dump` permite restaurar en cualquier otro PostgreSQL.

## Correo (SMTP)

El adaptador SMTP sirve con cualquier proveedor: cambiar de proveedor es cambiar las variables `SMTP_*` y `MINKA_MAIL_FROM`. Cualquiera de los tres pide verificar el dominio del remitente con registros DNS: SPF, DKIM y, recomendado, DMARC. Por eso depende de tener el dominio. Los planes y precios cambian: revísalos en la página de cada proveedor antes de decidir.

| | Amazon SES | Resend | Brevo |
| --- | --- | --- | --- |
| `SMTP_HOST` | `email-smtp.<región>.amazonaws.com` | `smtp.resend.com` | `smtp-relay.brevo.com` |
| `SMTP_PORT` | `587` (o `465` con `SMTP_SECURE=true`) | `587` (o `465`) | `587` |
| `SMTP_USER` | Usuario SMTP que genera la consola de SES (no es la llave de IAM) | `resend` | El login SMTP de la cuenta |
| `SMTP_PASSWORD` | Contraseña SMTP de SES | Una API key de Resend | Una clave SMTP de Brevo |
| A favor | Cobro por uso muy bajo a gran volumen; buena entregabilidad; conviene si el hosting termina en AWS | La configuración más simple; panel claro con el estado de cada envío; plan gratuito para empezar | Plan gratuito con límite diario; panel en español; también ofrece campañas si algún día se aprueban |
| En contra | La cuenta empieza en *sandbox* (solo envía a direcciones verificadas) y hay que pedir salir; requiere una cuenta de AWS | Proveedor más nuevo; a volumen alto cuesta más que SES | El plan gratuito agrega su marca y tiene límite diario; su foco es el marketing |

**Recomendación para la beta: Resend.** El volumen de la beta es bajo (invitaciones, cambios de contraseña y constancias de reclamos) y Resend es el que menos pasos pide para que los correos lleguen. Además, su panel deja ver si un correo se entregó, lo que ayuda a soporte. Si después el volumen crece o el hosting queda en AWS, pasar a Amazon SES es cambiar cinco variables.

## CI

`.github/workflows/ci.yml` corre en cada pull request y en cada push a `main`:

- **verify:** instala con `npm ci`, revisa el compose y corre `turbo run lint typecheck test build` para backend, web y mobile (sin emulador), con caché de npm y de Turborepo.
- **backend-e2e:** levanta un PostgreSQL 16 propio, corre las migraciones sobre la base vacía con `migrate.js` (que falla si el esquema no queda igual a las entidades) y después todos los e2e.

No despliega ni publica imágenes. Los submódulos son privados, así que el checkout necesita el secreto `MINKA_SUBMODULES_TOKEN` en el repositorio `minka-platform`. Es un token de GitHub de solo lectura (contenido) sobre `minka-backend`, `minka-web` y `minka-mobile`. Sin él, el CI falla al descargar los submódulos.

Las historias de Storybook (`npm run test:stories` en la web) no están en el CI: necesitan Playwright con navegador y se siguen corriendo localmente.

## Pendientes que dependen del dueño

Nada de esto está contratado ni decidido. Cada punto bloquea el despliegue real, salvo los marcados como opcionales.

1. **Dominio:** comprarlo y definir las direcciones, por ejemplo `tu-dominio` para la web y `api.tu-dominio` para la API. Con eso se completan `MINKA_SITE_URL`, `NEXT_PUBLIC_API_URL` y `MINKA_MAIL_FROM`.
2. **Hosting de contenedores con HTTPS:** dónde corren la API y la web, quién emite y renueva los certificados, y dónde se guardan los secretos.
3. **Base de datos administrada (PostgreSQL 16)** o, si es en el mismo servidor, un volumen con respaldos fuera de él. Definir si tiene recuperación a un punto en el tiempo.
4. **Almacenamiento de archivos:** hoy los logos van al disco del backend. Sirve con una sola instancia y un volumen persistente. Con varias instancias o un hosting sin disco persistente hace falta un almacenamiento compartido, por ejemplo uno compatible con S3. Eso es un adaptador nuevo y necesita tu aprobación.
5. **Proveedor de correo:** elegirlo (la recomendación es Resend), verificar el dominio con SPF, DKIM y DMARC, y crear las credenciales SMTP.
6. **Secretos de producción:** generar `MINKA_PROXY_KEY`, la contraseña de PostgreSQL y, si se usa, `MINKA_ADMIN_PASSWORD`, y guardarlos en el gestor del hosting.
7. **Destino de los respaldos y quién los programa:** dónde se copian (fuera del servidor) y el cron diario (ver [Frecuencia recomendada](#frecuencia-recomendada)).
8. **GitHub:** crear el secreto `MINKA_SUBMODULES_TOKEN` para que corra el CI, y decidir si `main` exige que el CI pase antes de mergear. Hoy `minka-platform` es público y los submódulos privados: confirmar que así lo quieres.
9. **Datos de la empresa** (del Bloque D1): razón social, RUC, domicilio y correo de privacidad.
10. **Registro de imágenes** (opcional al principio): dónde se publican las imágenes construidas si el hosting no las construye desde el repositorio.
11. **Monitoreo** (opcional): quién revisa `GET /api/health` desde fuera y cuánto tiempo se guardan los logs del hosting.
12. **Redes sociales** (opcional): registrar en cada consola (Google, Facebook, Apple, Strava, Garmin) la dirección de retorno con el dominio real, `https://tu-dominio/auth/<proveedor>/callback`.
