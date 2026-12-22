# Kit staff, circuits with standings, adult-only selfie search and the mobile app catch-up: instructions for autonomous execution

**Author:** the product owner (Daniel), December 19, 2026.
**For:** the Claude Code agent in VS Code, opened at the root of `runkay-platform`.
**Run with:** `/kits-circuits-mobile`.

This document **is the owner's approval** for everything it lists. He picked these four items from the gaps in `.agents/tasks/archive/beta-launch/COVERAGE.md` on December 19. If something is neither here nor in the code, do not invent it: log it as pending in the work log (section G).

**Language rule:** everything in the repository is in **English**:

- branch names and code (identifiers, comments, enum values, file names);
- commits, PR titles and descriptions;
- migrations and Swagger descriptions;
- scripts, and documents and commands for agents.

Only **text that end users see in the app** stays in **Spanish**. Quoted UI strings below are that user-facing copy.

---

## 0. How to work

1. **Read first.** Read these documents before touching code:
    - `AGENTS.md`, `CONTRIBUTING.md`, `docs/handoff.md`, `FEATURES.md`, `docs/operations/deployment.md`;
    - `.agents/tasks/archive/beta-launch/COVERAGE.md` and `docs/operations/owner-todo.md`;
    - `docs/product/` for the actors, roles and scenarios: ROL-12, ESC-05, ESC-07 and ESC-09;
    - this document.

    Check the work log at the end and continue from the first block that is not closed.

2. **Branches.** Start from an up-to-date `main`. Create one branch per block (`feat/kit-staff`, `feat/circuits`, `feat/adult-selfie`, `feat/mobile-catch-up`) in the platform and in every submodule that changes. Work straight through without asking for approval between blocks. Ask only before an irreversible and doubtful decision.
3. **Authorization.** On December 19 the owner authorized in writing **commit, push, pull request and merge** into `main`/`master` for this work, in his words: «automáticamente debe pasar a main apenas se termine el desarrollo autónomo». Conditions:
    - Before the first merge, create and push the tag `pre-kits-circuits-mobile` in every repo you merge.
    - Merge each block as soon as it is finished and its verification is green. Use a merge commit, no squash: submodules first, then the platform with the updated references.
    - If a block is not green, leave it on its branch with its pull request open, and tell the owner in chat.
    - Never `push --force`, `reset --hard` or `clean`. Do not promote anything to the online beta: promotion stays a manual step for the owner.
4. **Repo rules.** All rules in `AGENTS.md` still apply:
    - non-destructive, registered migrations;
    - shared rules in `@runkay/rules` with tests;
    - Design System components and tokens, with stories and inventory;
    - Swagger and `FEATURES.md` up to date;
    - secrets only in environment variables;
    - never real people's data or photos in Git.
5. **Verification before every merge:**
    - `npm run verify`;
    - backend e2e against a throwaway database;
    - `npm run db:check`;
    - `npm run test:stories`;
    - a browser check at **390 px and 1440 px**, with screenshots outside Git;
    - for mobile, the Android emulator and the mobile tests;
    - `/code-review` of what changed.
6. **After each block**, update:
    - `FEATURES.md`, `docs/handoff.md` and `docs/project-status.md`;
    - `.agents/tasks/archive/beta-launch/COVERAGE.md` (mark what is now covered);
    - `docs/operations/owner-todo.md` (add anything the owner must do);
    - the work log.
7. **Tell the owner in chat, right away, whenever something needs him.** Never leave a blocker only in a log.

---

## A. Kit pickup staff (ROL-12, ESC-09)

Today only the event's organizer or a super admin can open `/dashboard/eventos/{id}/kits` and mark kits as delivered. On race day the organizer needs volunteers.

### A1. Inviting staff

- In event management, add a new «Staff del evento» section. The organizer adds a person by email and gives them **only** the «Entrega de kits» permission.
    - The permission is per event, not a global role.
    - Design the model so more permissions can be added later, but build only this one.
- The person receives an email with the link «Ayudar en la entrega de kits de <evento>».
    - If they have no account, they create one and go through the welcome flow.
    - Staff never becomes an organizer, and gets no access to other events.
- **Invitations:**
    - They expire after 7 days and can be resent or cancelled.
    - The same person can be staff on several events.
    - Limit: 50 staff per event, with the rule and its test in `@runkay/rules`.
- **Revoking (ESC-09):**
    - «Quitar acceso» ends the permission immediately for future actions.
    - Deliveries already made keep the name of who made them.
- Staff access can also end automatically, a configurable number of days after the event (default 2). Add the rule and its test.

### A2. What staff can do

- A staff member sees «Entrega de kits» in their panel, with their events. They see only today's and upcoming events, plus those within the access window.
- The kit screen is the same as the organizer's, with the same minimal data:
    - name, modality, category, size, bib, status;
    - the minor warning;
    - «Falta firmar».
- **Staff never sees:**
    - document, phone, email, health data;
    - payments or the registrations list;
    - the CSV export;
    - the bulk bib tools.
- Staff **can**:
    - scan the QR or type the code;
    - mark «Kit entregado» with «Entregado a»;
    - search by name or bib.
