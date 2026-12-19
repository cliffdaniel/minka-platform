# Featured real events per discipline: instructions for autonomous execution

**Author:** the product owner (Daniel), December 19, 2026.
**For:** the Claude Code agent in VS Code.
**Run with:** `/featured-events`.

**Why.** The home page says «Aún no hay eventos publicados». The Perú Trail Series events are all in the past, and «Lo más destacado» shows only upcoming events. The owner wants about **two important real events per discipline**, preferably in **Arequipa**, so the beta looks alive.

**Permission (owner's statement, December 19):** «ya pedí permiso de todos». The owner states that every organizer in section 1.2 gave permission to show their event, its name, its photos and a link to their official page in the private beta. Record each entry with `permission: granted`, granted by the owner on 2026-12-19.

**Timón Eventos Running** (timon.pe; events in Tacna and Arequipa):
- The owner asked on December 19 to add its races: all nine listed on timon.pe.
- Record them with `permission: pending` until the owner confirms Timón's permission in chat. Their public facts and the link to timon.pe are shown.
- Their images are added only after that confirmation.
- The owner plans to invite Timón to run its events on Minka, so keep its organizer profile accurate and complete: website, public email and phone from timon.pe, and the cities where it operates.

**Nobody registers in Minka for these events.** Every one of them shows its real data and a link to the organizer's official page. Minka's registration, payment and kit flows are never offered on them.

**Language.** Everything in the repository is in English. Only text that end users see stays in Spanish.

## 0. How to work

- Read `AGENTS.md`, `CONTRIBUTING.md`, `FEATURES.md` and `docs/beta-launch/INSTRUCTIONS.md` (block C is the model to follow) before starting.
- Branch: `feat/featured-events` in each repo that changes.
- **Authorization: commit, push and pull requests only.** Do not merge into `main` unless the owner authorizes it in chat; record his words in the work log if he does. Never `push --force`, `reset --hard` or `clean`.
- Follow every rule in `AGENTS.md`. **Never commit photos, logos or anyone's personal data to Git**: they live only in the gitignored import folder and in the beta's storage.
- **Photos and logos (permission granted, see above):**
  - Download them only from each organizer's **official website** (the domain listed as the event's source). **Never from social networks** (Instagram, Facebook, TikTok, YouTube, X), news sites, aggregators (finishers.com, running.life and similar) or image search.
  - Use at most **one cover image and the organizer's logo** per event. Pick the cover from a page that shows the event itself, not a sponsor ad.
  - Keep for each file: the source URL, the date downloaded and the credit to show. The credit is the photographer if the page names one; otherwise, «Foto: <organizer>».
  - Every image is shown with its credit, through the existing `Foto` component and photo registry.
  - If an official site has no usable image, use the discipline artwork as today and log it.
- Tell the owner in chat, right away, whenever something needs him.

## 1. What to build

### 1.1 One importer for many organizers
Generalize the Perú Trail Series importer (block C) into `scripts/beta/import-featured-events`. It is idempotent, runs as a dry run by default and writes only with `--apply`.

**Source.** It reads a local, gitignored file `imports/featured-events/events.json`. The committed `imports/featured-events/README.md` and `events.example.json` explain the format.

**Entries.** Each entry has:
- organizer: name, city, website, public contacts;
- event: name, discipline, city and region, venue;
- dates: `confirmedDate` (ISO date, or `null` when not confirmed);
- modalities and distances, prices if public;
- `sourceUrls`, the public pages the facts came from;
- `permission`: `pending`, `granted` or `denied`, with a note of who granted it and when.

**Publishing rules (never invent a date):**
- **Next edition announced** on an official source: publish it as an **upcoming** event with that date.
- **Next edition not announced:** publish the **most recent edition** that already took place, with its real date, as a **past** event («Evento realizado el …»). Add the line «La próxima edición aún no tiene fecha oficial. Revisa la web del organizador.»
- **No date can be confirmed at all:** create a **draft** and tell the owner.
- `permission: denied` unpublishes the event (never delete it).

