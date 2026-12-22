# Online beta with the Perú Trail Series 2026 events: instructions for autonomous execution

**Author:** the product owner (Daniel), December 17, 2026.
**For:** the Claude Code agent in VS Code.
**Run with:** `/beta-launch`.
**Goal:** a private online beta on a Vercel domain, used only for demos. It shows the real Perú Trail Series 2026 events with their photos, and every user profile working end to end.

This document **is the owner's approval** for everything it lists. If something is neither here nor in the code, do not invent it: log it as pending in the work log (section K).

**Language rule (owner's decision, December 17):** everything in the repository is written in **English**. That covers branch names, code (identifiers, comments, enum values, file names), commits, PR titles and descriptions, migrations, Swagger descriptions, scripts, and documents and commands for agents. Only **text that end users see in the app** (screens, emails, WhatsApp messages, user-facing errors, legal texts) stays in **Spanish**. Quoted UI strings below are that user-facing copy.

---

## 0. How to work

1. **Read first.** Before touching code, read:
    - `AGENTS.md`, `CONTRIBUTING.md`, `docs/handoff.md`, `FEATURES.md`;
    - `docs/operations/deployment.md`, `docs/legal/`, `docs/product/photos.md`;
    - `.agents/tasks/archive/athlete-demo/DEMO_SCRIPT.md`;
    - this document.

    Check the work log at the end and continue from the first block that is not closed.

2. **Branches.** Start from an up-to-date `main` (`/cobros-firmas` is finished and merged). Create the branch `feat/beta-launch` in the platform and in every submodule that changes, and work there.
3. **Authorization.** On December 17 the owner authorized in writing **commit, push, pull request and merge** into `main`/`master` for this work. Conditions:
    - Before the first merge, create and push the tag `pre-beta-launch` in every repo you merge.
    - Merge with a merge commit (no squash), block by block, and only when verification is green: submodules first, then the platform with the updated references.
    - Never `push --force`, `reset --hard` or `clean`.
4. **Production deploys are manual promotions, not automatic on every push.** That way merges into `main` never change the live demo by surprise.
    - Promote only after the smoke test in block I passes.
    - **The last promotion before the Saturday, December 19 demo must happen by Friday the 18th at 18:00 (Lima time).** Do not promote anything from Friday 18:00 until Sunday the 20th unless the owner asks in chat.
5. **All rules in `AGENTS.md` still apply.** In particular:
    - migrations are non-destructive and registered;
    - shared rules live in `@runkay/rules` with tests;
    - components and tokens come from the Design System;
    - Swagger and `FEATURES.md` stay up to date;
    - secrets go only in environment variables.
6. **Do not sign up for accounts or accept terms on the owner's behalf.** The owner creates the accounts in block A and gives you the values. If a value is missing, prepare everything else, log exactly what is missing, and continue with the next block.
7. **Photos and personal data:**
    - **Never commit Perú Trail Series photos, logos or any real person's data to Git.** The platform repo is public.
    - **Never download photos from social networks** (Instagram, Facebook, TikTok, YouTube), nor from any website.
    - Photos come only from the folder the owner fills (block D).
    - Payment screenshots, documents and phone numbers never go to logs.
8. **Verification before every merge:**
    - `npm run verify`;
    - backend e2e against a throwaway database;
    - `npm run db:check`;
    - `npm run test:stories`;
    - a browser check at **390 px and 1440 px**, with screenshots in `.agents/tasks/archive/beta-launch/screenshots/` (outside Git);
    - `/code-review` of what changed.
9. **After each block**, update `FEATURES.md`, `docs/handoff.md`, `docs/project-status.md`, `docs/operations/deployment.md` and the work log.

## 1. Owner's decisions (December 17)

| Topic             | Decision                                                                                                                                                                                        |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Name              | The product stays **Runkay** for now. It will be renamed later, so keep the brand name in one config value where practical.                                                                     |
| Where             | **Private beta for demos** on a Vercel domain (`*.vercel.app`), not a personal domain.                                                                                                          |
| Content           | **All Perú Trail Series events held in 2026, with all their photos.** The owner states he has Perú Trail Series' permission to publish them in this beta.                                       |
| Watermark         | The photos carry a watermark with the **Perú Trail Series** credit (block E).                                                                                                                   |
| Profiles to cover | Organizer; photographer; athlete; athlete who is also a parent of runners; parent who does not run but has children who run.                                                                    |
| Features to cover | Photo search (bib and selfie), bibs, kit pickup, **WhatsApp notices**, payments by Yape (QR, screenshot reading, organizer confirmation), and document signing once `/cobros-firmas` merges it. |
| Costs             | Runkay pays WhatsApp and Rekognition, always under the caps in `/cobros-firmas` and in this document.                                                                                           |

## 2. Facts about Perú Trail Series (checked on perutrailseries.pe, December 17)

The 2026 calendar year has four events:

| Event                     | Date         | Season             | Distances (from the site)  | Notes                                         |
| ------------------------- | ------------ | ------------------ | -------------------------- | --------------------------------------------- |
| Calango Infernal          | Jan 17, 2026 | 2025-2026, stage 2 | check on the site          | Past                                          |
| Asia Trail                | Mar 14, 2026 | 2025-2026, stage 3 | check on the site          | Past                                          |
| Paracas Trail, Gran Final | Apr 24, 2026 | 2025-2026, final   | check on the site          | Past, Reserva Nacional de Paracas             |
| Pachacamac Trail          | Nov 15, 2026 | 2026-2027, stage 1 | 2K kids, 8K, 14K, 24K, 32K | Past, Santuario de Amancay (Lurín–Pachacamac) |

Other facts:

- The site credits the photos to **ProFocus**, but it has **no photo galleries or links**.
- Every event has a **2K kids** race. Under the current rules, that blocks selfie search for these events (see decision B1 in section L).
- The 2026-2027 season continues with Calango Infernal (Jan 17, 2027), Asia Trail (Mar 14, 2027) and Paracas Trail (Apr 24, 2027). They are not part of "2026 events"; block F uses them only if the owner approves (decision B4).

---

## A. Owner's setup checklist (write it, do not do it)

Write `docs/operations/beta-owner-setup.md` in English, with one short section per service: what to create, which free plan or price, and exactly which values to hand to the agent in a local `.env.beta` that is never committed. Defaults, cheapest first:

| Piece            | Default                                                                        | Notes                                                                                                                                                              |
| ---------------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Web              | **Vercel**, `runkay-beta.vercel.app` or similar                                | The Hobby plan is for non-commercial use. Fine for a private demo; switch to Pro before any public or paid use.                                                    |
| API              | **Render** web service from `runkay-backend/Dockerfile` (or Railway or Fly.io) | Free instances sleep and have little memory. The photo worker and OCR need a small paid instance. Document the plan and its monthly price.                         |
| Database         | **Neon** PostgreSQL 16, free plan                                              | Separate `beta` database. Daily backup script as in `docs/operations/deployment.md`.                                                                               |
| Files and photos | **Cloudflare R2** (S3-compatible, `S3_ENDPOINT`), private bucket               | Estimate size from the number of photos; R2 has no download fees.                                                                                                  |
| Email            | **A dedicated Gmail account with an app password over SMTP**                   | Without our own domain, providers such as Resend only deliver to the owner. Gmail has a daily sending limit: document it. Switch to Resend when there is a domain. |
| WhatsApp         | **Meta WhatsApp Cloud API test number**                                        | It is free and sends to up to 5 verified recipient numbers, which is enough for the demo. The verified business and real number come later (see `/cobros-firmas`). |
| Rekognition      | AWS account with new-account credits and a **budget alert**                    | Only if decision B1 allows selfie search; bib reading also uses it (decision B2).                                                                                  |

## B. Deploy pipeline and the private beta gate

### B1. Deploy config

- Add the deploy config for the chosen hosts (for example `vercel.json` in web and `render.yaml` in the platform), with no secrets.
- Set `NEXT_PUBLIC_API_URL`, `RUNKAY_SITE_URL`, `RUNKAY_ALLOWED_ORIGINS` and the rest from `docs/operations/deployment.md`.
- Migrations run on API start as today.
- `/api/health` and `/health` must be green.

### B2. Beta gate

**Nothing is visible without it.**

- Add `RUNKAY_BETA_ACCESS_CODE`, required when `RUNKAY_BETA_MODE=true`.
- Every web route, including public pages, photos and `/verificar`, first asks for the code once per browser. The code is checked on the server and stored as an httpOnly, signed cookie valid for 30 days.
- The API enforces the same for unauthenticated public endpoints, through the web proxy key.
- With the gate on:
    - `robots.txt` disallows everything and every page sends `noindex`;
    - the page reads «Beta privada de Runkay. Ingresa el código que te compartimos.»;
    - Runkay's logo is shown, never a Perú Trail Series logo;
    - there is a rate limit of 10 tries per IP per 10 minutes.
- Tests: gate on and off, wrong code, cookie tampering, and the API rejecting ungated calls.

### B3. Beta banner

A thin banner on every page: «Versión beta de demostración. Los datos pueden cambiar.» It is driven by `RUNKAY_BETA_MODE`.

### B4. Production safety

- `NODE_ENV=production`, the real providers (SMTP, Meta, S3/R2) and no `simulated` payment adapter.
- `seed:demo` must never run against the beta database. Block F has its own idempotent beta seed.

## C. Perú Trail Series organizer and events (import)

1. **Import script.** Write a `scripts/beta/import-peru-trail-series` script (backend, TypeScript, idempotent, dry-run by default, `--apply` to write).
    - It reads the **public event pages** on perutrailseries.pe: the home calendar, each `/producto/...` page, the reglamento and the deslinde.
    - It saves a JSON snapshot in `imports/peru-trail-series/events.json` (gitignored).
    - It caches the HTML in `imports/peru-trail-series/cache/` (gitignored) so it does not hit the site repeatedly. It identifies itself with a clear user agent and waits at least 2 seconds between requests.
    - It never logs in or submits forms.
2. **Organizer.** Create or update the organizer **«Perú Trail Series»** with its public data from the site: name, description, city, website, WhatsApp, and Instagram, Facebook, YouTube and TikTok links.
    - The **logo** is uploaded only if the owner put it in `imports/peru-trail-series/logo.png`; do not download it.
    - The organizer account gets an email from `.env.beta` (`BETA_PTS_ORGANIZER_EMAIL`). By default it is the owner's, so he can demo the organizer side.
    - Payment data (Yape number, holder, QR) comes from `.env.beta` and the owner's local files. **Never use Perú Trail Series' real Yape** (see decision B4).
3. **Events.** Create the **four 2026 events** from section 2, **published and in the past**. Each one gets:
    - its real date, place, description and image (only if the owner supplied it);
    - its modalities with distances and categories as listed on the site, the **2K kids** one with the right age range and marked as including minors;
    - its prices, if the site shows them;
    - its policies (reglamento and deslinde summarized; link to the original pages).

    Mark them in the description as «Evento realizado» with a link to perutrailseries.pe.

4. **Re-runs.** Running the import twice never duplicates anything: match by a stable source key stored on the event, added in a non-destructive migration.
5. **Do not import real people.** No participants, results or standings unless the owner approves decision B3.

## D. Photos from the owner's folder

1. **Source folder.** The owner puts the originals (from Perú Trail Series or ProFocus, outside of social networks) in `imports/peru-trail-series/photos/<event-slug>/` (gitignored). An optional `credits.json` per event names the photographer for the credit line.
    - If the folder is empty, write `imports/peru-trail-series/README.md` (this file _is_ committed, without photos) explaining the expected layout. Log it as pending and continue with block E.
2. **Photographer account.** Create one photographer account per photo source, by default **«Fotografía oficial Perú Trail Series»**. If `credits.json` names the studio and the owner approved decision B5, use that name instead.
    - **Leave the photographer's Yape empty, so imported albums cannot be sold** (see decision B6). The gallery shows «Pronto podrás comprar estas fotos».
    - Albums are published and selfie search follows decision B1.
3. **Bulk import CLI.** Write `scripts/beta/import-album-photos <event-slug>`. It goes through the **same use cases as the upload screen**: content checks, EXIF rotation, GPS removal, preview and thumbnail, and queue.
    - It never writes to storage directly.
    - It is resumable: it skips photos already imported, using a source-file hash.
    - It shows progress and a final count of done, skipped and failed.
    - Batch size and concurrency must fit the API instance memory; document them.
4. **Bibs.** After processing, the bib reader suggests bibs (decision B2). Add a **«Confirmar sugerencias con confianza alta»** action for the photographer (and a CLI flag for the import). It confirms only suggestions at or above `RUNKAY_BIB_AUTOCONFIRM_CONFIDENCE`, default 0.95, with a rule and test in `@runkay/rules`. Those suggestions become searchable; the rest stay suggested for manual review.
    - Thousands of photos cannot be confirmed one by one, so this is needed for the bib search to work.
5. **Selfie search.** It follows decision B1. While that decision is pending, keep the current rule: events with minors stay blocked. Write in the album panel why.
6. **Rekognition cap.** Check the monthly Rekognition cap from `/cobros-firmas` block F before analyzing. If the photo count exceeds it, stop at the cap, report how many are left, and continue next month or when the owner raises the cap.

## E. Watermark with the event credit

- Today the watermark is a fixed `<old domain>.pe · {photographer}`. **Runkay does not own that domain**, so it must change everywhere, including defaults and examples that use it (default admin email, comments). Use the configured site host or a neutral example.
- Make the watermark text **configurable per album**, with the default «{organizer} · Foto: {photographer}». For the imported albums it reads **«Perú Trail Series · Foto: {photographer}»**.
- Keep it diagonal and repeated, readable but not covering faces more than today. Previews and thumbnails get it; originals never do.
- Reprocess the previews of existing albums only when their watermark text changes. Do it through the queue, without touching originals.
- Tests: text per album, the default, and the original without watermark.

## F. Beta demo accounts and a ready-to-run demo path

Create an idempotent `scripts/beta/seed-beta-demo`. All people are **fictional**; only the Perú Trail Series organizer and events are real. Emails come from `.env.beta`, so the owner can receive mail and WhatsApp on his own devices.

| Account                                 | Covers                                                                                                                                               |
| --------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Organizer «Perú Trail Series» (block C) | Events, registrations, Yape QR review, kits and bibs, documents to sign, metrics, photos per event                                                   |
| Photographer (block D)                  | Albums, bulk upload, bibs, earnings at 0 %                                                                                                           |
| Adult athlete                           | Profile, registers self, pays with Yape, signs, kit QR, finds photos by bib and by selfie, passport                                                  |
| Athlete who is also a parent            | Registers self **and** two minors in one order, signs for himself and as guardian, one kit per person                                                |
| Parent who does not run                 | Registers **only** two minors, with no registration for himself and a minimal own profile, signs as guardian, sees their kit QRs, results and photos |
| Super admin                             | Beta metrics, WhatsApp and Rekognition usage and estimated cost                                                                                      |

- **Upcoming event for registration.** The four 2026 events are past, so the registration, payment, signing and kit demo needs an upcoming event. By default, create **one fictional upcoming event under a demo organizer**, clearly named «Evento de demostración», with a 2K kids modality. Its Yape is the owner's test Yape from `.env.beta`. Use a real upcoming Perú Trail Series event only if the owner approves decision B4.
- **Rewrite `.agents/tasks/archive/beta-launch/DEMO_SCRIPT.md`** (English headings; the clicks and on-screen texts in Spanish as they appear). It walks through each profile in about 15 minutes, on a phone (390 px) and a laptop.
- **e2e against a local copy of the beta setup** for each row of the table. The **parent who does not run** case is new; make sure the wizard never forces «Yo».

## G. WhatsApp notices (Meta)

Today WhatsApp is used only for sign-in codes. Add notices through the same Meta adapter:

| Notice                              | When                                               | To                                                                  |
| ----------------------------------- | -------------------------------------------------- | ------------------------------------------------------------------- |
| Registration received, how to pay   | Order created with a price                         | The account that paid                                               |
| Payment confirmed, kit QR ready     | Organizer confirms                                 | The account that paid                                               |
| Payment rejected, with reason       | Organizer rejects                                  | The account that paid                                               |
| Documents pending                   | 3 days before the event, if signatures are missing | The account that registered                                         |
| Event reminder with kit pickup info | 1 day before (reuse `ReminderWorker`)              | The account that paid, and accounts that claimed or received a spot |
| Your photos are ready               | An album of an event you ran is published          | Adults only, by registration; never about minors' faces             |

- **Templates.** Use Meta **utility** templates with Spanish text you propose in `docs/operations/whatsapp-templates.md`; the owner submits them for approval.
- **Opt-in:**
    - The profile gets the checkbox «Recibir avisos por WhatsApp», **off by default**, together with the phone number. Store consent with version and date.
    - Email and the bell keep working without it.
    - Minors never receive anything.
- **Costs and limits:**
    - Runkay pays: add `RUNKAY_WHATSAPP_NOTICE_DAILY_LIMIT`, default 200 per day, separate from the code cap.
    - Show usage and estimated cost in the super admin metrics, using `RUNKAY_WHATSAPP_NOTICE_COST_PEN`, default `0.10`, labeled as an estimate.
    - Each notice is sent once (unique key per account and notice).
    - Failures are retried at most twice and never block the action that triggered them.
- **Tests:**
    - opt-in on and off;
    - the cap;
    - idempotency;
    - the token and phone numbers never appear in logs;
    - minors excluded.

## H. Coverage audit (report, do not build)

Write `.agents/tasks/archive/beta-launch/COVERAGE.md`: a table of every profile and feature in section 1, with **works / partial / missing**, the evidence (test or screenshot) and the gap. Include the gaps already known:

- staff for kit pickup (ROL-12);
- circuits and standings (ESC-05);
- clubs (ACT-08);
- timers (ACT-07);
- the mobile app being behind.

The owner uses it to decide the next run.

## I. Smoke test before promoting

On the beta URL, with the gate code:

- `/api/health` and `/health` are green.
- Sign-in by email, Google and phone code with the Meta test number.
- The full demo script from F at 390 px.
- A WhatsApp notice arrives on a verified test number.
- An email arrives at the owner's inbox.
- Bib search finds photos in each imported event.
- The gate blocks a fresh browser.
- `robots.txt` disallows everything.

Save the screenshots, then promote.

## J. Out of scope

- A personal domain.
- Making the beta public or indexable.
- Payment gateways.
- Selling imported Perú Trail Series photos (decision B6).
- Importing real participants or results (decision B3).
- Circuits, clubs and staff roles.
- The mobile app: it only needs to keep building and passing its tests.
- Renaming the brand.

## K. Agent work log

When closing each block, record:

- date and time;
- what was merged, with its PR and merge;
- what was deployed and promoted;
- verification and screenshots;
- photo counts per event;
- assumptions and pending items.

### Block A, owner's setup checklist (2026-12-17)

- [OWNER_SETUP.md](../../../../docs/operations/beta-owner-setup.md) and the template [env-beta.example](../../../../docs/operations/env-beta.example): one section per service (Vercel Hobby, Render Standard then Starter, Neon Free, Cloudflare R2, a dedicated Gmail with an app password, Meta's test number, Rekognition with a budget alert) and exactly which values go in `.env.beta`.
- **Pending (owner):** create the accounts and `.env.beta`. On December 17 there is no `.env.beta`, so nothing can be deployed yet.

### Block B, deploy pipeline and private beta gate (2026-12-17)

- **What:** `RUNKAY_BETA_MODE` and `RUNKAY_BETA_ACCESS_CODE` (rules in `@runkay/rules` `beta.ts`, with `BRAND_NAME`); gate page `/beta` and `runkay-web/proxy.ts`; signed httpOnly cookie for 30 days; `POST /api/beta-access` (10 tries per IP every 10 minutes); the API refuses every call without the web's proxy key except `/api/health`; images through `/media/...`; `robots.txt` disallows everything and `noindex` everywhere; banner on every page; `render.yaml`, `runkay-web/vercel.json`, `scripts/beta/` (deploy, smoke test, screenshots, promotion with the demo freeze); `seed:demo` refuses the beta.
- **Verification:** `npm run verify` 14/14 (rules 230, backend 447, web 275, mobile 574); backend e2e 83/83 in 26 suites on a throwaway database (new `test/beta-gate.e2e-spec.ts`: gate on and off, wrong code, case, limit per IP, API rejecting ungated calls); `db:check` OK; stories pass; `scripts/beta/smoke.mjs` 7/7 against a local beta (API on 4100, `next start` on 3200); screenshots at 390 and 1440 px of the gate, the home page, events and sign-in in `.agents/tasks/archive/beta-launch/screenshots/` (outside Git); `/code-review`: four findings fixed (backup step of the promotion without R2, open redirect through `volver` with a tab, a code with spaces that could never be typed, Vercel CLI folder).
- **Also fixed:** the «Saltar al contenido» skip link showed 7 px at the top of public pages.
- **Assumptions:** the web deploys with the Vercel CLI from this computer (Vercel's Git integration does not clone private submodules); Render clones them through its GitHub app. Neither was tried: there are no accounts yet.

### Block C, Perú Trail Series organizer and events (2026-12-17)

- **What:** `scripts/beta/import-peru-trail-series.sh` (platform) runs `npm run beta:import-pts` (backend, `src/scripts/beta/`): dry run by default, `--apply`, `--offline`. It reads the public pages (home, the four race pages, regulation, waiver) with the user agent `RunkayBetaImporter/1.0` and 2 s between requests, caches them in `imports/peru-trail-series/cache/`, and writes the extracted facts to `events.json` (both ignored by Git). It creates the organizer «Perú Trail Series» (account from `BETA_PTS_ORGANIZER_EMAIL`, password from `BETA_DEMO_PASSWORD` only when the account is new; an existing account keeps its role check, password, legal name and contact email), its profile (description, city Lima, website, WhatsApp, Instagram, Facebook, TikTok; YouTube in the description because the profile has no YouTube field; logo only from `logo.png`; no Yape) and the four 2026 events, published and in the past, with «Evento realizado el …», place, distances, start times and kit pickup where the page lists them, age limits from the regulation (2K Kids 5 to 13 and marked as including minors; 6–9 km from 14 and 10–14 km from 17, also marked as including minors; 20 km and up from 18), summaries of the regulation and the waiver written for Runkay (the waiver page names a person with an ID number: it is linked, never copied) and links to the original pages. Migration `AddEventSourceKey1795594000000` (nullable `events.sourceKey` with a unique index): re-runs match on it and only rewrite the fields the import owns; prices, categories, extra distances and a cancellation made in the app stay. `seed:demo` also refuses a database with imported events. Web: an event description with several paragraphs now shows the first one under the title and the rest in «Sobre el evento», with clickable links.
- **Verification:** importer specs (24: parsers, plan, cache and wait between requests, dry run, idempotency, merge of the organizer's edits, profile fields kept, distance without age band); three runs against a local beta database (dry run, apply, apply again → all `unchanged`); `npm run verify` 14/14; backend e2e 83/83; `db:check` OK; stories 899/899; screenshots `c-event`, `c-organizer`, `c-events` at 390 and 1440 px; `/code-review`: three findings fixed (profile save cleared the legal name and contact email; a re-run replaced the organizer's modalities and status; a distance without an age band counted as adults only).
- **Gaps (for COVERAGE.md):** the site shows no prices, so the modalities have none («Consultar con el organizador»); the pages of the first three races already describe their 2027 editions, so their distances come from those pages and they have no start times or kit pickup; events have no image field; the organizer profile has no YouTube field; no participants or results (decision B3).
- **Pending (owner):** `.env.beta` with `BETA_DATABASE_URL`, `BETA_PTS_ORGANIZER_EMAIL` and `BETA_DEMO_PASSWORD`, then `scripts/beta/import-peru-trail-series.sh --apply`; optionally `imports/peru-trail-series/logo.png` if Perú Trail Series hands it over.

### Block D, photos from the owner's folder (2026-12-17)

- **Folder:** `imports/peru-trail-series/photos/<event-slug>/` is **empty** on December 17: no photo was imported. The committed [README](../../../../imports/peru-trail-series/README.md) explains the layout, `credits.json` and the commands. **Pending (owner):** put the originals there and run the import per event.
- **What:** `scripts/beta/import-album-photos.sh <slug>` (platform) runs `npm run beta:import-photos` (backend, `src/scripts/beta/import-album-photos.ts` and `album-photos/`): dry run by default, `--apply`, `--confirm-high-confidence`, `--use-credits-name` (only after decision B5), `--batch` (default 20). It creates the photographer «Fotografía oficial Perú Trail Series» (`BETA_PTS_PHOTOGRAPHER_EMAIL`, no Yape: «Pronto podrás comprar estas fotos», decision B6), one album «Fotos oficiales» per event (selfie off; blocked anyway on events with minors), uploads through `PhotoUploads` and processes through `PhotoProcessing` (format check, EXIF rotation, GPS removal, preview, thumbnail, watermark, bib reading), then publishes the album. Resumable by the SHA-256 of each file (`album_photos.sourceHash`, unique per album); photos whose processing failed are retried on the next run. Memory: one batch of originals at a time (about 0.5 GB at 25 MB each) on the owner's computer; the Render API is not involved.
- **Bibs:** the reader now returns a confidence (0–1, `photo_bibs.confidence`); `RUNKAY_BIB_AUTOCONFIRM_CONFIDENCE` (default 0.95, rule and tests in `@runkay/rules` `bib-autoconfirm.ts`). «Confirmar sugerencias con confianza alta» in the album panel and `POST /api/albums/:id/bibs/confirm-high-confidence` confirm only suggestions at or above it; a photo with nothing left to review is marked reviewed.
- **Rekognition cap:** bib reading now counts against the owner's monthly image cap (`RUNKAY_FACE_MONTHLY_IMAGE_LIMIT`, 5000, shared with selfie search, as decided on December 17). At the cap the API skips the reading (the photo stays without suggestions) and the import stops, reporting how many photos wait; it checks the cap before each batch.
- **Selfie panel:** the album panel now says why selfie search is blocked on events with minors, in words for the photographer.
- **Verification:** rules 234; `npm run verify` 14/14; backend e2e 84/84 (new: confirming only high-confidence suggestions); `db:check` OK; stories 899/899; local runs with generated test images (not photos of people): dry run, apply, re-run all skipped, failed photo retried, bulk confirm leaving a 0.6 suggestion for review; screenshots `d-album-panel`, `d-gallery` at 390 and 1440 px; `/code-review`: three findings fixed (failed photos never retried, the cap checked only once, an image given back after Rekognition had billed it).
- **Photo counts per event:** 0 in all four (empty folder).

### Block E, watermark per album and no more placeholder domain (2026-12-17)

- **Merged:** [runkay-backend#28](https://github.com/jdanielarenasv/runkay-backend/pull/28) (`26b777c0`), [runkay-web#37](https://github.com/jdanielarenasv/runkay-web/pull/37) (`41803f0`), [runkay-mobile#8](https://github.com/jdanielarenasv/runkay-mobile/pull/8) (`9e8affd`; tag `pre-beta-launch` on `53279af` before it), and the platform PR of this block. Nothing deployed.
- **What:**
    - **The watermark text per album.** It is optional, up to 80 characters, and set in «Texto de la marca de agua» on the album form, whose hint says what the watermark reads today. The default is «{organizer} · Foto: {photographer}», so the imported albums read «Perú Trail Series · Foto: Fotografía oficial Perú Trail Series» with nothing to set. It stays diagonal and repeated, as before. Previews and thumbnails carry it; originals never do.
    - **Migration `AddAlbumWatermark1795596000000`.** It adds `photo_albums.watermarkText`, `photo_albums.watermarkApplied` and `album_photos.watermarkStale`, and marks every ready photo once so the previews with the old placeholder domain are redone.
    - **Redoing the previews.** The queue redoes them from the stored original when the text changes, when the organizer or photographer is renamed (checked every 5 minutes) and for photos still in the queue at the change. It holds each photo with a lease, so a failed write is retried and two workers never write the same photo.
    - **The super administrator's email.** It is `RUNKAY_ADMIN_EMAIL` (default `admin@runkay.test`; in the beta, the owner's `BETA_ADMIN_EMAIL`), and `render.yaml` has it with `sync: false`. On start, an account with the previous default admin address moved to it (that one-time move was removed in December 2026).
    - **Placeholder domain removed.** The old placeholder domain is gone from the code, the examples and the docs.
- **Verification:**
    - rules 236;
    - `npm run verify` 14/14 (backend 495, web 277, mobile 574);
    - backend e2e 84/84, extended with: default and custom text, a too-long text refused, preview and thumbnail redone, the original byte for byte the same, and the same text not redoing anything;
    - `db:check` OK;
    - stories 899/899;
    - on the local beta, the migration and then the 5-minute check redid the 5 ready previews;
    - screenshots `e-gallery` and `e-album-settings` at 390 and 1440 px;
    - `/code-review`: five findings fixed (a failed redo was lost, photos still in the queue kept the old text, renamed organizers or photographers were not redone, two workers could write the same photo, the old admin account could be taken over by whoever registers the old placeholder domain).
- **Photo counts per event:** still 0 in all four (empty folder).

### Block F, beta demo accounts and the demo event (2026-12-17)

- **Merged:** [runkay-backend#29](https://github.com/jdanielarenasv/runkay-backend/pull/29) (`b57a98df`), [runkay-web#38](https://github.com/jdanielarenasv/runkay-web/pull/38) (`38d1405`) and the platform PR of this block. Nothing deployed.
- **What:**
    - **`scripts/beta/seed-beta-demo.sh [--apply]`.** It is idempotent and a dry run by default. It reads the emails, phones, password and test Yape from `.env.beta`, creates the missing accounts (demo organizer, adult athlete, athlete-parent with two minors, parent who does not run with two minors), only checks the super admin, the Perú Trail Series organizer and the photographer, and never changes an existing account. Everyone is fictional, with `DEMO1001`–`DEMO1006` passports.
    - **«Evento de demostración».** It belongs to «Organizador de demostración», falls on the first Sunday at least 28 days ahead, and has 2K Kids (5 to 13), 5K (14 and up) and 10K (18 and up) with the owner's test Yape and a waiver to sign. An interrupted run adopts the untagged event, so a rerun never publishes a second one.
    - **The wizard never forces «Yo».** With dependents, nobody starts selected, so a parent can register only the children.
    - **Beta scripts.** None of them creates the default admin, writes to this computer's disk when the bucket keys are missing, or starts the workers.
    - **`.agents/tasks/archive/beta-launch/DEMO_SCRIPT.md`**, about 15 minutes per profile, and **`docs/operations/owner-todo.md`**, everything that depends on the owner.
- **Verification:**
    - `npm run verify` 14/14 (rules 236, backend 501, web 278, mobile 574);
    - backend e2e 86/86, with `test/beta-demo.e2e-spec.ts`: dry run, apply and rerun with no change, a role conflict refused, then each profile end to end: the adult athlete pays, is confirmed, signs and opens the kit; the athlete-parent pays 100 for three with three kits and signs three times; the parent who does not run registers only the two minors and signs twice as guardian; the organizer sees the three orders; the admin, photographer and Perú Trail Series organizer open their metrics;
    - `db:check` OK; stories 899/899;
    - on the local beta, the seed applied once and the parent who does not run opens the wizard with nobody selected (screenshots `f-parent-registration` and `f-demo-event` at 390 and 1440 px);
    - `/code-review`: five findings fixed (the scripts created the default admin, the super admin got the demo password, a dry run wrote profiles, an interrupted run could publish a second event, files could fall back to the local disk).

### Block G, WhatsApp notices (2026-12-17)

- **Merged:** [runkay-backend#30](https://github.com/jdanielarenasv/runkay-backend/pull/30) (`cf3cc7dd`), [runkay-web#39](https://github.com/jdanielarenasv/runkay-web/pull/39) (`81f9321`) and the platform PR of this block. Nothing deployed.
- **What:**
    - **Six utility notices** through the Meta adapter of the sign-in code:
        - registration received, only when the organizer has a Yape;
        - payment confirmed;
        - payment rejected, with the reason;
        - documents pending, 3 days before the event, to whoever has to sign on paid or in-review orders;
        - the reminder, only on the day before, to the payer and accounts that claimed or received a spot;
        - photos ready, to adults with their own confirmed registration, in one statement when an album is published.
    - **Texts for the owner to submit:** [whatsapp-templates.md](../../../../docs/operations/whatsapp-templates.md).
    - **Opt-in** «Recibir avisos por WhatsApp» in «Mi perfil». It is off by default, needs a phone, and stores the consent version and date. Minors never receive anything. Email and the bell are unchanged.
    - **Queue `whatsapp_notices`** (migration `CreateWhatsAppNotices1795597000000`):
        - one notice per account and occasion;
        - two retries, after 5 and 30 minutes;
        - only Meta's error code is stored, and the phone is read at send time;
        - logs carry the masked phone only;
        - it never blocks the action that caused it.
    - **Cap:** `RUNKAY_WHATSAPP_NOTICE_DAILY_LIMIT` (200), separate from the code cap. The rest wait for the next day, with one alert a day to the super admin.
    - **Cost:** `RUNKAY_WHATSAPP_NOTICE_COST_PEN` (0.10). The super admin sees today's usage and the estimate in «Servicios que paga Runkay».
- **Verification:**
    - `npm run verify` 14/14 (rules 248, backend 529, web 287, mobile 574);
    - backend e2e 94/94, with `test/whatsapp-notices.e2e-spec.ts`: opt-in on and off, the cap, idempotency, retries, no token or phone in logs, minors excluded, and the six triggers;
    - `db:check` OK; stories 903/903;
    - on the local beta, the migration ran and the profile shows the checkbox (screenshot `g-profile-whatsapp`);
    - `/code-review`: seven findings fixed:
        - a notice could go out twice;
        - publishing waited on every notice;
        - an email failure dropped the WhatsApp reminder;
        - unpaid registrations got notices;
        - documents pending went to someone who could not sign;
        - «mañana» was said on the same day;
        - «paga con Yape» was sent with no Yape.
    - Spanish comments in the new web code were also translated.
- **Not sent yet:** this needs the Meta values (OWNER_TODO item 8) and the approved templates.

### Block H, coverage audit (2026-12-17)

- [COVERAGE.md](COVERAGE.md): every profile and feature from section 1, with works / partial / missing, the evidence and the gap, plus the known gaps (staff ROL-12, circuits ESC-05, clubs ACT-08, timers ACT-07, mobile behind). Merged with the platform PR of block G.

## L. Decisions waiting for the owner

The agent uses the default until the owner answers in chat:

| #   | Decision                                                                                                           | Default until answered                                |
| --- | ------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------- |
| B1  | Selfie search on Perú Trail Series events, which include a 2K kids race                                            | Blocked, as the current rule says                     |
| B2  | Use Rekognition to read bibs on imported photos (about US$0.001 per photo, paid by Runkay, under the cap)          | On, under the cap                                     |
| B3  | Import real results or standings (real runners' names)                                                             | No                                                    |
| B4  | Use a real upcoming Perú Trail Series event (Calango Infernal 2027) with their real Yape for the registration demo | No: a fictional demo event with the owner's test Yape |
| B5  | Name the photographer (for example ProFocus) in the credit and the photographer profile                            | Generic «Fotografía oficial Perú Trail Series»        |
| B6  | Sell imported photos                                                                                               | No: view and search only                              |
