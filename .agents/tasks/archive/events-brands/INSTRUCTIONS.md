# Featured real events, Timón's full space, brands, sponsors and featured podiums: instructions for autonomous execution

> ## Final summary (2026-12-20, written by the agent)
>
> **Every block of `/events-brands` is merged into `main`/`master`**, each after green CI, submodules first, merge commits only (tag `pre-events-brands` marks the start). Nothing was run against the beta, nothing was promoted, nobody registers in Runkay for imported events.
>
> | Block | What                                                                                        | Backend | Web | Mobile | Platform |
> | ----- | ------------------------------------------------------------------------------------------- | ------- | --- | ------ | -------- |
> | A     | Brands with their own page `/marcas/{slug}` and «Mis marcas»                                | #35     | #45 | —      | #59      |
> | B     | Sponsors per event (three tiers, logos, click counts)                                       | #36     | #46 | —      | #60      |
> | C     | Featured real events (importer, «Ver en la web oficial», credited covers, `TZ=UTC`)         | #37     | #47 | #16    | #62      |
> | D     | Timón's full space from timon.pe (nine races, official results, «club» column)              | #38     | #48 | —      | #63      |
> | E     | Featured podiums (`/eventos/{id}/podios`, adults' watermarked photos, opt-out, share image) | #39     | #49 | —      | #64      |
> | F     | Checkpoint posted in chat; continued without waiting                                        | —       | —   | —      | —        |
> | G     | Brand subdomains `{slug}.<domain>`, built and **off**                                       | —       | #50 | —      | #65      |
>
> Repos: `jdanielarenasv/runkay-backend`, `jdanielarenasv/runkay-web`, `jdanielarenasv/runkay-mobile`, `jdanielarenasv/runkay-platform` (the account `cliffdaniel` was renamed to `jdanielarenasv` during the work; old links redirect).
>
> **What failed (all fixed before merging, nothing left open):** two mobile tests timed out under parallel CI load in block C (pre-existing; `testTimeout` raised to 20 s); `/code-review` (high) found and the agent fixed 9 bugs in B, 7 in C, 2 in D, 4 in E and 1 in G, each with a regression test (details in each block's entry below). No block was left with an open PR. Open and untouched: platform PR #61 (rename Runkay → Runki), out of scope.
>
> **Timón's brand page screenshots** (git-ignored, local): `.agents/tasks/archive/beta-launch/screenshots/events-brands/D/brand-timon-1440.png` and `brand-timon-390.png`; its podiums in `…/E/timon-podiums-*.png` and `…/E/brand-latest-podiums-*.png` (taken before the «General» fix: they still show Damas/Varones, while Timón now shows one «General» because some of its results have no sex); on its subdomain in `…/G/localhost-brand-home-*.png`.
>
> **Featured events** (block C; permission granted by the owner 2026-12-19):
>
> | Event                                                  | Date                                            | State    | Official link                            | Image credit                             |
> | ------------------------------------------------------ | ----------------------------------------------- | -------- | ---------------------------------------- | ---------------------------------------- |
> | Machu Picchu Epic XCM                                  | 2027-09-15 to 09-21                             | upcoming | https://machupicchuepic.com/             | none (the site refuses downloads)        |
> | Andean Raid                                            | 2027-06-24 to 06-29                             | upcoming | https://www.andeanraid.com/              | «Foto: Stephane Vallin / Yunka Images»   |
> | Maratón Internacional Virgen de la Candelaria de Cayma | 2026-03-22                                      | past     | https://municayma.gob.pe/maraton/        | «Foto: Municipalidad Distrital de Cayma» |
> | Media Maratón «Ciudad de Arequipa»                     | 2026-08-09                                      | past     | gob.pe news (Municipalidad de Yanahuara) | none                                     |
> | Ascenso al Misti – Skyrunning                          | 2025-08-24 (2026 cancelled by rain)             | past     | no official site (press)                 | none                                     |
> | Misti Ultra Summit                                     | 2026-09-12                                      | past     | https://mistiultrasummit.com/            | «Foto: Misti Ultra Summit»               |
> | IRONMAN 70.3 Perú                                      | 2026-04-26 (2027 date not confirmed officially) | past     | https://www.ironman.com/races/im703-peru | none                                     |
> | Triatlón Huarmey                                       | 2026-03-22                                      | past     | https://triatlonhuarmey.pe/              | «Foto: Triatlón Huarmey»                 |
> | XVII Travesía Máncora – Vichayito                      | 2026-09-26                                      | past     | https://aguasabiertasperu.com/           | «Foto: Aguas Abiertas Perú»              |
> | Duatlón Cross Arequipa                                 | last found 2022-10-23                           | draft    | none                                     | none                                     |
> | Travesía Paita–Colán                                   | last confirmed 2024-04-27                       | draft    | none                                     | none                                     |
>
> Timón's races (block D; all link to `https://timon.pe/evento.php?id=<id>`, credit «Foto: Timón»): upcoming Corre frente al mar 13k (2026-12-27), Reyes Run 8k (2027-01-03), Corre A TODA COSTA 7.7KM (2027-01-17); past MIAU RUN 7K (2026-12-13), FUN RUN 8K Arequipa (2026-11-01), Miculla trail 8.8k (2026-10-25), Tierra Bendita (2026-10-17, no poster); drafts Gran carrera Dayan Jiménez 5k and Corre con Cusacani 5k (political campaigns).
>
> **Missing disciplines:** athletics on track (no open meet with a 2027 date), a second duathlon (none found), competitive fitness (no HYROX or similar in Peru; nearest Santiago de Chile, 2027-03-06).
>
> **What the owner does when back** (details in `docs/operations/owner-todo.md`): #26 and #31 run the featured and Timón imports on the beta (dry run, then `--apply`); #27 IRONMAN 2027 date; #28 the two drafts and the missing images; #29 missing disciplines; #30 re-run the Perú Trail Series import if it was ever run from Lima; #32 tell Timón its site exposes runners' ID numbers and addresses and private payment details; #33 decide on the political drafts; #34 confirm the races Timón didn't run alone; #35 start-time conflicts; #36 ask Timón for sponsors, podium photos and a gallery; #37 domain and DNS for brand subdomains (after the product name, PR #61). Also: the public 404 page is Next's default in English (no `not-found.tsx`), worth a small fix.

**Author:** the product owner (Daniel), December 19, 2026.
**For:** the Claude Code agent in VS Code.
**Run with:** `/events-brands`.

This document **joins all the pending instructions in one**. It is the owner's approval for everything it lists. If something is neither here nor in the code, do not invent it: log it as pending in the work log (section I).

**When to start:** only after `/kits-circuits-mobile` has finished. Check its work log in `.agents/tasks/archive/kits-circuits-mobile/INSTRUCTIONS.md`. If that work is still running, or a block of it is not merged, stop and tell the owner in chat. Do not run both at once.

**Language.** Everything in the repository is in English: branches, code, commits, PRs, migrations, Swagger, scripts and agent documents. Only text that end users see in the app stays in Spanish. Quoted UI strings below are that user-facing copy.

---

## 0. How to work

1. **Read first:**
    - `AGENTS.md`, `CONTRIBUTING.md`, `docs/handoff.md`, `FEATURES.md`, `docs/operations/deployment.md`;
    - `.agents/tasks/archive/beta-launch/INSTRUCTIONS.md` (block C, the Perú Trail Series importer, is the model) and `docs/operations/owner-todo.md`;
    - `docs/product/`: ACT-04 Organizer, ACT-10 Sponsor or brand, DEC-07 public data;
    - this document.
2. **Branches.** One per block, in each repo that changes (`feat/brands`, `feat/event-sponsors`, `feat/featured-events`, `feat/timon-space`, `feat/featured-podiums`, `feat/brand-subdomains`). Work straight through without asking between blocks. Ask only before an irreversible and doubtful decision.
3. **Authorization: commit, push and pull requests only.**
    - Do not merge into `main` unless the owner authorizes it in chat. If he does, record his words and the date in the work log.
    - If he authorizes it, merge block by block with green verification: tag `pre-events-brands` first, merge commit, submodules first.
    - Never `push --force`, `reset --hard` or `clean`.
    - Do not promote to the online beta unless the owner asks.
4. **Repo rules.** All rules in `AGENTS.md` apply, in particular:
    - the Design System: no colors, fonts or components outside it;
    - non-destructive migrations;
    - `@runkay/rules` with tests;
    - Swagger and `FEATURES.md`.
5. **Photos, logos and personal data.**
    - Never commit photos, logos or anyone's personal data to Git. They live only in gitignored import folders and in the beta's storage.
    - Download images only from each organizer's **official website**. Never from social networks (Instagram, Facebook, TikTok, YouTube, X), news sites, aggregators (finishers.com, running.life and similar) or image search.
    - Keep, for every file, the source URL, the date downloaded and the credit to show («Foto: <photographer>», or «Foto: <organizer>» when no photographer is named). Show it with the existing `Foto` component and photo registry.
6. **Never invent a date, a price or a result.** Write only what a source confirms, and keep the source URL.
7. **Verification before each PR:**
    - `npm run verify`;
    - backend e2e against a throwaway database;
    - `npm run db:check`;
    - `npm run test:stories`;
    - screenshots at 390 px and 1440 px;
    - `/code-review`.
8. **After each block**, update:
    - `FEATURES.md`, `docs/handoff.md`, `docs/project-status.md`;
    - `.agents/tasks/archive/beta-launch/COVERAGE.md` and `OWNER_TODO.md`;
    - the work log.
9. **Tell the owner in chat right away whenever something needs him.** Never leave a blocker only in a log.

## 1. Owner's decisions (December 19)

| Topic                 | Decision                                                                                                                                                                                                                   |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Featured events       | About **two important real events per discipline**, Arequipa first, so the beta looks alive.                                                                                                                               |
| Permission            | «ya pedí permiso de todos»: the owner states that every organizer in section C gave permission to show their events, names, photos and links in the private beta. Record `permission: granted`, by the owner, 2026-12-19.  |
| Timón Eventos Running | **Scrape everything from timon.pe** and show it in Runkay as Timón's own space. The owner wants to bring Timón onto Runkay.                                                                                                |
| Registration          | **Nobody registers in Runkay** for these imported events. They show real data and a link to the official page.                                                                                                             |
| Organizer vs. brand   | They are different: the **organizer** is the company that operates (RUC, Yape, staff, registrations, money); the **brand** is the public identity (name, logo, cover, own address). One organizer can have several brands. |
| Subdomains            | Each brand gets its own subdomain, for example `timon.<domain>`. **The domain waits for the product name decision**, so this goes last (block G) and stays off until then.                                                 |
| Sponsors              | Per event.                                                                                                                                                                                                                 |
| Podiums               | Featured podiums with photos and links to athlete profiles.                                                                                                                                                                |

---

## A. Brands with their own space

### A1. Model

- **Brands** belong to one organizer. A brand has:
    - name and a unique slug (`timon`);
    - logo, cover image, short description;
    - website and social links (rules from `@runkay/rules`);
    - an **accent** chosen from a short list of existing Design System tokens (no free colors, decision J1);
    - status (active or hidden).
- **Events and circuits** get an optional brand of the same organizer.
- **Backfill.** A non-destructive migration creates one brand per existing organizer, with its name, slug and logo, and links that organizer's events and circuits to it. Nothing visible breaks.
- **Organizer panel.** A new section «Mis marcas» to create, edit or hide brands and to choose the brand of each event and circuit.
- **Limits.** 5 brands per organizer, with the rule and its test in `@runkay/rules`. Reserved slugs: `www`, `api`, `admin`, `app`, `beta`, `mail`, `static`, `media` and similar.

### A2. Brand page `/marcas/{slug}`

- **The page shows:**
    - the brand header (logo, cover, accent, description, links);
    - its upcoming events, then its past ones;
    - its circuits;
    - its latest podiums (block E);
    - its sponsors across events (block B);
    - «Organizado por <organizer>».
- **Event pages** under a brand show a compact brand header. Share previews (Open Graph) use the brand logo.
- **A hidden brand** returns 404.

### A3. Tests

- Backfill: every organizer has one brand and nothing changes visibly.
- An organizer cannot use another organizer's brand.
- Slug uniqueness and reserved slugs.
- Hidden brand returns 404.

## B. Sponsors per event

- **Model.** An event has sponsors. Each sponsor has:
    - a name;
    - a logo (PNG, JPG or sanitized SVG, up to 512 KB; same storage rules as organizer logos);
    - an optional link (`https` only);
    - a **tier**: «Auspiciador principal», «Auspiciador oficial» or «Colaborador»;
    - an order.

    Limit: 30 per event, with the rule and its test.

- **Organizer.** An «Auspiciadores» section in event management: add, edit, reorder, remove.
- **Public:**
    - the event page shows sponsors by tier, with the principal ones larger;
    - results and podiums pages show the principal sponsors;
    - the brand page shows its recent events' sponsors, without repeats;
    - links open in a new tab with `rel="sponsored noopener"`.
- **Clicks.** Count clicks per sponsor and day, with no IP and no user. The organizer sees «Clics por auspiciador» in the event metrics.
- **Tests:**
    - create, reorder, delete;
    - limits;
    - SVG sanitization;
    - `https`-only links;
    - click counting with no personal data;
    - rendering by tier at 390 px and 1440 px.

## C. Featured real events per discipline

### C1. One importer for many organizers

Generalize the Perú Trail Series importer into `scripts/beta/import-featured-events`. It is idempotent, runs as a dry run by default and writes only with `--apply`.

**Source data.** It reads a gitignored `imports/featured-events/events.json`. The committed `imports/featured-events/README.md` and `events.example.json` explain the format.

**Each entry has:**

- organizer and brand;
- event name, discipline, city and region, venue;
- `confirmedDate`, modalities, distances, prices and categories, all as published;
- `officialUrl` and `sourceUrls`;
- `permission`, with who granted it and when;
- image files and credits.

**Organizer accounts.** Each organizer gets an account, profile and brand from public data only, with an email from `.env.beta` (default: aliases of the owner's beta address). There is no Yape and no payment data.

**Publishing rules:**

- **Next edition announced** on an official source: publish it as an **upcoming** event with that date.
- **Not announced:** publish the **most recent edition** with its real date as a **past** event («Evento realizado el …»), with the line «La próxima edición aún no tiene fecha oficial. Revisa la web del organizador.»
- **No date can be confirmed:** create a **draft** and tell the owner.
- `permission: denied` unpublishes the event (never delete).

**No registration in Runkay.** Add a per-event `externalRegistration` flag with a link:

- upcoming events show «Ver en la web oficial» instead of the registration button;
- past events show only the link;
- **the API refuses registrations** for flagged events (409 with a clear Spanish message);
- add the flag to `FEATURES.md`.

**Images.** At most one cover image and the organizer's logo per event, from the official site, with credit. With no usable image, keep the discipline artwork and log it.

**Re-runs.** Match by a stable source key. A re-run never duplicates anything and keeps edits made in the app.

### C2. The list

Bring every entry up to date from the organizer's official site first, and from reliable press only when the official site does not say. That covers the exact name, organizer, venue, distances, latest edition date and the 2027 date if announced.

| Discipline | Event                                                      | Place               | What is known (December 19)                                                                               |
| ---------- | ---------------------------------------------------------- | ------------------- | --------------------------------------------------------------------------------------------------------- |
| Running    | Maratón Internacional Virgen de la Candelaria              | Cayma, Arequipa     | Every March from Puente Chilina; 42K, 21K, 10K, 5K. 2027 date not confirmed.                              |
| Running    | Media Maratón «Ciudad de Arequipa»                         | Yanahuara, Arequipa | August, from Plaza de Yanahuara. 2027 date not confirmed.                                                 |
| Trail      | Competencia Internacional de Ascenso al Misti (Skyrunning) | Arequipa            | Club Deportivo de Andinismo de Arequipa, August. 2027 date not confirmed.                                 |
| Trail      | Misti Ultra Summit                                         | Arequipa            | Trail and skyrunning race to the Misti summit, September 2026. 2027 date not confirmed.                   |
| Triathlon  | IRONMAN 70.3 Perú                                          | Lima                | **April 25, 2027**.                                                                                       |
| Triathlon  | Triatlón Huarmey                                           | Huarmey, Áncash     | Sixth edition in 2025. 2027 date not confirmed.                                                           |
| Duathlon   | Duatlón Cross Arequipa                                     | Yanahuara, Arequipa | Municipalidad de Yanahuara and Event Sports. The last edition found is 2022: check whether it still runs. |
| Cycling    | Machu Picchu Epic XCM                                      | Cusco               | MTB stage race, September. 2027 date not confirmed.                                                       |
| Cycling    | Andean Raid                                                | Cusco               | Bikepacking race, **June 24, 2027**, by Cusco Expedition.                                                 |
| Swimming   | Travesía Máncora–Vichayito                                 | Máncora, Piura      | Open water, September (17th edition on September 26, 2026). 2027 date not confirmed.                      |
| Swimming   | Travesía de aguas abiertas Paita–Colán                     | Paita, Piura        | International open water race. 2027 date not confirmed.                                                   |
| Running    | **All nine races of Timón Eventos Running**                | Tacna and Arequipa  | See block D.                                                                                              |

**Missing disciplines.** Leave them out and tell the owner which need his input:

- athletics (track): no open event found;
- a second duathlon;
- competitive fitness: no HYROX or similar in Peru for 2027.

### C3. Home page

When «Lo más destacado» has fewer than 6 upcoming events, fill it with the most recent past real events, labeled «Realizado». Upcoming events always go first. It must never say «Aún no hay eventos publicados» while published events exist.

### C4. Tests

- Importer specs:
    - upcoming with an announced date;
    - past edition without one;
    - draft when nothing is confirmed;
    - `denied` unpublishes;
    - idempotent re-run;
    - image credit stored and shown.
- e2e: the API refuses registration on flagged events; the page shows «Ver en la web oficial» and no Runkay button.
- Home page filled with past events when there are few upcoming ones.

## D. Timón's full space (scrape everything from timon.pe)

The owner wants Timón Eventos Running to move its events onto Runkay. Show it what its space looks like with all its own content.

1. **Read every public page of timon.pe** with a clear user agent, at least 2 seconds between requests, cached in `imports/timon/cache/` (gitignored):
    - home, events, each event page;
    - bases and deslindes;
    - «Nosotros»;
    - results and each event's results;
    - podiums;
    - sponsors;
    - gallery.

    Never sign in or submit forms. Save the extracted facts in `imports/timon/timon.json` (gitignored).

2. **Organizer and brand.** Create the organizer «Timón Eventos Running» and its brand «Timón» (slug `timon`) with the public data:
    - description from «Nosotros»;
    - the cities where it operates (Tacna and Arequipa, as its events show);
    - the public email and phone from the site;
    - the logo from the site, with credit.
3. **Its nine races,** with their real dates, places, prices, categories and their own poster from the site as the cover, with credit:
    - **Upcoming:**
        - Corre A TODA COSTA 7.7KM (Jan 17, 2027, 08:30, S/ 25);
        - Reyes Run 8k (Jan 3, 2027, 08:10, in person and virtual, S/ 30);
        - Corre frente al mar 13k ciclismo y running (Dec 27, 2026, 08:00, S/ 30). The December 20 post on their channel is a free training and route reconnaissance, not the race.
    - **Past:**
        - MIAU RUN 7K Tacna (Dec 13, 2026, Calana);
        - FUN RUN 8K Arequipa (Nov 1, 2026);
        - Miculla trail internacional 8.8k Tacna (Oct 25, 2026);
        - Tierra Bendita 2026 (Oct 17, 2026, La Yarada Los Palos);
        - Gran carrera Dayan Jiménez 5k (Sep 13, 2026);
        - Corre con Cusacani 5k Tacna (Sep 5, 2026).

    Check every value on timon.pe. All nine use `externalRegistration` with a link to their timon.pe page.

4. **Bases and deslindes.** Link each event to its document on timon.pe («Bases y deslinde»). Do not copy a document that names private people with ID numbers: link it.
5. **Sponsors.** Import them from the sponsors page into each event where the site lists them (block B), with their logos from the site.
6. **Results.** Import the official results of each past race from timon.pe as official results of that event, with positions, categories and times, linked to the source.
    - The owner's permission covers this (section 1).
    - The public results rules apply: minors appear with initials only; never a document or an age.
    - Unmatched people (not in Runkay) appear as the results page shows them today.
7. **Podiums.** Timón's podiums come from those results (block E). Where timon.pe shows podium photos, use them as the podium photos for that event, with credit, for adults only.
8. **Gallery.** Import Timón's gallery photos into a photographer album per event («Fotos oficiales de Timón»), with the watermark «Timón · Foto: <photographer or Timón>»:
    - not for sale;
    - bib search where bibs can be read;
    - selfie search under the current rules for events with minors.
9. **The «Timón en Runkay» demo.** Its brand page `/marcas/timon` must look complete: header, upcoming races, past races with results and podiums, sponsors and gallery. Add screenshots at 390 px and 1440 px to the report, so the owner can show Timón.
10. **Tests:**
    - importer specs with cached fixtures written by hand, never real people's data in Git;
    - idempotent re-run;
    - minors with initials in imported results.

## E. Featured podiums with photos and athlete profiles

- **Data.** Built from **official results only**. Per modality: «General Damas» and «General Varones» top 3, then each category's top 3. Available once a modality has official results. The organizer can hide a podium until ready.
- **Page `/eventos/{id}/podios`:**
    - **Layout.** A visual podium, with 2nd, 1st and 3rd side by side and stacked on mobile. Each card shows name, time, club and position.
    - **Photo:** only for adults. The source is the event's podium photo (block D7), or an album photo with their confirmed bib, not withdrawn. Use the watermarked preview, never the original. The organizer can pick another photo or none. The athlete can hide their photo from podiums in «Mi perfil».
    - **Link to the athlete's public passport** (`/deportistas/{slug}`) only when the athlete turned it on. Otherwise the name only.
    - **Minors:** initials only, no photo, no link.
    - **Sponsors:** the principal sponsors appear under the podium.
    - **«Compartir podio»** generates an Open Graph image (1200 × 630) with the event, the modality, the three names and the brand logo, **without photos of people**.
- **Where podiums appear:**
    - a «Podios» card on the event page after the event;
    - «Últimos podios» on the brand page;
    - «Podios» in the athlete's public passport.
- **Tests:**
    - official results only;
    - ties;
    - hidden podium;
    - photo only for adults;
    - withdrawn photo removed;
    - athlete opt-out;
    - passport link only when public;
    - minors with initials;
    - Open Graph image without people.

## F. Report checkpoint

Before block G, send the owner in chat:

- what is built;
- the PRs;
- Timón's brand page screenshots;
- the featured events list with each date, upcoming or past, official link and image credit;
- the missing disciplines.

## G. Brand subdomains (last; waits for the product name)

Each brand is reachable at `{slug}.<root domain>`, for example `timon.<domain>`.

- **Routing.** Web middleware maps the host to the brand page and keeps paths working. Event and podium links inside a subdomain stay on it.
- **Variable.** `RUNKAY_BRAND_ROOT_DOMAIN`. Without it, everything works with paths (`/marcas/{slug}`).
- **Testing.** Build and test it now with a local host mapping (`timon.localhost`), and keep it **off** in the beta.
    - The product name is not decided, so there is no domain.
    - `*.vercel.app` does not allow wildcard subdomains.
- **Owner's steps.** Add them to `docs/operations/deployment.md` and `OWNER_TODO.md`:
    1. buy the domain once the name is decided;
    2. wildcard DNS record;
    3. add the domain and wildcard in Vercel;
    4. set the variable and redeploy.
- **Custom domains** (for example timon.pe pointing to its Runkay space) are out of scope. Write a short note in HANDOFF.md on how it could work later.
- **Tests:** routing with the variable on and off; reserved subdomains refused; unknown subdomain returns 404.

## H. Out of scope

- Payments or registrations for imported events.
- Payment gateways.
- Custom domains.
- Renaming the product.
- The mobile app (only keep it building and passing its tests).

## I. Agent work log

When closing each block, record:

- date and time;
- its PRs, and the merge if one was authorized;
- verification and screenshots;
- counts (events, results, photos);
- assumptions and pending items.

## J. Decisions with a default

The agent uses the default until the owner answers:

| #   | Decision            | Default                                                                                   |
| --- | ------------------- | ----------------------------------------------------------------------------------------- |
| J1  | Brand accent colors | A short list of existing Design System tokens (free colors break the Design System rule). |
| J2  | Subdomains          | Built, but off until there is a domain.                                                   |
| J3  | Podium photos       | Adults only, watermarked preview, athlete can hide it.                                    |

---

## Work log

### Start (2026-12-19)

- **Precondition:** `/kits-circuits-mobile` finished with every block merged (final report in `.agents/tasks/archive/kits-circuits-mobile/INSTRUCTIONS.md`, platform #58). PR #45 (these instructions) merged into `main` as `c459011`.
- **Merge authorization (item 0.3).** The owner wrote in chat on 2026-12-19, before traveling: «Run /events-brands from start to finish (blocks A to G), autonomously. I authorize commit, push, pull requests and merge into main/master for that work: tag pre-events-brands first, then merge each block as soon as its verification is green, submodules first, merge commits only. If a block is not green, leave its PR open, log why, and continue with the next block.» He also wrote that he will not answer while traveling: «never stop to ask; use the defaults in the instructions and log every assumption», and «Do not promote to the online beta».
- **Tag `pre-events-brands`:** backend `b1795c82`, web `e56244a`, mobile `143ad03`, platform `c459011`.
- **Order of work:** block A code first; in parallel, data-only research for C2 (official sites) and the timon.pe read for D1, written only to the git-ignored `imports/featured-events/research/` and `imports/timon/`.
- **Checkpoint F:** the owner is traveling, so the report checkpoint is posted in chat and the work continues to block G without waiting.

### Block A, brands with their own space (2026-12-19)

- **PRs:** cliffdaniel/runkay-backend#35, cliffdaniel/runkay-web#45, and the platform PR with `@runkay/rules` `brands.ts`, the references and these notes (CI run on the branch commits before merging the submodules).
- **Built by a subagent** to my brief; reviewed and verified by me.
- **What:** brands (max 5 per organizer, ~50 reserved slugs, six accents from existing tokens: `brand`, `sky`, `sun`, `coral`, `violet`, `mint`), «Mis marcas», brand select on events and circuits, public `/marcas/{slug}` (hidden → 404), compact brand header on event pages, share images with the brand logo. Migration `CreateBrands1795600000000` backfills one brand per organizer (description cut to 800 on a word boundary) and links events and circuits; `EnsureOrganizerBrand` gives importers and seeds the same first brand.
- **Verification:** rules 290; backend lint, build, unit 94 suites / 598, e2e 31 suites / 104 (alone; two 5 s timeouts happened only while stories ran in parallel), `db:check` matches; web lint, `tsc`, build, Vitest 331, stories 971; mobile 32 suites / 776 (`--runInBand`). `seed:demo` (22 organizers, 22 brands, 0 unlinked events of 122) and `beta:import-pts --offline --apply` on fresh DBs. Browser at 390 and 1440 px: screenshots in `.agents/tasks/archive/beta-launch/screenshots/events-brands/A/` (git-ignored).
- **`/code-review` (high) on backend and web, six findings fixed with tests:** generated slug collisions (now prefix lookup and retry), PATCH blocked by a long stored description, seeds and the PTS import crashing without `BrandEntity`, script paths deleting a logo a brand shares, importer events without a brand, and a stale «Ver su página» link in `BrandForm`. Follow-ups found while fixing: the PTS importer and both demo seeds now ensure the organizer's first brand.
- **Assumptions (defaults):** J1 accents as above; a hidden brand's images keep being served (for «Mis marcas»), only its page and headers disappear; with several visible brands a new event gets none until chosen; share images keep Runkay's green (they cannot read CSS tokens); events already started keep their backfilled brand.
- **Noted, not changed:** `tsc -p tsconfig.json` in `runkay-backend` reports type errors in three untouched `src/modules/photos/` specs (the backend has no `typecheck` script, so `verify` does not run it).
- **Owner:** review the reserved slugs and the six accents (`packages/rules/src/brands.ts`).

### Block B, sponsors per event (2026-12-19)

- **PRs:** cliffdaniel/runkay-backend#36, cliffdaniel/runkay-web#46, and the platform PR with `@runkay/rules` `sponsors.ts`, the root `package-lock.json` (`fast-xml-parser` 4.5.7 for the backend), the references and these notes (CI on the branch commits before merging the submodules).
- **What:** sponsors per event (max 30, three tiers, order, https links, PNG/JPEG/sanitized SVG logos ≤ 512 KB), «Auspiciadores» in event management, sponsors by tier on the event page, principal sponsors on results, the brand's sponsors on its page, click counts per sponsor and day without IP or user, «Clics por auspiciador» in the event summary. Migration `CreateEventSponsors1795601000000`.
- **Verification:** rules 307; backend unit 96 suites / 650, e2e 32 suites / 109 (alone), `db:check` matches; web Vitest 345, stories 991; mobile 776 (`--runInBand`; 5 s timeouts under parallel turbo load only, in untouched mobile code). Browser at 390 and 1440 px with six fictional sponsors (drawn logos, `example.com` links), removed afterwards: screenshots in `.agents/tasks/archive/beta-launch/screenshots/events-brands/B/` (git-ignored). The browser check found and fixed a crash when choosing a tier and a 4 px horizontal scroll at 390 px.
- **`/code-review` (high) on backend and web, nine findings fixed with tests:** symbol-only or non-Latin sponsor names collapsing on the brand page; a link without `https://` near 300 characters failing with 500; `host:port` and international hosts refused; a logo-file race (now one file per upload, per sponsor); CSS loading functions (`image-set`, `cross-fade`…) kept in SVGs; the add form wiped after a failed add; a partial edit reported as a failure; a refused logo not blocking the submit; parent updates during render.
- **Assumptions (defaults):** clicks via a beacon (the link is the sponsor's own URL, no redirect); strict allow-list sanitizer instead of DOMPurify with jsdom; logos optional (the name shows instead); sponsors only on public events; the brand page shows sponsors of the last 365 days and upcoming events, de-duplicated by name, highest tier wins, max 30; «Auspiciador oficial» preselected when adding; invisible format characters (e.g. U+202E) refused in links.

### Block C, featured real events per discipline (2026-12-20)

- **PRs:** jdanielarenasv/runkay-backend#37, jdanielarenasv/runkay-web#47, jdanielarenasv/runkay-mobile#16 (hides «Inscribirme» for flagged events), and the platform PR with the rules, `scripts/beta/import-featured-events.sh`, `imports/featured-events/README.md` and `events.example.json` (fictional values), `BETA_FEATURED_ORGANIZER_EMAIL` in `env-beta.example`, the references and these notes. (The owner's GitHub account `cliffdaniel` now shows as `jdanielarenasv`; same account, old URLs redirect.)
- **Data:** gathered from official sites first (git-ignored `imports/featured-events/research/`), turned into the git-ignored `imports/featured-events/events.json`. Read with user agent `RunkayBetaImporter/1.0`, robots.txt respected, 2 s between requests; Machu Picchu Epic answered 403 and was not worked around.
- **Featured events as published** (permission: granted by the owner, 2026-12-19):

| Event                                                      | Discipline | Date                                            | State    | Official link                                 | Image                                    |
| ---------------------------------------------------------- | ---------- | ----------------------------------------------- | -------- | --------------------------------------------- | ---------------------------------------- |
| Maratón Internacional Virgen de la Candelaria de Cayma     | Running    | 2026-03-22                                      | past     | https://municayma.gob.pe/maraton/             | «Foto: Municipalidad Distrital de Cayma» |
| Media Maratón «Ciudad de Arequipa»                         | Running    | 2026-08-09                                      | past     | gob.pe news of the Municipalidad de Yanahuara | none                                     |
| Competencia Internacional de Ascenso al Misti – Skyrunning | Trail      | 2025-08-24 (2026 cancelled by rain)             | past     | no official site (press)                      | none                                     |
| Misti Ultra Summit                                         | Trail      | 2026-09-12                                      | past     | https://mistiultrasummit.com/                 | «Foto: Misti Ultra Summit»               |
| IRONMAN 70.3 Perú                                          | Triathlon  | 2026-04-26 (2027 date not confirmed officially) | past     | https://www.ironman.com/races/im703-peru      | none                                     |
| Triatlón Huarmey                                           | Triathlon  | 2026-03-22                                      | past     | https://triatlonhuarmey.pe/                   | «Foto: Triatlón Huarmey»                 |
| Machu Picchu Epic XCM                                      | Cycling    | 2027-09-15 to 2027-09-21                        | upcoming | https://machupicchuepic.com/                  | none (site refuses downloads)            |
| Andean Raid                                                | Cycling    | 2027-06-24 04:00 to 2027-06-29                  | upcoming | https://www.andeanraid.com/                   | «Foto: Stephane Vallin / Yunka Images»   |
| XVII Travesía Máncora – Vichayito 2026                     | Swimming   | 2026-09-26 06:00                                | past     | https://aguasabiertasperu.com/                | «Foto: Aguas Abiertas Perú»              |
| Duatlón Cross Arequipa                                     | Duathlon   | last found 2022-10-23                           | draft    | none                                          | none                                     |
| Travesía de aguas abiertas Paita–Colán                     | Swimming   | last confirmed 2024-04-27                       | draft    | none                                          | none                                     |

- **Missing disciplines:** athletics on track (no open meet with a 2027 date), a second duathlon (none found), competitive fitness (no HYROX or similar in Peru; nearest Santiago de Chile, 2027-03-06). OWNER_TODO #29.
- **What:** importer `beta:import-featured` (dry run default, `--apply`, idempotent by source key, keeps app edits, denied unpublishes and drops the cover), `externalRegistration` (409 on registrations and orders; «Ver en la web oficial»), credited covers, `timeUnknown` (upcoming until the end of the Lima day), `GET /api/events/past` with server filters, home filled with «Realizado» events, and `TZ=UTC` in every backend entry point (fixes a 5 h shift for data written from a machine in Lima; the Perú Trail Series importer had it too).
- **Verification:** `npm run verify` 14/14 (rules 311, backend 99 suites / 675, web 356, mobile 777); backend e2e 33 suites / 114 alone; `db:check` matches; stories 997. Importer on the local browser DB: dry run, `--apply`, re-run unchanged (11 events, 10 organizers). Browser at 390 and 1440 px: screenshots in `.agents/tasks/archive/beta-launch/screenshots/events-brands/C/` (git-ignored). **Not run against the beta** (OWNER_TODO #26).
- **`/code-review` (high) on backend and web, seven findings fixed with tests:** events without a published time shown as past on race day; the generic «00:00 means no time» guess hiding real midnight starts (now an explicit `timeUnknown`); the 5 h timezone shift; the cover cached for a year after denial; the filtered home not filling; `completed` events left out.
- **Assumptions (defaults):** prices go in the description, not as Runkay modality prices; saved profiles and brands are never overwritten (only a missing logo is added); a new event with permission denied is not created; the logo credit is in the import report only; no RUC or legal name stored; Event Sport and Event Sports treated as one producer.
- **Owner:** OWNER_TODO #26 (run the import on the beta), #27 (IRONMAN 2027 date), #28 (drafts and missing images), #29 (missing disciplines), #30 (times written from Lima).

### Block D, Timón's full space (2026-12-20)

- **PRs:** jdanielarenasv/runkay-backend#38, jdanielarenasv/runkay-web#48 and the platform PR with `@runkay/rules` (optional «club» results column), `scripts/beta/import-timon.sh`, `BETA_TIMON_ORGANIZER_EMAIL` in `env-beta.example`, the import README, the references and these notes.
- **Data:** a polite read of timon.pe (robots.txt answers 404; user agent `RunkayBetaImporter/1.0`, 185 requests, ≥ 2 s apart), git-ignored in `imports/timon/` (`timon.json`, `README.md`, `files/`, `cache/` with ID numbers and addresses redacted). Permission: granted by the owner, 2026-12-19.
- **Races as imported** (all with «Ver en la web oficial» → `https://timon.pe/evento.php?id=<id>`; nobody registers in Runkay):

| id  | Race                                       | Date       | Start (event page)                          | Place                                   | Price as published                      | State                                          | Cover                     |
| --- | ------------------------------------------ | ---------- | ------------------------------------------- | --------------------------------------- | --------------------------------------- | ---------------------------------------------- | ------------------------- |
| 39  | Corre A TODA COSTA 7.7KM                   | 2027-01-17 | 08:27                                       | Playa Boca del Río, Tacna               | S/ 25                                   | upcoming                                       | «Foto: Timón» (cropped)   |
| 38  | Reyes Run 8k                               | 2027-01-03 | 08:10                                       | Complejo Marianitas, Hunter, Arequipa   | S/ 30; S/ 35 con biviri                 | upcoming                                       | «Foto: Timón»             |
| 37  | Corre frente al mar 13k ciclismo y running | 2026-12-27 | 08:00 cycling, 08:10 1K kids, 08:30 13K run | La Yarada Los Palos, Tacna              | S/ 30; S/ 35 con biviri; 1K niños S/ 25 | upcoming                                       | «Foto: Timón» (cropped)   |
| 34  | MIAU RUN 7K Tacna                          | 2026-12-13 | 08:00                                       | Plaza de Calana, Tacna                  | S/ 30                                   | past, results (89)                             | «Foto: Timón»             |
| 36  | FUN RUN 8K AREQUIPA                        | 2026-11-01 | 08:30                                       | Villa Ecológica, Selva Alegre, Arequipa | S/ 30; S/ 35 con bividí                 | past, results (48)                             | «Foto: Timón» (cropped)   |
| 32  | Miculla trail internacional 8.8k Tacna     | 2026-10-25 | 08:30                                       | Balneario Calientes, Pachía, Tacna      | S/ 30                                   | past, results (83)                             | «Foto: Timón» (cropped)   |
| 33  | Tierra Bendita 2026                        | 2026-10-17 | 08:00 / 08:10 / 08:20                       | Óvalo → Balneario Los Palos, Tacna      | Gratis                                  | past, no results published                     | none (discipline artwork) |
| 31  | Gran carrera Dayan Jiménez 5k              | 2026-09-13 | 07:00                                       | Tacna                                   | Gratis                                  | draft (political), not public                  | none                      |
| 30  | Corre con Cusacani 5k Tacna                | 2026-09-05 | 07:30                                       | Cusacani, Tacna                         | Gratis                                  | draft (political), not public, no results kept | none                      |

- **What:** organizer «Timón Eventos Running» and brand «Timón» (`/marcas/timon`: description from «Nosotros», cities Tacna and Arequipa, public email and WhatsApp, logo with credit, timon.pe); the featured-events importer extended for other organizers (`draftReason`, `organizerLines`, `facts`, linked `documents`, `results`, cover `keepTop`) with a Timón adapter; official results through the organizer's upload use case (minors, possible minors and unknown ages with initials and no club; «Desconocido» as «Sin nombre»); optional «club» column on results (public only next to a full name); «Resultados oficiales» on the brand page; «Club» column on the results page only when shown.
- **Not on timon.pe, so not imported:** sponsors, podium photos, gallery. The Disney «Timon» background is never used. Bases and waivers are linked, never copied.
- **Verification:** `npm run verify` 14/14 (rules 312, backend 692, web 356, mobile 777); backend e2e 33 suites / 115 (again after the review fixes); `migrate --check` matches; stories 999. Importer on the local browser DB: dry run, `--apply`, re-run unchanged. Browser at 390 and 1440 px (no horizontal scroll, no «Inscribirme», drafts 404 and absent from the brand page): screenshots in `.agents/tasks/archive/beta-launch/screenshots/events-brands/D/` (git-ignored): `brand-timon-{390,1440}`, `upcoming-race-*`, `past-race-*`, `past-race-results-*`, `draft-not-found-1440`. **Not run against the beta** (OWNER_TODO #31).
- **`/code-review` (high), two findings fixed with tests:** the club was shown next to initials of unlinked rows (could identify a minor): now only next to a linked adult's full name; results could be filed under the wrong modality (one modality took every distance; same-distance modalities took the first): now a row goes only to the single modality of its distance, others are left out and reported, and drafts keep no results.
- **Assumptions (defaults, announced in chat):** only the nine listed races; political races 31 and 30 as drafts with no results; races by other organizers under the Timón brand with «Organiza: …»; Tierra Bendita poster not used; event-page start times win (conflicts in OWNER_TODO #35); descriptions written from race facts only; payment strips cropped off four posters; rows with possible minors or unknown ages masked; result sex not stored yet.
- **Owner:** OWNER_TODO #31 (run on the beta), #32 (tell Timón about the ID-number and payment-data leaks), #33 (political drafts), #34 (races not run by Timón alone), #35 (start-time conflicts), #36 (sponsors, photos, the 17 other events).

### Block E, featured podiums (2026-12-20)

- **PRs:** jdanielarenasv/runkay-backend#39, jdanielarenasv/runkay-web#49 and the platform PR with `@runkay/rules` (`podiums.ts`, the «sexo» results column), the references and these notes.
- **What:** `/eventos/{id}/podios` (visual podium 2-1-3, stacked on mobile; name, time, club, position), General Damas/Varones (only when every result of the modality has a sex, otherwise one «General») and each category's top 3; ties by time unless official positions differ; organizer «Podios» desk (hide per modality, choose another photo or none); adults' watermarked album photo with their confirmed bib, never the original, removed if withdrawn; athlete opt-out «Ocultar mi foto en los podios» in «Mi perfil»; passport link only when public; minors and unlinked runners with initials, no photo, no link; principal sponsors under the generals; «Compartir podio» Open Graph image 1200×630 without people; «Podios» card on the event page, «Últimos podios» on the brand page, «Podios» in the passport. Result sex from the CSV («sexo») or the linked profile; the featured and Timón importers carry it (Timón: MIAU RUN 38 F / 46 M / 5 unknown, FUN RUN 16/31/1, Miculla 28/49/6, so their podiums show one «General»). Migration `AddPodiums1795605000000`.
- **Not built:** the event's own podium photo (D7): timon.pe has none. Timón's podiums show no photos.
- **Verification:** turbo lint/typecheck/test/build green (rules 319, backend 709, web 363, mobile 777); backend e2e 34 suites / 116; `db:check` matches; stories 1023. Browser at 390 and 1440 px with a fictional event (five invented athletes, an invented photographer, drawn photos; removed afterwards): screenshots in `.agents/tasks/archive/beta-launch/screenshots/events-brands/E/` (git-ignored): `fictional-podiums-*`, `fictional-event-card-*`, `timon-podiums-*` and `brand-latest-podiums-*` (taken before the «General» fix, so they still show Damas/Varones), `passport-podiums-*`, `organizer-podiums-*`, `organizer-choose-photo-1440`, `share-image-1200x630`.
- **`/code-review` (high), four findings fixed with tests:** runners without a sex dropped from the generals when only some rows had one; a profile-derived sex kept after relinking or unlinking; the importer reporting «kept» after a profile filled a sex (later source fixes ignored); podiums of a deactivated organizer still public.
- **Assumptions (J3 default and others):** photos only for adults with their own account (an adult registered by someone else can't opt out, so no photo); photos from published events, as in the gallery; withdrawn chosen photo falls back to automatic; choices kept per registration across CSV re-uploads; ties ordered by name; brand page and passport show generals without photos, up to 3 events; sponsors under the first modality's generals; share image uses the brand logo, else the organizer's.

### Checkpoint F (2026-12-20)

Posted in chat after block E: what is built, the PRs of A–E, Timón's brand page screenshots, the featured events list and the missing disciplines. Work continued to G without waiting, as the owner asked.

### Block G, brand subdomains (2026-12-20)

- **PRs:** jdanielarenasv/runkay-web#50 and the platform PR with `@runkay/rules` `brand-hosts.ts`, `.env.example`, `docker-compose.yml` (variable passed to runkay-web, empty by default), `docs/operations/deployment.md` («Brand subdomains»: owner steps and the local test), `env-beta.example` (commented out), OWNER_TODO #37, HANDOFF (contract and a note on custom domains), FEATURES and these notes. No backend change (the browser never calls the API, so CORS needs nothing).
- **What:** `proxy.ts` resolves the host before the beta gate. With `RUNKAY_BRAND_ROOT_DOMAIN` set: `{slug}.<domain>/` serves the brand page (`/marcas/{slug}` there redirects to `/`); its events, results, podiums, share images, sponsor clicks and static files stay on the subdomain; sign-in, dashboard, registration, photos, passports, circuits, catalog, legal pages and other brands go to the root domain (307; session cookies live there); `www` → root (308); reserved, malformed and nested subdomains 404; another brand's or an unknown brand's content 404. Brand context only from proxy-set headers (client copies are stripped). Global links are absolute to the root; canonical and Open Graph of the brand page point to the subdomain; production refuses a variable that is not the host of `RUNKAY_SITE_URL`. Hosts outside the domain (`*.vercel.app`) behave as if the variable were unset.
- **Verification:** turbo lint/typecheck/test/build 14/14 (rules 328, backend 709, web 390, mobile 777); stories 1023; `docker compose config --quiet` OK. Browser with `localhost` and a second `*.localhost` name as root (brand home, event, results, podiums on `timon.localhost`; unknown, `api`, `admin` and another brand's event 404; «Entrar» and `/eventos` go to the root; `www` to the root; beta gate on the subdomain), and with the variable off (unchanged). Screenshots in `.agents/tasks/archive/beta-launch/screenshots/events-brands/G/` (git-ignored).
- **`/code-review` (high), one finding fixed with a test:** on a subdomain, a transient failure of the event lookup turned results and podiums pages into 404s; now only «not found» is a 404 there (`brandAwareLookup`).
- **Assumptions:** no session shared across subdomains (public header on brand subdomains); circuits, organizers, photos and registration on the root; OG and podium images don't check the brand (harmless); local `next dev` needs `-H localhost`. **Pre-existing:** the 404 page is Next's default in English (no `not-found.tsx`).
