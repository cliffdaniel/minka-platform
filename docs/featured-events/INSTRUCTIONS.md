# Featured real events per discipline: instructions for autonomous execution

**Author:** the product owner (Daniel), December 19, 2026.
**For:** the Claude Code agent in VS Code.
**Run with:** `/featured-events`.

**Why.** The home page says «Aún no hay eventos publicados». The Perú Trail Series events are all in the past, and «Lo más destacado» shows only upcoming events. The owner wants about **two important real events per discipline**, preferably in **Arequipa**, so the beta looks alive. He is asking each organizer for permission himself.

**Language.** Everything in the repository is in English. Only text that end users see stays in Spanish.

## 0. How to work

- Read `AGENTS.md`, `CONTRIBUTING.md`, `FEATURES.md` and `docs/beta-launch/INSTRUCTIONS.md` (block C is the model to follow) before starting.
- Branch: `feat/featured-events` in each repo that changes.
- **Authorization: commit, push and pull requests only.** Do not merge into `main` unless the owner authorizes it in chat; record his words in the work log if he does. Never `push --force`, `reset --hard` or `clean`.
- Follow every rule in `AGENTS.md`. Never commit photos, logos or anyone's personal data. Never download photos or logos from websites or social networks.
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

**Publishing rules:**
- A **published upcoming** event needs a `confirmedDate` in the future and `permission` not `denied`.
- An entry with `confirmedDate: null` is created as a **draft** that nobody sees. Never invent a date.
- `denied` removes the event from public view (unpublish, never delete).

**Organizer accounts.** Each organizer gets an account and profile from public data only, with an email from `.env.beta` (default: aliases of the owner's beta address). There is no Yape and no payment data.

**Logos and images.** A logo or event image is used only if the owner put the file in `imports/featured-events/<slug>/`.

**Each event description:**
- ends with «Fuente: <web oficial>» and its link;
- states «Inscripciones en la web oficial del organizador», because these events cannot take registrations or payments in Minka.

Add a per-event flag `externalRegistration` with a link, so the event page shows «Inscribirse en la web oficial» instead of the Minka registration button. This is a small, generic feature: add it to `FEATURES.md`.

**Re-runs.** Match by a stable source key, as block C does. A re-run never duplicates anything and keeps edits made in the app.

### 1.2 The starting list
Write `imports/featured-events/events.json` locally with the entries below, gitignored and never committed. Before writing each entry, check the facts on its public sources: name, city, venue, distances, and the 2027 date if it is published. Write only what a source confirms and keep each source URL in the entry.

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

**Missing disciplines.** Leave these out and tell the owner which ones need his input:
- **Athletics (track):** no open event found yet.
- **A second duathlon:** none found.
- **Competitive fitness:** no HYROX or similar event in Peru found for 2027.

### 1.3 Owner's tracker
Add a section «Featured events» to `docs/beta-launch/OWNER_TODO.md`. List one row per event with:
- organizer and official website;
- what the owner must confirm with them: the 2027 date, permission to list the event, and optionally their logo and an event image;
- status.

When the owner fills a date and permission in `events.json`, re-running the importer publishes the event.

### 1.4 Tests and verification
- Importer specs:
  - draft without date;
  - published with a future date;
  - `denied` unpublishes;
  - idempotent re-run;
  - external registration shown instead of the Minka button.
- Before opening each PR: `npm run verify`, backend e2e, `db:check`, `test:stories`, and screenshots of the home page and one imported event at 390 px and 1440 px.

## 2. Report
In chat:
- which entries were published and which stayed drafts, with the reason;
- the disciplines still missing;
- the PRs;
- what the owner must confirm with each organizer.
