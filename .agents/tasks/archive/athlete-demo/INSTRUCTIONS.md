# Athlete demo: instructions for autonomous execution

**Author:** the product owner (Daniel), December 15, 2026.
**For:** the Claude Code agent in VS Code, opened at the root of `runkay-platform`.
**Goal:** a working demo of the **athlete and their relationship with events**, including **children and guardians**, ready to show on **Saturday, December 19, 2026** on the web, from a phone and from a PC.

This document **is the owner's approval** for everything it lists. The `AGENTS.md` rule that requires approval before implementing new features is satisfied for the scope of this document, and only for it. The owner's decisions are in [DECISIONS.md](DECISIONS.md) and the demo walkthrough is in [DEMO_SCRIPT.md](DEMO_SCRIPT.md). Read them before you start.

---

## 0. How to work (autonomy)

1. **Work straight through, without stopping to ask for an OK between phases.** The owner authorized commit, push, pull requests **and merge** into `main` (backend, mobile, platform) and `master` (web) for this demo.
2. **Do not ask unless it is irreversible and doubtful.** If a decision is not here or in DECISIONS.md, take the simplest and safest option, write it down in the «Agent assumptions» section of DECISIONS.md and keep going.
3. **Priorities.** Do the phases in order. Everything **P0** must be integrated into `main`/`master` before **Thursday, December 17 at night (Lima time)**. **P1** after that. **P2** only if time is left. Never leave `main`/`master` broken: if a phase does not end up green, do not integrate it and continue with the next one from the branch.
4. **All the rules** of `AGENTS.md` and `CONTRIBUTING.md` **remain in force**, with these clarifications:
    - Push and merge **are** authorized for this work. **Never** `push --force`, `reset --hard`, `clean`, or rewrite published history.
    - Versioned, non-destructive migrations, registered in `migrations.ts`; `test/migrations.e2e-spec.ts` and `npm run db:check` must pass.
    - Shared rules (ages, sizes, statuses, money) in `@runkay/rules` with tests.
    - Home v4 design and the Design System: catalog components, tokens, nothing dark, no giant capital letters. New components come with their Storybook story.
    - Texts in Spanish and inclusive: no global text is limited to one sport or one city.
    - No secrets in Git. No real personal data in the seed.
5. **Verify before every merge:** `npm run verify` from the root, backend e2e against a throwaway database, `npm run test:stories` in web, and the Playwright e2e of the demo flow (phase 8). Check every new screen in the browser at **390 px and 1440 px**.
6. **When closing each phase:** update `FEATURES.md`, `docs/handoff.md`, `docs/project-status.md` and the work log at the end of this document (section 12) with: what you did, what you verified, what is pending, links to the PRs.
7. **Mobile (React Native) is not part of this demo.** Do not modify it except what is essential for it to keep compiling and passing its tests if an API contract changes.

## 1. Phase 0 (P0): integrate what is already done

Today nothing from the beta is in `main`/`master`: there are open, stacked pull requests. The demo must start from an integrated base.

1. In each repo, run `git fetch` for all branches. Top branches of each stack:
    - `runkay-backend`: `feat/beta-fotografos`
    - `runkay-web`: `feat/beta-fotografos`
    - `runkay-mobile`: `feat/beta-legal-despliegue-metricas`
    - `runkay-platform`: `feat/demo-deportista` (this branch; it starts from `feat/beta-fotografos` and adds these instructions)
2. Check with `git merge-base --is-ancestor` that every open PR branch (Design System, home v4, social networks, demo catalog, organizer, legal, photographers) is contained in the top branch. If any is not, integrate it into the top one first and resolve conflicts. If an open PR became obsolete or contradicts what is integrated, do not force it: write it down in the work log.
3. Before the first merge, create the tag `pre-demo-deportista` in each repo on the current `main`/`master` and push it (it lets you go back).
4. Run the full verification on the top branch. If it passes, integrate it into `main`/`master` with a **merge commit** (no squash) so GitHub closes the PRs as merged. Order: backend, web, mobile and finally the platform with the submodule references updated.
5. Create `feat/demo-deportista` in each submodule from the already integrated `main`/`master`. Everything that follows goes there.

## 2. Phase 1 (P0): athlete profile (ROL-01)

Today the athlete only has «Mi cuenta» with name, email and password. Build their full profile.

