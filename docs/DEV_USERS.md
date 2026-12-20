# Cuentas de desarrollo

Solo para desarrollo local. Estas cuentas y estos datos no se cargan en producción: el script de demostración se niega a correr con `NODE_ENV=production`. No escribas contraseñas reales en este archivo ni en Git.

## Qué cuentas hay después de `docker compose up`

Con una base nueva, **ninguna**, salvo que definas `MINKA_ADMIN_PASSWORD`:

| Correo | Rol | Cuándo existe |
| --- | --- | --- |
| `admin@minka.test` (o `MINKA_ADMIN_EMAIL`) | `super_admin` | Solo si `MINKA_ADMIN_PASSWORD` está definida al arrancar el backend. Su contraseña es ese valor (de 12 caracteres a 72 bytes UTF-8). |

- El backend crea esa cuenta al arrancar (`runkay-backend/src/seed/seed.service.ts`). Si la variable está vacía, que es lo predeterminado en `docker-compose.yml`, no crea nada.
- Si la cuenta ya existe, el arranque no cambia su contraseña. Solo reemplaza la contraseña antigua por defecto, si todavía la tiene.
- Las demás cuentas se crean desde las apps: `POST /api/auth/register` crea una cuenta de deportista (`athlete`) y el super administrador crea organizadores con `POST /api/users/organizers`.

```sh
MINKA_ADMIN_PASSWORD='<contraseña nueva>' docker compose up -d
```

## Cargar los datos de demostración

`npm run seed:demo` (en `runkay-backend`) carga 21 organizadores de todo el país con su perfil, 3 deportistas y 116 eventos. Las fechas son relativas al día en que corre: algunos eventos fueron hace uno a tres meses y la mayoría son de los próximos seis meses. Hay borradores y dos eventos cancelados.

- No borra nada y se puede repetir. Reconoce las cuentas por correo y los eventos por organizador y título, y los actualiza en su lugar. Al volver a correrlo otro día, las fechas se mueven con el día de hoy.
- Todas las cuentas demo usan la contraseña de `MINKA_SEED_PASSWORD`, con las mismas reglas que el registro. La contraseña no se imprime. Si la cambias y vuelves a correr el script, se actualiza en todas las cuentas demo.
- No crea las tablas: levanta el backend una vez antes de usarlo.

Con el backend corriendo en el host (`npm run start:dev`) y la base de Docker Compose. Los logos quedan en `runkay-backend/storage`, la carpeta que lee ese backend:

```sh
cd runkay-backend
npm run build
DATABASE_URL=postgresql://minka:minka_secret@localhost:5432/minka_db \
MINKA_SEED_PASSWORD='<contraseña demo>' npm run seed:demo
```

Dentro del contenedor (los logos quedan en el volumen del backend). Reconstruye la imagen para que incluya el script. El compose define `NODE_ENV=production`, así que se cambia solo para este comando:

```sh
docker compose build runkay-backend && docker compose up -d runkay-backend
MINKA_SEED_PASSWORD='<contraseña demo>' docker compose exec \
  -e MINKA_SEED_PASSWORD -e NODE_ENV=development runkay-backend node dist/scripts/seed-demo.js
```

Al terminar, el script muestra cuántas cuentas, perfiles y eventos creó, actualizó o dejó igual.

## Cuentas que crea el script

La contraseña de todas es el valor de `MINKA_SEED_PASSWORD` que usaste al correr el script.

| Correo | Rol | Organización | Región | Perfil |
| --- | --- | --- | --- | --- |
| `lucia.organizadora@minka.test` | `organizer` | Lima Corre Club | Lima | Completo |
| `mateo.organizador@minka.test` | `organizer` | Andes Trail Cusco | Cusco | Completo |
| `rosa.organizadora@minka.test` | `organizer` | Piura Tri Team | Piura | Incompleto: sin descripción ni logo |
| `diego.organizador@minka.test` | `organizer` | Misti Multideporte | Arequipa | Incompleto: sin contacto |
| `carla.organizadora@minka.test` | `organizer` | Trujillo Runners | Trujillo | Completo |
| `renzo.organizador@minka.test` | `organizer` | Pedal Sur Arequipa | Arequipa | Completo |
| `milagros.organizadora@minka.test` | `organizer` | Club Aguas Abiertas Pacífico | Lima | Completo |
| `gonzalo.organizador@minka.test` | `organizer` | TriNorte Chiclayo | Chiclayo | Completo |
| `patricia.organizadora@minka.test` | `organizer` | Huancayo Corre | Huancayo | Incompleto: sin logo |
| `andres.organizador@minka.test` | `organizer` | Selva Bike Tarapoto | Tarapoto | Completo |
| `fiorella.organizadora@minka.test` | `organizer` | Ica Desert Sports | Ica | Completo |
| `julio.organizador@minka.test` | `organizer` | Altiplano Running Puno | Puno | Incompleto: sin contacto |
| `daniela.organizadora@minka.test` | `organizer` | Costa Verde Triatlón | Lima | Completo |
| `miguel.organizador@minka.test` | `organizer` | Ciclismo Cajamarca | Cajamarca | Completo |
| `sofia.organizadora@minka.test` | `organizer` | Nado Libre Tacna | Tacna | Completo |
| `hector.organizador@minka.test` | `organizer` | Amazonía Multisport | Iquitos | Completo |
| `karina.organizadora@minka.test` | `organizer` | Ayacucho Runners | Ayacucho | Completo |
| `luis.organizador@minka.test` | `organizer` | Chimbote Tri & Bike | Chimbote | Incompleto: sin descripción |
| `veronica.organizadora@minka.test` | `organizer` | Moquegua Endurance | Moquegua | Completo |
| `oscar.organizador@minka.test` | `organizer` | Tumbes Playa Sport | Tumbes | Completo |
| `natalia.organizadora@minka.test` | `organizer` | Huánuco Sport Events | Huánuco | Completo |
| `ana.deportista@minka.test` | `athlete` (Deportista) | — | Lima | — |
| `jorge.deportista@minka.test` | `athlete` (Deportista) | — | Cusco | — |
| `valeria.deportista@minka.test` | `athlete` (Deportista) | — | Chiclayo | — |

Los cuatro primeros organizadores tienen eventos de running, atletismo, trail, ciclismo, triatlón, duatlón, natación y fitness. Los otros 17 (`runkay-backend/src/seed/demo-catalog.ts`) tienen de 5 a 7 eventos cada uno de running, ciclismo, natación y triatlón en más de 40 ciudades. Cada evento tiene varias distancias (5K a 42K, contrarreloj a gran fondo, 500 m a 10 km, súper sprint a larga distancia) y cada distancia sus categorías: por edad (Juvenil 16-19, Máster 40-49, Ultramáster 60+…), Novel, Élite, Adaptada, infantiles, relevos y, en algunas, separadas en varones y damas. El script no crea super administradores: para ver el panel de super administrador, usa `admin@minka.test` (o el correo de `MINKA_ADMIN_EMAIL`).