- They **cannot** change bibs.
- **«Deshacer»** is available for 5 minutes after a delivery, only to the person who marked it or the organizer. It keeps an audit trail and never deletes the record.
- **Scanning the QR:**
    - In the browser with the phone camera: `BarcodeDetector` where available, with an open-source fallback under a permissive license (for example `jsqr`). Typing the code by hand stays available.
    - It must be comfortable at 390 px with one hand.

### A3. Organizer view

- The kits page shows who delivered each kit, and counts per staff member. The event summary shows «Kits entregados X de Y».
- Add a delivery log CSV with time, kit, staff member and «Entregado a», without personal data beyond names.

### A4. Tests

- e2e tests:
    - invite, accept, deliver, undo within and after 5 minutes;
    - revoke, then deliver refused;
    - expired invitation;
    - automatic end after the event;
    - staff from event A refused on event B;
    - staff never receives document, phone, email or health in any response.
- Browser check at 390 px of the full scan-and-deliver flow.
- Update the demo seed (`scripts/beta/seed-beta-demo`) with a fictional staff account for the demo event, and add it to `DEMO_SCRIPT.md`.

---

## B. Circuits and standings (ESC-05, ESC-07)

A circuit is a series of events with a shared ranking, like Perú Trail Series (season 2025-2026: Calango Infernal, Asia Trail, Paracas Trail as the final). Today each event stands alone.

### B1. Model

- A **circuit** belongs to an organizer. It has:
    - a name and a season label, for example «2025-2026»;
    - a description;
    - its **stages**: existing events of that same organizer, ordered, each optionally marked as «Final»;
    - a status: draft or published.
- **Categories of the standings.** Each circuit defines its **standings groups**: a distance band or modality name plus a category, for example «24K · General», «24K · Damas 30-39». Each stage maps its modalities and categories to those groups. The organizer chooses the mapping on screen, with suggestions by name.
- **Points rules** (configurable per circuit, with rules and tests in `@runkay/rules`):
    - a points table by position (default: 100, 90, 80, 72, 65, 59, 54, 50, 46, 43, then −2 per place down to a minimum of 1 for finishers);
    - the final can count double (on by default when a stage is marked «Final»);
    - optionally, only the best N stages count (default: all);
    - optionally, a minimum number of stages to appear in the final ranking (default 1);
    - ties are broken by more stage wins, then better position in the final, then the best single result.
- **What counts.** Only **official results** count (`event_results`, official), matched to a registration and to a person.
    - Community (self-declared) results never count.
    - Late official results (ESC-07) recompute the standings without deleting anything.

### B2. Linking people across stages

- A runner is the same across stages when the official results link to registrations of the same athlete profile.
- Unlinked rows (people not in Runkay) are matched by document number if present. Otherwise they appear by name with initials only, as on the public results page, and stay separate.
- **Minors** appear with initials only, as in public results.

### B3. Screens

- **Organizer:**
    - «Circuitos» in the organizer panel: create a circuit, add stages, set the mapping, review the points rules, preview the standings, publish.
    - Publishing requires at least two stages.
    - Editing the rules after publishing shows a warning and recomputes.
- **Public page `/circuitos/{id}`:**
    - name, season, stages with their date and status («Realizada», «Próxima»), and a «Ver resultados» link per stage;
    - the standings per group: position, name, club, points per stage, total, and stages counted;
    - a short «Cómo se calculan los puntos» section.
- **Event pages:** an event that is a stage shows «Fecha N de <circuito>» with a link. The organizer's public page lists their published circuits.
- **Athlete passport:** add «Circuitos» with their position and points in each circuit they ran.

### B4. Data for the demo

- In the beta import, create the circuit **«Perú Trail Series 2025-2026»** with the three 2026 stages of that season (Calango Infernal, Asia Trail, Paracas Trail as the final). Pachacamac 2026 belongs to the 2026-2027 season, and the first 2025-2026 stage is not in Runkay. Write in the circuit description that the series has more stages on perutrailseries.pe.
- **Do not import real results** (decision B3 is still "No"). Its standings stay empty with the message «Aún no hay resultados oficiales cargados».
- For a demo with numbers, the demo seed creates a **fictional** circuit for the demo organizer: «Circuito de demostración», with three fictional past events, fictional official results and the demo accounts among the runners.

### B5. Tests

- Unit tests for the points rules:
    - the table;
    - double final;
    - best N;
    - minimum stages;
    - ties.
- e2e tests:
    - create and publish;
    - mapping;
    - late results recompute;
    - minors with initials;
    - self-declared results ignored;
    - an organizer cannot add another organizer's event.
- Browser check of the public page at 390 px and 1440 px.

---

## C. Adult-only selfie search on events with a kids race

### C0. Gate

**The owner confirmed this feature on December 19**, after the explanation («ok ya entendí lo de los niños o selfie, deja la instrucción»). Build it like the other blocks, under the same rules in item 0.3.

### C1. The problem

Today any event with minors blocks selfie search completely. Every Perú Trail Series event has a 2K kids race, so nobody can find their photos with a selfie, adults included.

### C2. The change

On events with minors, an album can turn on **«Búsqueda por selfie solo para adultos»**:

- **When indexing each photo:**
    1. First detect the faces with the provider's face detection, including its age estimate (Rekognition `DetectFaces` with age range).
    2. Index **only faces whose estimated age range starts at 21 or more**. That margin is on purpose: the estimate is imprecise, so a face estimated at 18–20 is skipped.
    3. Faces below that are never indexed. Their detection data is discarded immediately and never stored.
- **Bib numbers:** photos whose confirmed bibs belong to a modality marked as including minors are not indexed at all.
- **When searching:**
    - The selfie must also show an estimated age starting at 21 or more. Otherwise the search is refused with «La búsqueda por selfie es solo para adultos».
    - The selfie is still never stored.
- **Results:** they can still include photos where a minor appears next to the adult. That is the adult's photo, and the minor's face was never indexed.
- **Notice:** the selfie notice and the album panel explain all this in plain Spanish.
- **Costs:**
    - Each photo costs one more call (detection plus indexing) and counts twice against the monthly cap (`RUNKAY_FACE_MONTHLY_IMAGE_LIMIT`). Show that in the super admin estimate.
    - Add `RUNKAY_ADULT_SELFIE_MIN_AGE` (default 21), with the rule and its test in `@runkay/rules`.
- **Legal:** update the drafts in `docs/legal/selfie-search.md` and mark them «Pendiente de revisión legal». Add the item to `OWNER_TODO.md` for the lawyer: detecting minors' faces, even only to discard them, is processing of sensitive data.
- **Tests:**
    - with the fake adapter: minor faces never indexed;
    - photos with kids-race bibs skipped;
    - minor selfie refused;
    - the cap counted twice;
    - the toggle off deletes the album's face data, as today.

---

## D. Mobile app catch-up (React Native)

The demo ran in the phone's browser because the app is behind. Bring the app to parity with web for the athlete and the organizer on race day.

**Order** (merge each step on its own when green):

1. **Athlete profile and minors:**
    - profile and documents;
    - persons in their care (add a minor, guardian invitations);
    - the same rules from `@runkay/rules`.
2. **Registration:**
    - the «Quiénes» step (Yo, minors, another adult, never preselecting «Yo» when the account has minors);
    - modality and category;
    - the order summary.
3. **Yape payment:**
    - the QR and number with «Copiar»;
    - uploading the screenshot from the gallery or camera;
    - the reading result and the order status;
    - «Mis inscripciones» with statuses and reasons.
4. **Document signing:**
    - reading the PDF in the app;
    - signing with a finger;
    - the code by email;
    - «Falta firmar».
5. **Kit QR** in «Mis inscripciones», full screen, with the code under it. For **staff and organizers**, the kit pickup screen with the camera scanner (block A).
6. **Photos:**
    - event galleries;
    - bib search;
    - selfie search with the same notice and limits;
    - «Pedir que quiten esta foto».
7. **Notices:** the WhatsApp opt-in in the profile, and the in-app bell.

Rules for every step:

- **Design.** Use the existing Design System components and names (`docs/design-system/inventario.md`), with stories in the mobile Storybook. No new colors, type or components outside it.
- **Contracts.** Reuse the same API contracts as web. If one is missing, add it to the backend with Swagger and tests, and note it in HANDOFF.md.
- **Verification:**
    - `npm run lint`, `npm run typecheck`, `npm test -- --runInBand` (all stories render);
    - each step tested on the Android emulator, with screenshots;
    - iOS is verified later by the owner on macOS (add it to `OWNER_TODO.md`).
- **The beta gate does not apply to the app.** The app talks to the API with its own client, so check how the beta API's proxy key rule affects the app. If the app cannot reach the beta API, do not weaken the gate. Instead, propose the safe option in HANDOFF.md and tell the owner.

---

## E. Out of scope

- Clubs (ACT-08).
- Timers (ACT-07).
- Other staff permissions beyond kit pickup.
- Selling the imported photos (B6).
- Importing real results (B3).
- Renaming the brand.
- Promoting to the online beta.
- iOS builds.

## F. Report to the owner

At the end, a short summary in chat with:

- what was merged per block, with links to the PRs;
- verification results;
- screenshots;
- updated `COVERAGE.md`;
- the open items in `OWNER_TODO.md`.

## G. Agent work log

When closing each block, record:

- date and time;
- what was merged, with its PR and merge;
- verification and screenshots;
- assumptions and pending items.

### Block A, kit pickup staff: merged (2026-12-19, 12:00 Lima)