**Organizer accounts.** Each organizer gets an account and profile from public data only, with an email from `.env.beta` (default: aliases of the owner's beta address). There is no Yape and no payment data.

**Logos and images.** A logo or event image is used only if the owner put the file in `imports/featured-events/<slug>/`.

**Each event description:**
- ends with «Fuente: <web oficial>» and its link;
- states «Inscripciones en la web oficial del organizador», because these events cannot take registrations or payments in Minka.

Add a per-event flag `externalRegistration` with a link:
- **Upcoming events:** the page shows «Ver en la web oficial» instead of the Minka registration button.
- **Past events:** they only show the link.
- **The API also refuses registrations** for an event with this flag (409 with a clear Spanish message), so nobody can register through any path.
- This is a small, generic feature: add it to `FEATURES.md`.

**Home page:** when «Lo más destacado» has fewer than 6 upcoming events, fill it with the most recent past real events, labeled «Realizado». The section must never say «Aún no hay eventos publicados» while published events exist. Upcoming events always go first.

**Re-runs.** Match by a stable source key, as block C does. A re-run never duplicates anything and keeps edits made in the app.

### 1.2 The starting list
Write `imports/featured-events/events.json` locally with the entries below, gitignored and never committed.
- **Bring every entry up to date** from the organizer's official website first, and from reliable press only when the official site does not say. That covers the exact event name, the organizer, the venue, the distances, the most recent edition's date and the 2027 date if announced.
- Write only what a source confirms, and keep each source URL in the entry, with the official event page as `officialUrl`.
- If an organizer's official site cannot be found, say so in the report.

| Discipline | Event | Place | What is known (December 19) |
| --- | --- | --- | --- |
| Running | Maratón Internacional Virgen de la Candelaria | Cayma, Arequipa | Held every March from Puente Chilina; 42K, 21K, 10K, 5K. 2027 date not confirmed. |
| Running | Media Maratón «Ciudad de Arequipa» | Yanahuara, Arequipa | Held in August from Plaza de Yanahuara. 2027 date not confirmed. |
| Trail | Competencia Internacional de Ascenso al Misti (Skyrunning) | Arequipa | Club Deportivo de Andinismo de Arequipa, held in August. 2027 date not confirmed. |
| Trail | Misti Ultra Summit | Arequipa | International trail and skyrunning race to the Misti summit, held in September 2026. 2027 date not confirmed. |
| Triathlon | IRONMAN 70.3 Perú | Lima | **April 25, 2027**. |
| Triathlon | Triatlón Huarmey | Huarmey, Áncash | Sixth edition in 2025. 2027 date not confirmed. |
| Duathlon | Duatlón Cross Arequipa | Yanahuara, Arequipa | Municipalidad de Yanahuara and Event Sports. The last edition found is from 2022: check whether it still runs before adding it. |
| Cycling | Machu Picchu Epic XCM | Cusco | MTB stage race, held in September. 2027 date not confirmed. |
| Cycling | Andean Raid | Cusco | Bikepacking race, **June 24, 2027**, organized by Cusco Expedition. |
| Swimming | Travesía Máncora–Vichayito | Máncora, Piura | Open water, held in September (17th edition on September 26, 2026). 2027 date not confirmed. |
| Swimming | Travesía de aguas abiertas Paita–Colán | Paita, Piura | International open water race. 2027 date not confirmed. |
| Running | **Timón Eventos Running: its 9 races listed on timon.pe** | Tacna and Arequipa | Import **all nine** from timon.pe (events page and each event page), with their real dates, places, prices and categories. Upcoming: Corre A TODA COSTA 7.7KM (Jan 17, 2027, 08:30, S/ 25), Reyes Run 8k (Jan 3, 2027, 08:10, in person and virtual, S/ 30), Corre frente al mar 13k ciclismo y running (Dec 27, 2026, 08:00, S/ 30; the December 20 post on their channel is a free training and route reconnaissance, not the race). Past: MIAU RUN 7K Tacna (Dec 13, 2026, Calana), FUN RUN 8K Arequipa (Nov 1, 2026), Miculla trail internacional 8.8k Tacna (Oct 25, 2026), Tierra Bendita 2026 (Oct 17, 2026, La Yarada Los Palos), Gran carrera Dayan Jiménez 5k (Sep 13, 2026), Corre con Cusacani 5k Tacna (Sep 5, 2026). Check every value on timon.pe; their results pages (`resultados.php`) are the source for past results only if decision B3 changes. |

**Missing disciplines.** Leave these out and tell the owner which ones need his input:
- **Athletics (track):** no open event found yet.
- **A second duathlon:** none found.
- **Competitive fitness:** no HYROX or similar event in Peru found for 2027.

### 1.3 Owner's tracker
Add a section «Featured events» to `docs/beta-launch/OWNER_TODO.md`, with one row per event:
- organizer, official link and the date shown;
- whether it is upcoming or past;
- the image credit, or «sin imagen»;
- permission: granted 2026-12-19.

When an organizer announces its 2027 date, the owner (or the agent) updates `events.json` and re-runs the importer.

### 1.4 Tests and verification
- Importer specs:
  - upcoming with an announced date;
  - past edition when there is no announced date;
  - draft when nothing is confirmed;
  - `denied` unpublishes;
  - idempotent re-run;
  - the image credit is stored and shown.
- e2e tests: the API refuses a registration on an event with external registration; the event page shows «Ver en la web oficial» and no Minka button.
- Home page: «Lo más destacado» filled with past events when there are few upcoming ones.
- Before opening each PR: `npm run verify`, backend e2e, `db:check`, `test:stories`, and screenshots of the home page and one imported event at 390 px and 1440 px.

## 2. Report
In chat:
- every entry, with its date, whether it is upcoming or past, its official link and its image credit;
- the entries that stayed drafts, with the reason;
- the disciplines still missing;
- the PRs;
- what the owner must confirm with each organizer.
