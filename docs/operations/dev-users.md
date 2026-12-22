# Development accounts

Local development only. These accounts and this data are not loaded in production: the demo script refuses to run with `NODE_ENV=production`. Do not write real passwords in this file or in Git.

## Which accounts exist after `docker compose up`

With a new database, **none**, unless you set `RUNKAY_ADMIN_PASSWORD`:

| Email                                        | Role          | When it exists                                                                                                                |
| -------------------------------------------- | ------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `admin@runkay.test` (o `RUNKAY_ADMIN_EMAIL`) | `super_admin` | Only if `RUNKAY_ADMIN_PASSWORD` is set when the backend starts. Its password is that value (12 characters to 72 UTF-8 bytes). |

- The backend creates that account on startup (`runkay-backend/src/seed/seed.service.ts`). If the variable is empty, which is the default in `docker-compose.yml`, it creates nothing.
- If the account already exists, startup does not change its password. It only replaces the old default password, if the account still has it.
- Before the internal rename (December 2026) the seeded accounts used another domain. They were moved to `@runkay.test` in place (same id, profile and data) in December 2026, and the code that did that one-time move was removed. Re-seeding never duplicates accounts.
- The other accounts are created from the apps: `POST /api/auth/register` creates an athlete account (`athlete`) and the super admin creates organizers with `POST /api/users/organizers`.

```sh
RUNKAY_ADMIN_PASSWORD='<new password>' docker compose up -d
```

## Load the demo data

`npm run seed:demo` (in `runkay-backend`) loads 21 organizers from all over the country with their profiles, 3 athletes and 116 events. The dates are relative to the day it runs: some events took place one to three months ago and most are in the next six months. There are drafts and two canceled events.

- It deletes nothing and can be repeated. It recognizes accounts by email and events by organizer and title, and updates them in place. When you run it again on another day, the dates move with today's date.
- All demo accounts use the password in `RUNKAY_SEED_PASSWORD`, with the same rules as sign-up. The password is not printed. If you change it and run the script again, it is updated on all demo accounts.
- It does not create the tables: start the backend once before using it.

With the backend running on the host (`npm run start:dev`) and the Docker Compose database. The logos end up in `runkay-backend/storage`, the folder that backend reads:

```sh
cd runkay-backend
npm run build
DATABASE_URL=postgresql://runkay:runkay_secret@localhost:5432/runkay_db \
RUNKAY_SEED_PASSWORD='<demo password>' npm run seed:demo
```

Inside the container (the logos end up in the backend volume). Rebuild the image so it includes the script. The compose file sets `NODE_ENV=production`, so it is changed only for this command:

```sh
docker compose build runkay-backend && docker compose up -d runkay-backend
RUNKAY_SEED_PASSWORD='<demo password>' docker compose exec \
  -e RUNKAY_SEED_PASSWORD -e NODE_ENV=development runkay-backend node dist/scripts/seed-demo.js
```

When it finishes, the script shows how many accounts, profiles and events it created, updated or left unchanged.

## Accounts the script creates

The password of all of them is the value of `RUNKAY_SEED_PASSWORD` you used when running the script.

| Email                               | Role                | Organization                 | Region    | Profile                            |
| ----------------------------------- | ------------------- | ---------------------------- | --------- | ---------------------------------- |
| `lucia.organizadora@runkay.test`    | `organizer`         | Lima Corre Club              | Lima      | Complete                           |
| `mateo.organizador@runkay.test`     | `organizer`         | Andes Trail Cusco            | Cusco     | Complete                           |
| `rosa.organizadora@runkay.test`     | `organizer`         | Piura Tri Team               | Piura     | Incomplete: no description or logo |
| `diego.organizador@runkay.test`     | `organizer`         | Misti Multideporte           | Arequipa  | Incomplete: no contact             |
| `carla.organizadora@runkay.test`    | `organizer`         | Trujillo Runners             | Trujillo  | Complete                           |
| `renzo.organizador@runkay.test`     | `organizer`         | Pedal Sur Arequipa           | Arequipa  | Complete                           |
| `milagros.organizadora@runkay.test` | `organizer`         | Club Aguas Abiertas Pacífico | Lima      | Complete                           |
| `gonzalo.organizador@runkay.test`   | `organizer`         | TriNorte Chiclayo            | Chiclayo  | Complete                           |
| `patricia.organizadora@runkay.test` | `organizer`         | Huancayo Corre               | Huancayo  | Incomplete: no logo                |
| `andres.organizador@runkay.test`    | `organizer`         | Selva Bike Tarapoto          | Tarapoto  | Complete                           |
| `fiorella.organizadora@runkay.test` | `organizer`         | Ica Desert Sports            | Ica       | Complete                           |
| `julio.organizador@runkay.test`     | `organizer`         | Altiplano Running Puno       | Puno      | Incomplete: no contact             |
| `daniela.organizadora@runkay.test`  | `organizer`         | Costa Verde Triatlón         | Lima      | Complete                           |
| `miguel.organizador@runkay.test`    | `organizer`         | Ciclismo Cajamarca           | Cajamarca | Complete                           |
| `sofia.organizadora@runkay.test`    | `organizer`         | Nado Libre Tacna             | Tacna     | Complete                           |
| `hector.organizador@runkay.test`    | `organizer`         | Amazonía Multisport          | Iquitos   | Complete                           |
| `karina.organizadora@runkay.test`   | `organizer`         | Ayacucho Runners             | Ayacucho  | Complete                           |
| `luis.organizador@runkay.test`      | `organizer`         | Chimbote Tri & Bike          | Chimbote  | Incomplete: no description         |
| `veronica.organizadora@runkay.test` | `organizer`         | Moquegua Endurance           | Moquegua  | Complete                           |
| `oscar.organizador@runkay.test`     | `organizer`         | Tumbes Playa Sport           | Tumbes    | Complete                           |
| `natalia.organizadora@runkay.test`  | `organizer`         | Huánuco Sport Events         | Huánuco   | Complete                           |
| `ana.deportista@runkay.test`        | `athlete` (Athlete) | —                            | Lima      | —                                  |
| `jorge.deportista@runkay.test`      | `athlete` (Athlete) | —                            | Cusco     | —                                  |
| `valeria.deportista@runkay.test`    | `athlete` (Athlete) | —                            | Chiclayo  | —                                  |

The first four organizers have events in running, track and field, trail, cycling, triathlon, duathlon, swimming and fitness. The other 17 (`runkay-backend/src/seed/demo-catalog.ts`) have 5 to 7 events each in running, cycling, swimming and triathlon in more than 40 cities. Each event has several distances (5K to 42K, time trial to gran fondo, 500 m to 10 km, super sprint to long distance) and each distance has its categories: by age (Juvenil 16-19, Máster 40-49, Ultramáster 60+…), Novel, Élite, Adaptada, children's, relays and, in some, split into men and women. The script does not create super admins: to see the super admin dashboard, use `admin@runkay.test` (or the email in `RUNKAY_ADMIN_EMAIL`).