- **Merged:** cliffdaniel/runkay-backend#31 (merge `fc81aa19`), cliffdaniel/runkay-web#40 (merge `c284bf3e`), then cliffdaniel/runkay-platform#47 with the rules, the docs and the submodule refs. Tag `pre-kits-circuits-mobile` on the previous tips: backend `cf3cc7dd`, web `81f9321`, platform `b8b91de`.
- **Verification:** `npm run verify` (mobile tests timed out under load in the parallel run and pass alone with `--runInBand`, 574/574); backend unit 542/542 and e2e 96/96 (29 suites) on a throwaway DB; the schema matches the entities; web Vitest 291 and stories 917/917; rules 257/257; `docker compose config --quiet`; platform CI green on #47.
- **Browser (390 and 1440 px):** headless Chromium with a fake camera that shows a kit QR (a hand-written Y4M), against the branch's API and web on spare ports and a throwaway database seeded with the beta demo seed plus four confirmed registrations. Staff: «Entrega de kits» → «Entregar kits» (in-app link) → search «salazar» (only the three Salazar) → «Escanear QR con la cámara» reads Lucía's QR → «Marcar kit entregado» → «Deshacer» → deliver again. Organizer: kits page with «Voluntaria de demostración · 1 kit», delivery log CSV with the delivery, the undo and the second delivery, «Staff del evento» with invite and status badges. Invitation page signed out. Screenshots in `.agents/tasks/archive/beta-launch/screenshots/kit-staff/` (git-ignored).
- **Found and fixed during verification:** the site sent `Permissions-Policy: camera=()`, which made the scanner fail everywhere; now `camera=(self)` on every page (a per-route header does not survive in-app links). Double period after dates ending in «p. m.», and the staff status badge stretched to the column width.
- **`/code-review` (high), five findings fixed:** camera policy across in-app links; staff received the whole registrations list (now only `?q=` matches, at most 20); `BarcodeDetector` without QR support never fell back to `jsqr`; the kits page picked the staff view from the dashboard payload instead of the API's `access`; two invitations at once could pass the limit of 50 or return a 500 (the event row is now locked and a duplicate becomes a resend).
- **Assumptions (defaults, logged for the owner):**
    - «Staff never sees the registrations list» but «can search by name or bib»: staff gets no list until it searches; a search returns at most 20 matches (2+ letters of the name, or the exact bib).
    - The camera is allowed for Runkay's own origin on every page (`camera=(self)`); other origins stay blocked and the browser always asks the person.
    - The demo volunteer's email defaults to the demo organizer's email with `+staff` (same inbox); `BETA_DEMO_STAFF_EMAIL` overrides it.
    - Access ends at 23:59 Lima time on the last day of the window (event day + 2 by default).