1. **`AthleteProfile` entity** (one per athlete person, whether account holder or minor in care; see phase 2), with sections:
    - **Basics and document:** first names, last names, document type and number (DNI, CE, passport; rules in `@runkay/rules`), date of birth, sex (female, male, prefer not to say; for categories), mobile phone, region, province and district of Peru (fixed list in `@runkay/rules`), country if not resident in Peru.
    - **Sports:** disciplines they practice (the vision's catalog: running and track and field, trail, cycling, swimming, multisport, competitive fitness, recreation; open list), level per discipline (beginner, intermediate, advanced, elite), club or team (free text for now: clubs as an entity are not part of the demo), personal bests (discipline, distance, time, date, optional event, optional link).
    - **Kit:** shirt size (XS to XXL, plus children's sizes 4, 6, 8, 10, 12, 14), optional shoe size.
    - **Emergency:** name, relationship and mobile phone of the emergency contact (required to register).
    - **Health (optional and sensitive):** blood type, allergies, relevant medical conditions, medications, health insurance. See the privacy rules in section 10.
    - **Privacy:** public passport yes or no (adults only; see phase 7).
2. **Welcome after sign-up:** after creating the account as an athlete, a short 3-step wizard (you, your sports, your emergency contact), with «complete later». At the end it offers «Do you register your children? Add the people in your care».
3. **«Mi perfil» screen** (`/dashboard/perfil`) with the editable sections, a profile-completeness indicator and notices about what is missing to register.
4. **The profile prefills the registration** (phase 3). What the person changes while registering can be saved to their profile with a checkbox.
5. API documented in Swagger, use cases with tests, migration.
6. Accounts that already exist and signed in with social networks: the profile starts empty and is completed in the wizard.

## 3. Phase 2 (P0): guardians and athletes in care (ACT-03, ROL-02, ESC-08, DEC-06)

Owner's decision: **a person under 18 has no account of their own.** An adult guardian manages them inside their account.

1. In «Mi perfil», section **«Personas a mi cargo»**: add, edit and remove minors. Each minor has their `AthleteProfile` (same fields as an adult, no email or password).
2. **Guardian–minor relationship** with: type (mother, father, legal guardian, other authorized guardian), date and version of the consent. When adding a minor, the adult checks a required statement: that they are the minor's father, mother or legal guardian, or have their authorization, and that they accept the processing of the minor's data under the privacy policy (versioned text, like the consent of Block D1).
3. **Rules** (in `@runkay/rules`, with tests):
    - Only someone under 18 according to their date of birth can be added as a minor.
    - A minor can have more than one guardian: the main guardian invites another adult by email (reuse the invitation pattern). Each guardian sees and manages the minor; only the main guardian can remove another guardian.
    - The same document cannot be registered twice as a minor: if it already exists, the current guardian is asked to invite.
    - When the minor turns 18, the guardian sees a notice «ya puede tener su cuenta» and a button to send them an invitation that transfers their profile and history to them. The guardian stops seeing their private data once it is accepted. (P1)
4. **What never happens with a minor:** a public profile or passport, appearing with their full name in public lists (results or registrants), photo search by selfie (already blocked on events with minors; keep it), receiving direct emails.
5. E2e test: a guardian with two children (9 and 15 years old) adds them, registers them and sees their registrations; another adult sees nothing about those minors.

## 4. Phase 3 (P0): register yourself and register others

Today registration is for one person, with hand-typed data and a `userId` equal to the account.

1. **Who takes part vs. who pays.** Change the model to separate:
    - `participantProfileId`: the `AthleteProfile` of whoever runs, swims or cycles;
    - `registeredByUserId`: the account that made the registration and pays.
      Non-destructive migration: existing registrations are converted by creating the holder's profile from the stored data. Keep the «one active registration per person and modality» index, now per participant.
2. **New flow** from `/eventos/{id}` → «Inscribirme»:
    1. Choose participants, with checkboxes: «Yo», each minor in care, and «Otra persona» (adult; see phase 3b).
    2. Per participant, choose a modality. Show only the modalities and categories that admit their age and sex **on the day of the event**.
    3. Review the data prefilled from the profile (editable) and fill in what is missing.
    4. Accept the event's conditions and, for each minor, the **guardian's authorization** for them to take part (the organizer's text or a default one, versioned).
    5. Summary with total in soles and payment (phase 4).
3. **Age restrictions on the event:** add to each modality (and to each category if the event has them) an optional minimum and maximum age, calculated on the day of the event, and the «admits minors» flag. The organizer edits them in their form. Validate in the backend and in the web with the same rule from `@runkay/rules`.
4. Everything in a single **registration order** (`RegistrationOrder`) with several registrations and one total. Spots are deducted with the same concurrency protection that already exists; if a spot runs out in the middle of the flow, the person is told and that participant can be removed.
5. Free: confirmed instantly. With a price: pending until the payment is confirmed.

### Phase 3b (P1): register another adult (ESC-08)

1. Under «Otra persona», enter name, document, date of birth, email and mobile phone. They must be 18 or older (if not, offer to add them as a minor in care).
2. Their `AthleteProfile` is created without an account and a single-use link is sent to them to **claim** their registration: they create their account (or sign in with theirs, if the email already exists) and the profile and registration become theirs, with their history.
3. Before they claim it, whoever paid sees their data to correct it; afterwards, only name, modality and payment status.
4. Until phase 3b is ready, the «Otra persona» option is not shown.

## 5. Phase 4 (P0): direct Yape payment and screenshot

Owner's decision: in the demo, payment is made by Yape directly to the organizer, with no payment gateway.

1. After creating the order, show the organizer's Yape (number, holder, instructions that already exist in their profile), the exact amount and a button to copy the number.
2. The athlete **uploads the screenshot** of the payment (JPEG, PNG or WebP, maximum 5 MB, through `FileStorage`, private) and optionally writes the operation number. The order moves to «payment under review».
3. The organizer sees the screenshots in their registrants dashboard, grouped by order, and **confirms or rejects** with a reason. On confirm, all the registrations in the order become confirmed; on reject, the athlete can upload another screenshot.
4. Email notices (`MailSender` port; in development they are written to the log) when the order is created, confirmed and rejected.
5. Only the event's organizer, the super admin and whoever paid can see the screenshot. It is never public.

## 6. Phase 5 (P0 where marked; P1 the rest): my registrations, kit and discover

1. **My registrations** (`/dashboard/inscripciones`), per participant (me and each minor), with: event, modality, date, payment status, bib if already assigned, and actions. (P0)
2. **QR code for the kit** per confirmed registration: it contains only an opaque, random token, never personal data. Large screen ready to show on the phone. (P0)
3. **Kit pickup (ROL-12):** organizer page `/dashboard/eventos/{id}/kits` where they type the code or open the QR's URL, see name, modality, size and bib, and mark «kit entregado» (with who and when). It shows only that minimum data. (P1)
4. **Bib:** the organizer assigns bibs in bulk (automatic numbering per modality or by importing a CSV) or one by one. The bib shows in My registrations and connects to the existing photo search by bib. (P1)
5. **Add to calendar:** an `.ics` file per registration. (P0)
6. **Cancel:** the organizer defines whether cancelling is allowed and until what date. The athlete cancels from My registrations; the spot is released. Refunds are handled outside the platform: the organizer's refund text is shown. (P1)
7. **Transfer the spot** to another person, if the organizer allows it and until their deadline. (P2)
8. **Discover events** in `/eventos` (already exists): add «near me» by the profile's region (do not use GPS), «for my children» (events that admit minors) and sorting by date. (P0)
9. **Save events** with a heart and a «Guardados» list in the dashboard. (P0)
10. **Reminders:** an email 7 days and 1 day before the event to whoever paid, with each participant's details, and in-platform notices (a bell with a list). Scheduled job like the existing ones. (P1)

## 7. Phase 6 (P1): results

1. **Official:** the organizer uploads a results CSV per modality (bib or document, time, overall position, position per category). They are linked to the registration by bib or document; whatever is not linked stays in a list to resolve by hand. Source «oficial».
2. **Self-reported (V-04, ESC-06):** if the event has no official results, the athlete (or the guardian for their minor) records their time with evidence: a Strava or Garmin link or a GPX/FIT file. Source «autodeclarado», always marked **unofficial**. The organizer can hide a self-reported result that is obviously false.
3. **Late results (ESC-07):** if official ones arrive later, they are linked without deleting the self-reported one; both are shown with their source and the official one takes precedence.
4. **Public results page** of the event: official results and, separately, the community ranking (V-05) with the warning that it is only among those who contributed a time and is not an official position. **Minors with initials** and no link to a profile.
5. Do not integrate the Strava or Garmin APIs to read activities: the link or the file is enough. Sign-in with those providers already exists and is not touched.

## 8. Phase 7 (P1): sports passport and photos

1. **Passport** (`/dashboard/pasaporte` and one for each minor inside the guardian's account): events they took part in, results with their source, personal bests, disciplines, purchased photos and simple calculated **achievements** (first event, 3 different disciplines, 5 events, first half marathon, personal best improvement, etc.; defined in `@runkay/rules`).
2. **Optional public passport, adults only** (`/deportistas/{slug}`): name, disciplines, club, history and achievements. Never document, exact age, mobile phone, health, minors in care or precise location. Off by default.
3. **My photos:** from each registration with a bib, a «Buscar mis fotos» button that opens the event's gallery filtered by that bib. Purchased photos appear in the passport. A minor's photos are seen only by their guardian.

## 9. Phase 8 (P0): demo data, script and flow test

1. **Demo seed** (extend the existing one; everything marked as demo, no real people's data):
    - **Lucía Quispe**, 29, Arequipa, running and swimming, complete profile with health, public passport.
    - **Carlos Mendoza**, guardian, Lima, cycling, with **two children in care**: Mateo (9) and Valeria (15).
    - **Rosa Huamán**, 52, Cusco, hiking and trail, half-completed profile (to show the wizard).
    - Events from the demo organizers: one upcoming with adult modalities and a **children's race** with age categories, one free, one with spots almost full, and one **past** with official results loaded and another past one **without** timing (with self-reported results).
    - Registrations in every status (pending with screenshot under review, confirmed, cancelled), assigned bibs and one kit picked up.
    - If a demo album with allowed photos exists in `public/fotos-dev/` (local only), link it to the past event. Respect the repo's photo rule: no unregistered photos outside localhost.
2. **Single command `npm run demo`** from the root: starts PostgreSQL, backend and web, runs migrations and the demo seed, and prints the demo accounts and passwords in the console. Document in DEMO_SCRIPT.md how to open it **from a phone on the same Wi-Fi network** (web listening on `0.0.0.0`, URL with the computer's IP). Do not hire hosting or tunnels; if you recommend one to show it outside the local network, explain it in the work log without setting it up.
3. **Playwright E2E `demo-deportista.spec.ts`** that walks the whole script in a phone viewport (390 × 844): sign-up with the wizard, add two children, register the three in an event, upload a screenshot, the organizer confirms, view the QR and `.ics`, save an event, view results and passport. It must pass before the final merge.
4. **Screenshots** of every step at 390 and 1440 px in `.agents/tasks/archive/athlete-demo/screenshots/` (folder ignored by Git if they contain photos from `fotos-dev`).
5. Update [DEMO_SCRIPT.md](DEMO_SCRIPT.md) with the seed's real accounts and any change to the walkthrough.

## 10. Privacy, minors and health (mandatory in every phase)

- **Health data = sensitive data** (Law 29733). It is optional, with **separate, explicit consent**, versioned, which the person can withdraw (and the data is deleted). The organizer sees health data **only** for people registered in their events, **only** from an event emergency view, and every query is logged (who, when, which participant). Kit staff never see health. CSV reports do not include health.
- **Minors:** versioned guardian consent; data visible only to their guardians, the organizer of the events where they are registered (the minimum) and the super admin. No public profile, no full name in public, no selfie.
- **Adult third party registered by someone else (ROL-02):** whoever pays sees only name, modality and payment status; they do not see that person's document, health or contact once the person claims their registration.
- **QR, links and emails** with no personal data in the URL.
- Least privilege and auditing on every access to someone else's data. Revoke when a guardian is removed (ESC-09).
- Update the legal drafts (`/privacidad`, `/terminos`, `docs/legal/`) with: sports profile, minors and guardians, health, public results and public passport. Keep the notice «Borrador sujeto a revisión legal» and add to `docs/legal/README.md` what a lawyer must review (minors, health, publication of results).

## 11. Out of scope

- Payment gateways, automatic charging or refunds inside the platform.
- React Native mobile app (only that it keeps compiling).
- Clubs and memberships as an entity, circuits and seasons, coaches, sponsors.
- Reading activities from the Strava or Garmin APIs.
- Hosting, domain or email provider.
- Social network (posts, comments, followers).

## 12. Agent work log

Write here, when closing each phase: date and time, what was integrated, PR and merge, verification, pending items and assumptions.

### Phase 0: integrate what was already done (2026-12-15, closed)

- **Integrated** into `main`/`master` with a merge commit (no squash). GitHub marked all the stacks' PRs as merged: [runkay-backend#1–#5](https://github.com/jdanielarenasv/runkay-backend/pull/5) (merge `a2c69de8`), [runkay-web#1–#10](https://github.com/jdanielarenasv/runkay-web/pull/10) (merge `d87dc1c`), [runkay-mobile#1–#5](https://github.com/jdanielarenasv/runkay-mobile/pull/5) (merge `f0980c7`) and the platform (runkay-platform#1–#11 plus this branch's PR).
- **Tag `pre-demo-deportista`** in the four repos on the previous `main`/`master`: platform `fbc6fb0`, backend `bb66501c`, web `88622e8`, mobile `1b5a8b7`. To go back: `git checkout pre-demo-deportista` in each repo.
- **Branches outside the stack:** `seed-demo-catalog` (backend#1 and platform#1, the catalog of 17 organizers) was not in the top branch; it was integrated with a conflict-free merge in the backend and, in the platform, keeping the beta's status and handoff. No PR became obsolete.
- **How:** each PR in the stack was retargeted to `main`/`master` and the top one was merged; that way the lower ones are integrated with their commits.
- **Verification on the top branches:** `npm run verify` 14/14; backend e2e 46/46 (16 suites) against a throwaway database; `npm run test:stories` 735/735; web Playwright 5/5 (1 optional skipped) against a new database with the demo seed.
- **Necessary fix:** the Playwright e2e tests had not been run since 2026-12-02 and were failing because of the terms screen (D1), organizer sign-up by invitation and the limit of 10 sign-ins per minute. They were brought up to date with a shared helper (`runkay-web/tests/support.ts`), without deleting or skipping tests.
- **Pending:** nothing from the phase.

### Phases 1 to 5 (P0) and phase 8: profile, minors, family registration, Yape and demo (2026-12-16, closed in their P0)

- **Integrated** into `main`/`master` with a merge commit: [runkay-backend#6](https://github.com/jdanielarenasv/runkay-backend/pull/6) (merge `b5e271ef`), [runkay-web#11](https://github.com/jdanielarenasv/runkay-web/pull/11) (merge `72541f3`) and [runkay-platform#13](https://github.com/jdanielarenasv/runkay-platform/pull/13) (shared rules, documentation and references to those merges). Mobile unchanged.
- **Phase 1 (P0):** athlete profile by sections with a progress indicator, a 3-step welcome with «Completar después» and an offer to add children, profile data that fills in the registration with the checkbox to save changes, optional health with separate consent. Swagger and migration `CreateAthleteProfiles1795583000000`.
- **Phase 2 (P0):** minors without an account in the care of their guardian, «Personas a mi cargo», versioned relationship and statement, rules in `@runkay/rules`, several guardians invited by email, the main one removes others, repeated document → 409 asking for the invitation, minors never public or with emails. E2E of a father with children aged 9 and 15 (`athlete-registrations`). Turning 18: notice on the card (the handover is P1).
- **Phase 3 (P0):** `participantProfileId` separate from whoever registers (no destructive migration), wizard «Quiénes» → «Datos» → «Modalidad» → «Condiciones» → «Resumen», modality per participant filtered by age and sex on the day of the event, minimum and maximum ages editable by the organizer, guardian authorization per minor, one order with a total, spots with the event locked, free ones confirmed. «Otra persona» (3b, P1) is not shown.
- **Phase 4 (P0):** Yape screenshot (JPEG, PNG or WebP up to 5 MB, private, optional operation number) → «Pago en revisión»; the organizer confirms or rejects with a reason, grouped by order; emails through `MailSender`.
- **Phase 5 (P0):** My registrations, QR with an opaque code, `.ics`, «Cerca de mí» by the profile's region, «Para mis hijos», sorting by date, saving events and «Guardados». Pending P1: kits page, bibs, cancel, reminders; P2: transfer a spot.
- **Phase 8:** `npm run demo` with the demo seed, `runkay-web/tests/demo-deportista.spec.ts` at 390×844 (steps 1 to 7 and 11 of the script), screenshots at 390 and 1440 in `.agents/tasks/archive/athlete-demo/screenshots/` (ignored by Git on purpose: they stay on the machine), accounts in DEMO_SCRIPT.md.
- **Privacy (section 10):** health only in the organizer's (or super admin's) emergency view with a log of every query, outside the CSV and the emails; QR, links and emails with no personal data in the URL; `/privacidad` and `/terminos` drafts up to date (version `2026-12-16`, they remain «Borrador sujeto a revisión legal») and points for the lawyer in `docs/legal/README.md`.
- **Verification:** `npm run verify` 14/14; backend e2e 49/49 (17 suites) on a throwaway database and `db:check` with no differences; `npm run test:stories` 757/757; web Playwright 5/5 (1 optional skipped) and script 6/6; screens reviewed at 390 and 1440 px; CI of runkay-platform#13 green.
- **Review:** `/code-review` before the push found and fixed: the short form tied another person to the holder's profile; the emergency view showed the profile's contact instead of the registration's; confirming an order was not atomic; the migration could give the holder a child's document and its rollback failed halfway; a `null` name was saved as «null»; the mobile phone was required by today's age and not the event's.
- **Fixes seen while walking through the demo on the phone:** `next dev` blocked its resources when entering by the network IP (no button responded); the save star was left under the card's link; the `Stepper` split the labels letter by letter; the registrants table allowed confirming a registration from an order without reviewing the screenshot.
- **Pending:** P1 of phases 2 to 5 (kits, bibs, cancel, reminders, another adult, organizer editing of cancellation, refunds and authorization, handover at 18), phases 6 (results) and 7 (passport and photos), P2 (transfer a spot). Unify the regions of the web and `@runkay/rules`. `npm run demo -- --prod` is still untested (the `Secure` cookie prevents signing in through `http://IP`).
- **Assumptions:** in DECISIONS.md (2026-12-15 and 2026-12-16).

### Phase 5 (P1): kit pickup and bibs (2026-12-16, closed)

- **Integrated** with a merge commit: [runkay-backend#7](https://github.com/jdanielarenasv/runkay-backend/pull/7) (merge `61c716ad`), [runkay-web#12](https://github.com/jdanielarenasv/runkay-web/pull/12) (merge `72ad45d`) and [runkay-platform#14](https://github.com/jdanielarenasv/runkay-platform/pull/14) (`kits.ts` in `@runkay/rules`, documentation and references). Mobile unchanged.
- **Done:** `/dashboard/eventos/{id}/kits` («Kits y dorsales» link in Registrants): the QR opens the page with the code, or you type the code that «Mis inscripciones» shows under the QR; a card with only name, modality, category, size and bib; «Marcar kit entregado» once, with who, to whom and when. Bibs numbered in bulk per modality from a number (skipping used ones) or one by one, unique among the event's active registrations; they show in «Mis inscripciones», and in past events «Buscar mis fotos» opens the gallery filtered by bib. Migration `AddRegistrationBibUnique1795584000000`.
- **Verification:** `npm run verify` 14/14; backend e2e 51/51 (18 suites) and `db:check` with no differences; stories 764/764; demo script 7/7 (steps 1 to 8 and 11) at 390×844 with screenshots at 390 and 1440; CI of runkay-platform#14 green.
- **Review:** `/code-review` found and fixed: the bib of a cancelled registration stayed taken forever; old non-normalized bibs could repeat (`08` and `8`); a manual bib during bulk numbering ended in a 500; the list's bib search did not normalize; Swagger errors were missing.
- **Pending in this P1:** loading bibs from a CSV, pickup by name without a code and a «kit staff» role.
- **Assumptions:** in DECISIONS.md (2026-12-16, kits and bibs).

### Phase 5 (P1): cancel the registration (2026-12-16, closed)

- **Integrated** with a merge commit: [runkay-backend#8](https://github.com/jdanielarenasv/runkay-backend/pull/8) (merge `1ee2fda0`), [runkay-web#13](https://github.com/jdanielarenasv/runkay-web/pull/13) (merge `b6b517b`) and [runkay-platform#15](https://github.com/jdanielarenasv/runkay-platform/pull/15) (`cancellations.ts` in `@runkay/rules`, documentation and references). Mobile unchanged.
- **Done:** the organizer decides in the event form whether cancelling is allowed, until what date and time (not after the start) and the refund policy (free text; Runkay does not refund money). Whoever registered cancels from «Mis inscripciones» with a dialog that shows the policy; it cannot be done with the kit picked up, with the payment under review, past the deadline or if the event does not allow it. On cancelling, the total of the pending or rejected order goes down and, if nobody is left, the order is cancelled; the QR is shown only on confirmed registrations.
- **Verification:** `npm run verify` 14/14; backend 312/312 and e2e 52/52 (18 suites) on a throwaway database; Vitest 241; stories 765/765; demo script 7/7 (step 7 opens the cancellation dialog) with screenshots at 390 and 1440; CI of runkay-platform#15 green.
- **Review:** `/code-review` found and fixed: the total of an order under review changed when cancelling; the QR stayed visible on cancelled ones; a race between cancelling and picking up the kit (now in the same transaction); the deadline was compared with the modality's date and not the event's; `\r\n` line breaks in the policy; the contract for Mobile in HANDOFF.
- **Pending in this P1:** cancellation by the guardian of a minor registered by another account, refunds inside Runkay (out of scope) and an email notice to the organizer.
- **Assumptions:** in DECISIONS.md (2026-12-16, cancellation).

### Phase 5 (P1): reminders and the notices bell (2026-12-16, closed)

- **Integrated** with a merge commit: [runkay-backend#9](https://github.com/jdanielarenasv/runkay-backend/pull/9) (merge `59fd29ad`), [runkay-web#14](https://github.com/jdanielarenasv/runkay-web/pull/14) (merge `2fcc814`) and [runkay-platform#16](https://github.com/jdanielarenasv/runkay-platform/pull/16) (documentation, `RUNKAY_REMINDER_WORKER_INTERVAL_MS` and references). Mobile unchanged.
- **Done:** scheduled job `ReminderWorker` (like the photo queue, every 10 minutes and on startup; 10 s in the demo) that sends 7 days and 1 day before the event, to whoever paid each confirmed order, an email with each participant's details and the same notice in the bell. `NotificationBell` in the dashboard's top bar with the 20 most recent notices, an unread counter and «Marcar todo como leído»; it also notifies payment reviews. `notifications` table (migration `CreateNotifications1795585000000`), `GET /api/notifications/mine` and `POST /api/notifications/mine/read`.
- **Verification:** `npm run verify` 14/14; backend 320/320 and e2e 53/53 (18 suites) on a throwaway database; stories 770/770; demo script 7/7 with the bell in step 7 (screenshots at 390 and 1440); CI of runkay-platform#16 green.
- **Review:** `/code-review` found and fixed: orders without confirmed registrations that came back on every pass and could displace others; a failed email was lost forever (now the notice is removed and retried); one order with an error stopped the rest; the bell did not show the detail (the reason for a rejection) or warn if marking as read failed.
- **Pending in this P1:** notices for the organizer, a real-time bell and a bell in Mobile.
- **Assumptions:** in DECISIONS.md (2026-12-16, reminders).

### Phase 6 (P1): results (2026-12-16, closed)

- **Integrated** with a merge commit: [runkay-backend#10](https://github.com/jdanielarenasv/runkay-backend/pull/10) (merge `2d187f16`), [runkay-web#15](https://github.com/jdanielarenasv/runkay-web/pull/15) (merge `3509288`) and [runkay-platform#17](https://github.com/jdanielarenasv/runkay-platform/pull/17) (`results.ts` rules, documentation and references). Mobile unchanged.
- **Done:** official CSV per modality (UTF-8 or Windows-1252, linked by bib and then document, «Por vincular» by hand); self-reported time by whoever registered, with a Strava or Garmin link, always «No oficial» and hideable by the organizer; late results without deleting the self-reported one (the official one takes precedence); public page `/eventos/{id}/resultados` with the community ranking separate and its warning, minors and unlinked ones with initials. `event_results` table (migration `CreateEventResults1795586000000`) and seven endpoints (FEATURES.md and Swagger). Seed with official results for the Media Maratón del Sur and Valeria's time in the Rodada.
- **Verification:** `npm run verify` 14/14; backend 324/324 and e2e 54/54 (19 suites) on a throwaway database; stories 779/779; demo script 8/8 with step 9 (screenshots 12 and 13 at 390 and 1440) after `npm run demo -- --reset`.
- **Review:** `/code-review` found and fixed: «Registrar mi tiempo» appeared even when the modality already had official results (now a notice to write to the organizer); times over 99 hours or long documents brought the upload down with a 500; the Windows-1252 Excel CSV lost the accents; the 1 MB limit of Next actions; the iPhone numeric keypad without «:»; the file name stayed after the upload; an invalid id gave an error instead of a 404; repeated keys in the public table; and the bib took priority over the document only sometimes. The seed did not register the new entity and the public page was not a client page: the script found those.
- **Pending in this phase:** GPX/FIT file as evidence, unlinking from the dashboard and a reason when hiding a time.
- **Assumptions:** in DECISIONS.md (2026-12-16, results).

### Phase 7 (P1): sports passport (2026-12-16, closed)

- **Integrated** with a merge commit: [runkay-backend#11](https://github.com/jdanielarenasv/runkay-backend/pull/11) (merge `9b0b391b`), [runkay-web#16](https://github.com/jdanielarenasv/runkay-web/pull/16) (merge `1fd0e2c`) and [runkay-platform#18](https://github.com/jdanielarenasv/runkay-platform/pull/18) (`passport.ts` rules, documentation and references). Mobile unchanged.
- **Done:** `/dashboard/pasaporte` with achievements (first event, three disciplines, five events, first half marathon and marathon, personal best improvement), best times, declared bests, history with the result's source, upcoming events and purchased photos where the person's bib appears; each minor's at `/dashboard/pasaporte/{id}`, only for their guardians; optional public passport for an adult at `/deportistas/{slug}` (`noindex`), off by default. The seed adds the Travesía a Nado Mollendo and a demo album with a purchase by Lucía.
- **Verification:** `npm run verify` 14/14; rules 155/155; backend 328/328 and e2e 54/54 (19 suites) on a throwaway database; stories 784/784; demo script 9/9 with step 10 (screenshots 14 to 16 at 390 and 1440) after `npm run demo -- --reset`.
- **Review:** `/code-review` found and fixed: the public API sent the bib (with it you reach the photos), the category and the registration of each event and the evidence link of declared bests (now copied field by field, with a unit test and an e2e); slugs that could end up with double hyphens; «21K» and «Media maratón» counted as different distances; events of deactivated organizers in the public view; photos with only a suggested or unprocessed bib; «minor» was calculated only by having no account (now also by date of birth).
- **Pending in this phase:** «Mis fotos» as its own section and selfie search for adults (already exists in the gallery), and achievements per event in Mobile.
- **Assumptions:** in DECISIONS.md (2026-12-16, passport).

### Section 10: legal drafts with results and passport (2026-12-16, closed)

- **Integrated** with a merge commit: [runkay-web#17](https://github.com/jdanielarenasv/runkay-web/pull/17) (merge `6cf9b7b`) and [runkay-platform#19](https://github.com/jdanielarenasv/runkay-platform/pull/19) (`docs/legal/README.md`, decisions and reference).
- **Done:** `/privacidad` says what results and passport data is stored, what the public results page and the public passport show and what they never show, that purchased photos are seen only by whoever bought them and that a minor never has a public passport; `/terminos` describes self-reported times and refers photo sales to their terms. Sports profile, minors, guardians and health were already there from the P0. `docs/legal/README.md` adds what a lawyer must review about the public passport, the publication of results and photos in the passport. The notice «Borrador sujeto a revisión legal» remains.
- **Verification:** Vitest 242 (new test for the texts), lint, tsc and `LegalDocumentView` stories.
- **Assumptions:** `LEGAL_VERSION` stays at `2026-12-16` because that version was not published in any environment (DECISIONS.md).

### Phase 3b (P1): another adult, and handover at 18 (2026-12-16, closed)

- **Integrated** with a merge commit: [runkay-backend#12](https://github.com/jdanielarenasv/runkay-backend/pull/12) (merge `b8d31672`), [runkay-web#18](https://github.com/jdanielarenasv/runkay-web/pull/18) (merge `e555d69`) and [runkay-platform#20](https://github.com/jdanielarenasv/runkay-platform/pull/20) (`claims.ts` rules, documentation and references). Mobile unchanged.
- **Done:** «Otra persona (adulta)» in the registration (name, document, date of birth, email and mobile phone; under 18 → offers to add them in care). When they are registered they receive a single-use link to `/reclamar`: they create their account (without the welcome) or sign in with theirs, and the profile, the registration and its history become theirs. Before claiming, whoever paid corrects their data or resends the link from «Mi perfil»; afterwards they see only name, modality and payment status. At 18, the minor's card allows inviting them to have their account; when they accept, the guardians stop seeing their data. The seed adds Diego (18, in Carlos's care) and the script adds step 12.
- **Verification:** `npm run verify` 14/14; rules 159/159; backend 328/328 and e2e 56/56 (20 suites, including migrations) on a throwaway database; Vitest 244; stories 801/801; demo script 10/10 (steps 1 to 12, screenshots 12-* at 390 and 1440) after `npm run demo -- --reset`.
- **Review:** `/code-review` found and fixed: `GET /registration-orders/{id}` showed whoever paid the bib and the kit code of whoever had already claimed; resending the 18-year invitation left the previous one alive; the claimed registration was still the payer's (they cancelled and she could not declare her time); an own profile with data but without the welcome was erased on claiming; the merge could mix the document type and number; Diego's date in the seed stopped being valid in 2027. Also, the registration's «Datos» step rejected region, district, relationship, shoe size and club (a prior error, found by the script).
- **Pending in this phase:** the person who claims gets no notice in the bell; an old link cannot be resent as is (a new one is sent).
- **Assumptions:** in DECISIONS.md (2026-12-16, another adult and age 18).

### Phase 5 (P1): bibs by CSV (2026-12-16, closed)

- **Integrated** with a merge commit: [runkay-backend#13](https://github.com/jdanielarenasv/runkay-backend/pull/13) (merge `fd5ae784`), [runkay-web#19](https://github.com/jdanielarenasv/runkay-web/pull/19) (merge `3af5b19`) and [runkay-platform#21](https://github.com/jdanielarenasv/runkay-platform/pull/21) (`csv.ts` and `kits.ts` rules, documentation and references). Mobile unchanged.
- **Done:** the registrants CSV adds the «Dorsal» column; the organizer fills it in and uploads it from «Entrega de kits» («Cargar dorsales»). Each line is looked up by document (and modality if present); what can be applied is applied in one transaction and the problems are listed per line. With this, item 4 of phase 5's P1 is complete (in bulk per modality, by CSV or one by one). The script uses it in step 8 (Valeria, 314).
- **Verification:** `npm run verify` 14/14; rules 169/169; backend 328/328 and e2e 57/57 (20 suites, including migrations) on a throwaway database; Vitest 245; stories 802/802; demo script 10/10 after `npm run demo -- --reset`.
- **Review:** `/code-review` found and fixed: documents with dots, hyphens or leading zeros did not match; cancelled registrations were exported with a bib; unchanged rows counted as assigned; a repeated bib was detected before knowing whom it belonged to. Not fixed (prior, also in results): the 1 MB text limit is measured in characters, not bytes.
- **Assumptions:** in DECISIONS.md (2026-12-16, bibs by CSV).

### Phase 5 (P2): transfer the spot (2026-12-16, closed)

- **Integrated** with a merge commit: [runkay-backend#14](https://github.com/jdanielarenasv/runkay-backend/pull/14) (merge `867ef7b8`), [runkay-web#20](https://github.com/jdanielarenasv/runkay-web/pull/20) (merge `3c2cb1e`) and [runkay-platform#22](https://github.com/jdanielarenasv/runkay-platform/pull/22) (`transfers.ts` rules, documentation and references). Mobile unchanged.
- **Done:** the organizer allows transferring the spot and sets the deadline in the event form. Whoever has a confirmed registration, without the kit picked up, offers it from «Mis inscripciones» by typing an email. The other person receives a link to `/ceder-cupo`. They accept it with their account and the current terms, if they have a complete profile, are an adult and meet the modality. The registration moves to their profile with a new QR; the payment stays with whoever paid. Until they accept, the spot belongs to whoever offered it, who can cancel the offer. With this, item 7 (P2) of phase 5 is complete. Seed: the Caminata allows transfers. Script: step 13 (Jorge transfers his walk to Lucía).
- **Fix along the way:** the 7-day and 1-day reminders go to each account that owns its registrations. Before, whoever paid received the data of someone who had already claimed their profile (phase 3b).
- **Verification:** `npm run verify` 14/14; rules 175/175; backend 336/336 and e2e 58/58 (21 suites, including migrations) on a throwaway database; Vitest 246; stories 811/811; demo script 11/11 (steps 1 to 13, screenshots 13-* at 390 and 1440) after `npm run demo -- --reset`.
- **Review:** `/code-review` found these problems, all fixed:
    - An email that did not go out left no live link and the web said it had been sent.
    - Whoever accepted received no reminders.
    - Sending offers had no limit.
    - The legal acceptance by whoever accepts was missing.
    - The message for a minor was misleading.
    - A cancelled offer was reported as «already accepted».
    - Offering and accepting at the same time could cross.
- **Pending in this phase:** whoever accepts gets no notice in the bell (emails only). In development, Next showed «1 Issue» on pages with a session. It was said here that this phase did not cause it, and that was wrong: it was the `TransferSlot` deadline (see «Fix before the demo: the «1 Issue»»).
- **Assumptions:** in DECISIONS.md (2026-12-16, transfer the spot).

### Fix before the demo: the «1 Issue» of `next dev` (2026-12-16, closed)

- **Integrated** with a merge commit: [runkay-web#21](https://github.com/jdanielarenasv/runkay-web/pull/21) (merge `24b90d4`) and the platform PR with the reference and the documentation.
- **Done:** the red «1 Issue» bubble was two hydration errors caused by dates with a time that Node and Chrome write differently. One was the deadline to transfer a spot (`long` + `short`: «, 8:00» in Node and «a las 8:00» in Chrome). The other, the «a. m.» space in the registrants table and in Kits. `formatPeruDateAtTime` and `formatPeruShortDateTime` (`ui/Typography.tsx`) write them the same on both sides. The script fails if the bubble is seen.
- **Verification:** Vitest 249, stories 811/811, script 11/11 after `--reset`. A walk through 27 pages at 390 and 1440, with no bubble.
- **Pending:** none. The View Transition warning was fixed separately (below). The «404 of `/dashboard/reportes`» was not an error: that address does not exist.

### Fix before the demo: View Transition warning in the console (2026-12-16, closed)

- **Integrated** with a merge commit: [runkay-web#22](https://github.com/jdanielarenasv/runkay-web/pull/22) (merge `97d16fc`) and the platform PR with the reference and the documentation.
- **Done:** `@view-transition` was removed from the public site. Chrome aborted it on full loads toward pages without `PublicShell` («InvalidStateError… opt-in disabled» in the console), and often also when both pages enabled it.
- **Verification:** four full navigations with Playwright, twice, without the warning; the web's Turborepo 5/5.
- **Pending:** a hydration error on the home page when reloading it entirely; the real path, the breadcrumbs, was fixed (below).

### Fix before the demo: breadcrumbs without reloading the page (2026-12-16, closed)

- **Integrated** with a merge commit: [runkay-web#23](https://github.com/jdanielarenasv/runkay-web/pull/23) (merge `f973312`) and the platform PR with the reference and the documentation.
- **Done:** the breadcrumbs of the public views reloaded the whole page. When going back to «Inicio», `next dev` sometimes gave a hydration error on the home page (the «1 Issue» bubble). `SiteBreadcrumbs` navigates without reloading in the 14 views, and a test guards it.
- **Verification:** Vitest 250, stories 811/811, script 11/11 after `--reset`. Eight clicks on «Inicio», with no reload or errors.
- **Pending:** the error when forcing a full reload of the home page; it was fixed below.

### Fix before the demo: home page hydration error on reload (2026-12-16, closed)

- **Integrated** with a merge commit: [runkay-web#24](https://github.com/jdanielarenasv/runkay-web/pull/24) (merge `0f9be35`) and the platform PR with the reference and the documentation.
- **Done:** in `next dev`, with the scripts cached, React hydrated before receiving all the page's data, suspended inside `div.home` and a React 19.2.3 bug reported it as a mismatch. `HydrateWhenParsed` (root layout, outside production only) waits for the HTML to finish being read, with a 1 s cap. It happened on any reload with cache, not only with `location.href`.
- **Verification:** without the change 9/20 reloads with an error, with it 0/20; 0/120 across all variants; production build 0/60. Vitest 254, stories 811/811, script 11/11.

### Before the demo: Next 16.5.2 and Storybook 10.6 (2026-12-16, closed)

- **Integrated** with a merge commit: [runkay-web#25](https://github.com/jdanielarenasv/runkay-web/pull/25) (merge `9fea2e0`), [runkay-backend#15](https://github.com/jdanielarenasv/runkay-backend/pull/15) (merge `200fa254`), [runkay-mobile#6](https://github.com/jdanielarenasv/runkay-mobile/pull/6) (merge `c1a77d7`) and the platform PR with the lockfile, the references and the documentation.
- **Done:** Next 16.5.2 and Storybook 10.6.10 in web; Storybook 10.6/10.7 in mobile; typescript-eslint 8.76 in backend. The React in Next 16.5.2 fixes the home page hydration error, so `HydrateWhenParsed` was removed. Details in HANDOFF.md.
- **Verification:** Vitest 250, stories 811/811, script 11/11 cold; backend 336; mobile 574. Reloads with cache on `/`, `/eventos` and `/creditos` with no errors.
- **Pending:** test mobile's Storybook on an emulator or device.