- **Pending:** try the scanner on a real Android and iPhone (owner to-do #19). Mobile app screens for staff come in block D.

### Block C, adult-only selfie search: merged (2026-12-19, 13:10 Lima)

- **Merged:** cliffdaniel/runkay-backend#32 (merge `92ac5972`), cliffdaniel/runkay-web#41 (merge `9270f144`), then cliffdaniel/runkay-platform#48 with the rules, config, legal draft and docs.
- **Built by a subagent in a separate worktree** (`../runkay-platform-c`) in parallel with block B, to my design; reviewed and verified by me.
- **Verification:** rules 262/262; backend lint, build, unit 567/567, e2e 99/99 (29 suites) on a throwaway DB, migrations check matches; web lint, `tsc`, Vitest 292, stories 919/919; platform CI green (the e2e job failed once on `whatsapp-notices.e2e-spec.ts` › «retries a failed send at most twice», which failed again on the next run: the test marked notices due with the database clock while the queue uses the API clock, so CI clock skew left them not due; fixed in cliffdaniel/runkay-backend#33, test only).
- **Screens:** the album option and the selfie notice and refusal, at 390 and 1440 px, from the built Storybook (`.agents/tasks/archive/beta-launch/screenshots/adult-selfie/`, git-ignored). A full flow needs Rekognition keys (OWNER_TODO #9).
- **`/code-review` (high), five findings fixed with regression tests:** faces left in the Rekognition collection when saving failed; adult-only turned on in the middle of an indexing batch; registration bibs changed after indexing; a photo skipped for a wrong kids' bib never re-queued; the monthly cap with one image left.
- **Assumptions (defaults):**
    - Rekognition calls: `DetectFaces` with `AGE_RANGE`, then `IndexFaces` on an image where faces under 21 are painted over (the API cannot index chosen faces), with an immediate `DeleteFaces` for any face that still comes back under 21.
    - Turning the option on deletes the album's old face data and indexes again, adults only; turning it off on an event with minors deletes it at once.
    - A kids-race bib matches registrations in any status; selfie searches count 2 images on adult-only albums (they counted 1 before).
    - Consent version bumped to `2026-12-19`: people accept the notice again.
- **Pending:** lawyer review (OWNER_TODO #21); Rekognition keys to try it for real (#9); `modalitiesIncludeMinors` ignores a modality's minimum age (only its checkbox and category words), noted for a later change; tiny window where `clear()` and a worker could leave orphan faces until the next clear.

### Block B, circuits and standings: merged (2026-12-19)

- **Merged:** cliffdaniel/runkay-backend#34 (merge `b1795c82`), cliffdaniel/runkay-web#42 (merge `16c39613`), then cliffdaniel/runkay-platform#49.
- **Built by a subagent** in the main checkout to my brief, in parallel with block C; reviewed and verified by me.
- **Verification:** rules 279/279; backend lint, build, unit 572/572, e2e 101/101 (29+ suites) on a throwaway DB, migrations check matches; web lint, `tsc`, Vitest 300, stories 941/941; platform CI.
- **Browser (390 and 1440 px)** against the branch's API and web with the demo seed: public `/circuitos/{id}` of «Circuito de demostración» (stages with «Realizada» and «Final», four groups, minors with initials only, «Cómo se calculan los puntos»), the stage event showing «Fecha 2 de demostración», the organizer's list and editor, and Lucía's passport with its «Circuitos» panel. Screenshots in `.agents/tasks/archive/beta-launch/screenshots/circuits/` (git-ignored).
- **Found and fixed in the browser check:** the public circuit page and the passport panel returned 500 (server components passed table `render` functions to a client component; Storybook cannot catch it). `CircuitStandings` and `AthleteCircuitsPanel` are now client components.
- **`/code-review` (high), six findings fixed with tests:** name suggestions looked saved in the mapping (now hints with «Usar sugerencias»); saving one editor panel dropped unsaved edits in the others; a 21K modality could be suggested into «1K»; stages with a draft or cancelled event counted toward the two-stage minimum; saving groups or mappings could wipe a concurrent stage change (now one locked transaction that only updates mappings); placeholder documents («-», «0», «S/D») merged unregistered runners.
- **Assumptions (defaults):**
    - Standings are computed on read, never stored; only official, not hidden results count.
    - Within a group, places are numbered 1..n per stage by official position, then time; several modalities feeding one group are ranked by time.
    - A person is the same across stages by athlete profile, else by a real document number (6+ characters with a digit); a person who was a minor in any stage shows initials everywhere.
    - Only stages whose event is published or completed are public and count; a draft circuit returns 404.
    - `firstStageNumber`: «Perú Trail Series 2025-2026» starts at «Fecha 2» because its first stage is not in Runkay; it is published with no groups and no results.
    - A super admin can create a circuit for another organizer.
- **Pending:** groups and mapping for the real Perú Trail Series circuit when real results are approved (OWNER_TODO #22).

### Block D step 1, athlete profile and persons in care (mobile): merged (2026-12-19)

- **Merged:** tag `pre-kits-circuits-mobile` on runkay-mobile `9e8affd`; cliffdaniel/runkay-mobile#9 (merge `6da9311`), then the platform PR with the reference and these notes. No backend change.
- **Built by a subagent** to my brief; reviewed and verified by me.
- **Verification:** mobile lint, typecheck, jest `--runInBand` 27 suites / 611 tests (all stories render). Walked on the Android emulator (720×1600) against a local API with the demo seed: Lucía's profile and edits, Martín's persons in care and Valeria's page, adding and removing a minor, Martín inviting Rosa and Rosa accepting by pasted link, the welcome for a new account, «Otra disciplina» with a name. 25 screenshots in `.agents/tasks/archive/beta-launch/screenshots/mobile/step-1/` (git-ignored). Demo data restored by SQL afterwards.
- **`/code-review` (high), three findings fixed with tests:** «Tus datos» sent `birthDate: ''` and failed for adults without a birth date; a person in care who turned 18 could not save «Sus datos» (the unchanged birth date hit the minor rule); «Otra disciplina» had no name input and failed every save. Sections now send only changed fields.
- **Web has the same three bugs** (found while comparing): `profileInput` sends every text field, the minor's page always sends `birthDate`, and `SportsFields` has no name for «other». Fixed separately in runkay-web (see below).
- **Assumptions (defaults):**
    - The app has no deep links: a guardian invitation is accepted by pasting the email link («Abrir una invitación»). App Links / Universal Links are a later step (HANDOFF).
    - «Mis datos» and «Personas a mi cargo» are tabs on mobile instead of one long page.
    - The welcome shows whenever an athlete's `onboardedAt` is empty (web shows it only right after sign-up).
    - A pending guardian invitation cannot be cancelled (neither web nor the API can); «Quitar» removes an active guardian.
- **Beta gate:** the app cannot reach the beta API; safe option proposed in HANDOFF («Beta gate and the mobile app»), owner decision OWNER_TODO #24. iOS check OWNER_TODO #23.

### Web follow-up from step 1: merged (2026-12-19)

- cliffdaniel/runkay-web#43 (merge `26c8eb5`) and cliffdaniel/runkay-platform#51: web profile sections send only changed fields (adult without a birth date, person in care who turned 18; document pair together; WhatsApp notices with a changed phone) and «Otra disciplina» asks for its name. Lint, `tsc`, Vitest 320, stories 945, browser at 390 and 1440 px. `/code-review` (high): one finding (notices silently withdrawn when the phone was cleared) fixed with a test.

### Block D step 2, registration (mobile): merged (2026-12-19)

- **Merged:** cliffdaniel/runkay-mobile#10 (merge `92a981c`), then the platform PR with the reference and these notes. No backend change.
- **What:** web's five-step wizard in the app («Quiénes», «Datos», «Modalidad», «Condiciones», «Resumen»), same endpoints and payloads; «Yo» never preselected when the account has minors; free orders confirm; paid orders show the total and the organizer's Yape; «Tus inscripciones en este evento» lists pending orders above the wizard. The old short form is gone (its tests rewritten for the wizard, none deleted).
- **Verification:** mobile lint, typecheck, jest `--runInBand` 27 suites / 628 tests. Emulator: Lucía 10K, Martín with two minors (Valeria in 2K Kids, 5K and 10K refused by age), Rosa with an incomplete profile, a pending order on reopen. 20 screenshots in `.agents/tasks/archive/beta-launch/screenshots/mobile/step-2/` (git-ignored). Orders created during the walk were deleted by SQL (counts back to the seed).
- **`/code-review` (high), three findings fixed with tests:** a corrected document number was sent without its type in the order data; a quick double tap could create two orders (now a synchronous guard and a busy finish button, `Wizard` `busy` prop); reopening «Inscribirme» hid a pending order. Profile saves also send the document type and number together (found by the web review).
- **Web has the same first two issues** (order data with only the number; no immediate double-submit guard in the wizard and `CompanionForm`): fixed separately in runkay-web (see below).
- **Assumptions (defaults):**
    - Until step 3, paid orders hand over to web's «Mis inscripciones» (`siteUrl`), with the caption «Por ahora la firma, el pago con Yape y «Mis inscripciones» se abren en la web de Runkay.».
    - Mobile's Select cannot show disabled options, so ineligible modalities are listed under it with their reasons.
    - Each minor's guardian authorization sits in a card with their name.
    - «Otras personas que inscribes» (correcting a companion's data, resending the link) stays web only.

### Web follow-up from step 2: merged (2026-12-19)

- cliffdaniel/runkay-web#44 (merge `e56244a`) and cliffdaniel/runkay-platform#53: web's order sends the document pair when only one is corrected, a double click places one order (synchronous guard, `Wizard` `busy` on Web too) and `CompanionForm` saves once. Lint, `tsc`, Vitest 322, stories 949 (the new ones fail on the old code), browser at 390 and 1440 px. `/code-review` (high): no findings.

### Block D step 3, Yape payment and «Mis inscripciones» (mobile): merged (2026-12-19)

- **Merged:** cliffdaniel/runkay-mobile#11 (merge `3ec43c9`), then the platform PR with the reference, the root `package-lock.json` and these notes. No backend change.
- **What:** «Inscripciones» tab and «Mis inscripciones» screen with web's statuses and reasons; «Paga por Yape» with the private QR, number with «Copiar», holder and steps; the screenshot from the gallery or the camera with the operation number; «Pago en revisión», rejection with reason and retry, «Confirmada»; «Cancelar inscripción» and «Ceder mi cupo». The registration hands over to this screen; signing still opens web until step 4.
- **New dependency:** `@react-native-clipboard/clipboard` 1.17.2 (MIT, native; React Native's own clipboard is deprecated). The image picker was already installed. iOS `Info.plist` gained `NSCameraUsageDescription` and a broader `NSPhotoLibraryUsageDescription`.
- **Verification:** mobile lint, typecheck, jest `--runInBand` 28 suites / 655 tests. Emulator: Lucía's 10K order, QR and number copied, a fictional screenshot from the gallery (the local reader matched amount, holder and code), rejected by the organizer through the API and retried, a camera photo, confirmed. 16 screenshots in `.agents/tasks/archive/beta-launch/screenshots/mobile/step-3/` (git-ignored). Orders, the proof files and the fictional organizer QR were removed afterwards.
- **`/code-review` (high), one finding fixed with a test:** a 5xx on upload showed the API's raw English text; now the Spanish retry message.
- **Assumptions (defaults):**
    - The payer never sees the automatic reading (as on web); only the status and the rejection reason.
    - No «Descargar QR» in the app (it needs two more native modules); an app-only notice suggests copying the number or taking a screenshot.
    - The image picker needs no Android camera permission; if step 5 declares `CAMERA`, «Tomar una foto» must request it first.
    - The real demo QR in `imports/` shows a real person's name, so the walkthrough used a generated fictional QR.
- **Pending:** iOS `pod install` and a check of camera, gallery and clipboard (OWNER_TODO #23); signing in the app is step 4.

### Block D step 4, document signing (mobile): merged (2026-12-19)

- **Merged:** cliffdaniel/runkay-mobile#12 (merge `00b66f0`), then the platform PR with the reference, the root `package-lock.json`, the `@runkay/rules` change and these notes. No backend change.
- **What:** the «Firmar» screen (port of web's `DocumentSigningFlow`): the PDF (first page in the screen, every page full screen), «Leí el documento completo», who signs, «Dibujar» with a finger in a `Dialog` or «Escribir mi nombre», the email code with resend, «Firmaste…», «Documentos firmados» with «Descargar» and «Verificar» (opens web's `/verificar/<code>`); «Falta firmar» and the signed list in «Mis inscripciones». Same payload as web.
- **Rules:** `deviceSummary` reads the app's user agent `RunkayApp (Android N)` / `RunkayApp (iPhone; iOS x)` as «App de Runkay en Android / iOS» in the signature evidence (+2 assertions).
- **New dependencies:** `react-native-pdf` 7.0.5 and `react-native-blob-util` 1.2.0 (MIT, native). The finger pad needs none (`react-native-svg` plus a small PNG encoder). The library's storage permissions are capped at Android 9 (`maxSdkVersion="28"`, used only to save to «Descargas» there) and `READ_EXTERNAL_STORAGE` / `DOWNLOAD_WITHOUT_NOTIFICATION` are removed in the app manifest (checked in the merged manifest).
- **Verification:** mobile lint, typecheck, jest `--runInBand` 29 suites / 679 tests; rules 279/279. Emulator: Martín with Valeria on «Evento de demostración», «Falta firmar», the PDF, a finger signature, the email code (read from the local mail log without printing it), two signed copies, the evidence «App de Runkay en Android», downloads to «Descargas». 15 screenshots in `.agents/tasks/archive/beta-launch/screenshots/mobile/step-4/` (git-ignored). Orders, signatures, codes, signed PDFs and downloads were removed afterwards; the demo PDF was restored with the same checksum.
- **`/code-review` (high), five findings fixed:** a stroke starting on the placeholder was measured from the wrong origin; tapping the selected method cleared the signature; the PDF could not scroll inside the page on Android (now a first-page preview that opens full screen); the original PDF download handed the bearer token to the DownloadManager (now app cache plus MediaStore); iOS kept PDFs in `Documents` (now the cache).
- **Assumptions (defaults):** drawing happens in a dialog because the page scroll cut strokes on Android; texts adapted for touch («Firma aquí con el dedo»); downloads show «Guardamos el PDF en Descargas.» instead of a system notification.
- **Pending:** iOS `pod install` and a check of the PDF, the pad and downloads (OWNER_TODO #23); the Android 9 storage permission path is unit-tested only; `react-native-pdf` keeps a cached copy of the event's original PDF in the app cache.

### Block D step 5, kit QR and kit pickup (mobile): merged (2026-12-19)

- **Merged:** cliffdaniel/runkay-mobile#13 (merge `9137bed`), then the platform PR with the reference, the root `package-lock.json` and these notes. No backend change (block A's API).
- **What:** the athlete's `KitQr` in «Mis inscripciones» (full screen, same link as web; the bare code if no site URL is set); `KitDesk` with `KitScanner`, typed codes, «Kit entregado» with «Entregado a», «Deshacer» for 5 minutes, delivered-by and counts; staff search only through `?q=`; the organizer's list paged (25/50/100); «Kits» tab and «Entrega de kits» for staff, «Kits» on the organizer's event cards, «Staff del evento» (`EventStaffPanel`), staff invitations accepted by pasted link.
- **New dependencies:** `react-native-camera-kit` 18.0.1 (native, MIT, reads QR itself), `qrcode` ^1.5.4 (same as web) and `@types/qrcode`. Android declares `CAMERA` (camera hardware not required) and asks at runtime, also before «Tomar una foto» in the payment proof; iOS camera text now covers scanning.
- **Verification:** mobile lint, typecheck, jest `--runInBand` 30 suites / 722 tests. Emulator: Lucía's kit QR full screen; the organizer's kit pickup, the permission flow, «Staff del evento» and an invitation; Martín accepting a staff invitation, searching by name, delivering and undoing; «Tomar una foto» with the permission; **a real scan** with the emulator's virtual-scene camera pointed at a QR poster. 32 screenshots in `.agents/tasks/archive/beta-launch/screenshots/mobile/step-5/` (git-ignored). Orders, deliveries, the staff membership and auto-created profiles were removed afterwards; the seeded volunteer is untouched.
- **`/code-review` (high), four findings fixed with tests:** a failed staff search or lost access kept stale rows (own roster state, error and `noAccess`); overlapping lookups could show the wrong athlete's card; the camera kept running behind another screen or in the background; the organizer's list rendered every row (now paged). Web does not have the first two (each search and code is a page load); web's organizer table also renders every row (noted, not changed).
- **Assumptions (defaults):** the catalog `TabBar` tabs grow and shrink instead of `flex: 1`, so five tabs fit for athletes who are also staff; bib numbering, the CSV upload and downloads and the delivery log stay web only; no brightness or keep-awake on the QR.
- **Pending:** iOS `pod install` and a scan on an iPhone (OWNER_TODO #23); the fixes of the review round are covered by tests only (the demo event had no registrations left to page on the device).

### Block D step 6, photos (mobile): merged (2026-12-19)

- **Merged:** cliffdaniel/runkay-mobile#14 (merge `d085eb1`), then the platform PR with the reference and these notes. No backend change, no new dependency.
- **What:** «Fotos» on the event program and «Buscar mis fotos» in «Mis inscripciones»; `EventPhotosView` (albums, bib search), `AlbumGallery` (watermarked grid, paging, full screen, error with «Reintentar»), `SelfieSearchView` (web's notice and consent, adult-only notice, front camera after the permission or the gallery, the API's messages incl. `not_adult`), `PhotoRemovalForm` inside the viewer.
- **No prices or purchases in the app (default chosen, owner decision OWNER_TODO #25):** App Store 3.1.1/3.1.3 and Google Play's payments policy forbid steering to an outside purchase of digital goods. The app shows no price, no «Comprar en la web» and no «Pronto podrás comprar estas fotos»; buying, orders and downloads stay on the web. Photographer and organizer tools stay web only.
- **Verification:** mobile lint, typecheck, jest `--runInBand` 31 suites / 759 tests. Emulator with a fictional 66-photo album made by a throwaway photographer (drawn images, no people): bib search, the filtered album, full screen, a removal request, paging, the selfie notice and consent, a 422 «sin rostro» and the unavailable state. 17 screenshots in `.agents/tasks/archive/beta-launch/screenshots/mobile/step-6/` (git-ignored; 03, 04, 09, 10, 14 and 15 predate the review fixes and still show prices or the old selfie dialog). The album, its photos, bibs, face rows, searches, the removal request, the throwaway photographer and all files were removed afterwards.
- **`/code-review` (high), five findings fixed with tests:** two iOS modal-stacking problems (removal form and selfie picker launched while a modal was dismissing); a failed first page looked like an empty album; the bib keyboard was numeric-only though bibs may have letters; the outside-purchase link (above).
- **Not shown on the device:** a selfie result with photos and `not_adult` (Android 13+'s picker returns a media id instead of the file name the local fake recognizer reads); both are covered by tests and stories.

### Block D step 7, notices (mobile): merged (2026-12-19)

- **Merged:** cliffdaniel/runkay-mobile#15 (merge `143ad03`), then the platform PR with the reference, these notes and the final report. No backend change, no new dependency.
- **What:** `NotificationBell` in the dashboard's top bar for every role (unread badge, «Marcar todo como leído», each notice opens the matching app screen or the same page on Runkay's site), reloading on focus and when the app returns; «Recibir avisos por WhatsApp» under the phone in «Tus datos», never for minors, sent with every phone change.
- **Verification:** mobile lint, typecheck, jest `--runInBand` 32 suites / 776 tests. Emulator: bell with unread notices, opening one, marking all, a notice added in the background appearing on return, the opt-in on and off, the phone rule error, the organizer's empty bell. 11 screenshots in `.agents/tasks/archive/beta-launch/screenshots/mobile/step-7/` (git-ignored). Inserted notices deleted and Lucía's profile restored.
- **`/code-review` (high), two findings fixed by me with tests:** a slow load that started before «Marcar todo como leído» could bring back the unread badge (generation counter); an absolute link to another host would open as-is (now only Runkay's own site).
- **Assumptions (defaults):** the bell is on the dashboard's top bar only, not on every pushed screen's back bar; the phone rule is checked by the API so the messages are web's; small Design System changes (mobile `bell` icon, `MenuItem` labels wrap, `DropdownMenu` sheet scrolls).

## Final report: kits-circuits-mobile finished (2026-12-19)

All four blocks are merged into `main`/`master` with merge commits, submodules first. Tag `pre-kits-circuits-mobile` marks the starting point in the four repos (backend `cf3cc7dd`, web `81f9321`, mobile `9e8affd`, platform `b8b91de`).

| Block                                                          | Submodule PRs                                         | Platform PR |
| -------------------------------------------------------------- | ----------------------------------------------------- | ----------- |
| A. Kit pickup staff                                            | runkay-backend#31, runkay-web#40                      | #47         |
| C. Adult-only selfie search                                    | runkay-backend#32, #33 (e2e flake fix), runkay-web#41 | #48         |
| B. Circuits with standings                                     | runkay-backend#34, runkay-web#42                      | #49         |
| D1. Athlete profile and persons in care                        | runkay-mobile#9                                       | #50         |
| Web fix found in D1 (partial profile saves, «Otra disciplina») | runkay-web#43                                         | #51         |
| D2. Registration                                               | runkay-mobile#10                                      | #52         |
| Web fix found in D2 (document pair, double submit)             | runkay-web#44                                         | #53         |
| D3. Yape payment and «Mis inscripciones»                       | runkay-mobile#11                                      | #54         |
| D4. Document signing                                           | runkay-mobile#12                                      | #55         |
| D5. Kit QR and kit pickup                                      | runkay-mobile#13                                      | #56         |
| D6. Photos                                                     | runkay-mobile#14                                      | #57         |
| D7. Notices                                                    | runkay-mobile#15                                      | this PR     |

- **Verification:** every block passed its checks before merging (rules 279; backend unit 572 and e2e 101/101; web Vitest 322 and stories 949; mobile 32 suites / 776 tests), platform CI green on every PR, `/code-review` (high) on every PR with all findings fixed.
- **Screenshots** (git-ignored): `.agents/tasks/archive/beta-launch/screenshots/kit-staff/`, `circuits/`, `adult-selfie/`, `web-profile-fix/`, `web-registration-fix/` and `mobile/step-1/` to `step-7/`.
- **Nothing failed or was left open.**
- **Owner items opened by this run** (`docs/operations/owner-todo.md`): #19 try the kit scanner on a real phone; #20 optional `BETA_DEMO_STAFF_EMAIL`; #21 lawyer on adult-only selfie search; #22 the Perú Trail Series circuit groups when real results are approved; #23 iOS check of the mobile app on macOS (`pod install` for the new native modules); #24 decide the app's access to the beta API (proposal in HANDOFF); #25 photo purchases in the app (default: no prices or outside-purchase link).
- **Known limits of the app:** no deep links (invitations are pasted), no push notifications, iOS not built, the beta API is closed to it.
