# Access redesign and phone sign-in: instructions to run autonomously

**Author:** the product owner (Daniel), December 16, 2026.
**For:** the Claude Code agent in VS Code, opened at the root of `runkay-platform`.
**Goal:** make the **sign in** and **create account** screens match the approved references, and add a sixth way to sign in: **with a phone and a code**. It must be ready for the demo on **Saturday, December 19**.

This document **is the owner's approval** for everything it lists. The approved visual references are in [reference/](reference/):

| Screen         | Desktop (1440 × 900)                                 | Phone (390 px)                                     |
| -------------- | ---------------------------------------------------- | -------------------------------------------------- |
| Sign in        | [login-desktop.png](reference/login-desktop.png)     | [login-mobile.png](reference/login-mobile.png)     |
| Create account | [sign-up-desktop.png](reference/sign-up-desktop.png) | [sign-up-mobile.png](reference/sign-up-mobile.png) |

In the references, the sand-colored rectangle is where the **organizer's photo** goes: locally it uses the `fotos-dev` photo that the current screen already uses (`loadDevPhotos`), and with no photo, the Design System's Andes landscape. The data on the event card (21 dic, «Carrera en las lomas», «+312 inscritos») is **sample data**: in the app it comes from real data (see A4).

---

## 0. How to work

1. Read `AGENTS.md`, `CONTRIBUTING.md`, `docs/handoff.md`, `FEATURES.md` and look at the four reference images before touching code.
2. Work on the branch `feat/rediseno-acceso` (platform, web, backend and, if it changes, mobile). Work straight through without asking for an OK between blocks.
3. On December 16 the owner authorized, in writing, **commit, push, pull request and merge** into `main`/`master` for this work: everything must end up integrated into `main`. Before the first merge, create the tag `pre-rediseno-acceso` in each repo you will integrate and push it. Integrate with a merge commit (no squash): submodules first, then the platform with the updated references. Never `push --force`, `reset --hard` or `clean`. Do not integrate anything that does not pass verification; if a block does not end up green, leave it on its branch and note it in the log.
4. All the rules in `AGENTS.md` still apply: non-destructive registered migrations, shared rules in `@runkay/rules` with tests, Design System components and tokens (no loose colors or fonts), texts in Spanish, Swagger and FEATURES.md up to date, secrets only through environment variables.
5. **Do not break what already works:** the return to registration (`?volver=`), the social network error notices, the password-changed notice, `/login/completar` (social network sign-up), the versioned legal checkbox (`LegalConsentField`), the password rule from `@runkay/rules` (today **12 characters minimum**: the reference says 8 only as sample text; use the real rule) and the existing tests.
6. Verification before each merge: `npm run verify`, backend e2e against a throwaway database, `npm run test:stories` in web, and a review in the browser at **390 px and 1440 px** comparing against the references. Take screenshots and leave them in `.agents/tasks/archive/access-redesign/screenshots/` (ignored by Git if they show `fotos-dev` photos).
7. When done: update `FEATURES.md`, `docs/handoff.md`, `docs/project-status.md` and the log at the end of this document.

## A. Visual redesign (web)

Current components: `app/(dashboard)/login/page.tsx`, `AuthPageLayout.tsx`, `AuthForm.tsx`, `SocialSignIn.tsx`, `ClientForms`, `auth.css`. Rebuild them so they look like the references, reusing what is useful.

### A1. Page structure (desktop)

- Two halves. **Left:** cream background, the Runkay logo at the top and, on the right, the link to switch mode («¿No tienes cuenta? **Crear cuenta**» / «¿Ya tienes cuenta? **Entrar**»). The form is centered, about 420 px wide, **with no white card around it**. At the bottom, discreetly: «¿Organizas eventos? Pide tu acceso de organizador» (a link to the contact form if one already exists; if not, to `/contacto` or the configured contact e-mail) and «Ver eventos sin cuenta».
- These screens do **not** use the full `PublicHeader`: only the logo and the mode-switch link, as in the reference.
- **Right:** a rounded panel (the Design System's large radius) with a very light green background (`brand-soft` or the equivalent token) and a faint drawing of **contour lines**, like a trail map (generated SVG, in the brand color with low opacity; no external images). Content vertically centered:
    1. A row of discipline chips: Trail, Running, Ciclismo, Natación, Triatlón, Y más (global text for every sport).
    2. Large title: «Tu próxima meta empieza aquí.» (sign in) / «Todo el deporte del Perú, contigo.» (create account). Geist 700, negative tracking, no forced uppercase.
    3. Card with the organizer's photo (the `Foto` component, with its credit in a pill at the bottom right) and floating elements (A4).
    4. Only on create account: a white card with three benefits with a lime check (A4).

### A2. Form

- Title «Hola de nuevo» / «Crea tu cuenta» and a short subtitle (texts from the references).
- **Sign-in buttons on top**, in an **even grid of 3 columns × 2 rows**, all the same size, soft border, pill shape, icon + name: **Google, Apple, Facebook, Strava, Garmin, Celular**. On screens narrower than 360 px, 2 columns × 3 rows. No button larger than another.
- Separator «o con tu correo».
- Sign in: e-mail; password with «¿La olvidaste?» to the right of the label and a show button; checkbox «Mantener mi sesión iniciada» **only if the backend already supports long sessions**; if not, do not add it and note it in the log; primary button «Entrar →».
- Create account: first and last name, e-mail, password with a **3-segment strength bar** and a hint that uses the real rule from `@runkay/rules`, unchecked legal checkbox (the existing one), button «Crear cuenta →». If a currently required field does not appear in the reference, keep it with the same style.
- Fields 54 px tall, radius 16, white background, green focus ring. Primary button Runkay green, height 56, pill, with a soft shadow.
- Validation and server errors keep appearing in Spanish where they already appear.

### A3. Phone (390 px)

- A header of about 250 px with the light green panel and contour lines, rounded bottom corners: logo at the top left and a white pill button to switch mode on the right; below, the panel title on the left and a thumbnail of the photo (about 130 × 140, rounded) on the right.
- Below, the full form at full width with a 22 px margin, and at the end «¿Nuevo en Runkay? Crea tu cuenta gratis» / «¿Ya tienes cuenta? Entrar».
- No chips or event card on phone.

### A4. Panel data: nothing invented

- **Event card** (sign in, desktop): the next published public event according to the endpoint that already exists, with day and month, discipline and distances, name and the real number of confirmed registrants if the public endpoint exposes it (if not, no number). The avatar circles are decorative and have no photos of people. If there are no upcoming events, the card is not shown.
- The «Cerca de ti» pill only if the event is in the region of the visitor's profile; since there is no session on this screen, **replace it with «Próximo evento»**.
- Create account pill: «Gratis para deportistas».
- **Create account benefits:** only features that are in `FEATURES.md` on `main`. Proposal: «Inscríbete en minutos y paga con Yape», «Inscribe a tus hijos desde tu cuenta», «Tu historial, tus logros y tus fotos». If one does not exist yet on `main`, replace it with one that does and note it.

### A5. Components

Generic things go to the catalog with their story (for example, the sign-in button with an icon and the contour-line pattern as `Foundations`/`Atoms` according to the inventory); what names events or accounts goes in `Product/`. Add each new component to `docs/design-system/inventario.md`.

## B. Phone sign-in (backend, rules and web)

### B1. Shared rules (`@runkay/rules`)

- Reuse `normalizeWhatsapp` for the number (a Peruvian mobile number of 9 digits starting with 9, stored as `+519XXXXXXXX`); if needed, expose a `normalizePhone` alias without duplicating the logic.
- Constants with tests: **6-digit** code, expires after **10 minutes**, **5 attempts** per code, **resend allowed after 30 seconds**, at most **5 codes per number per hour**, channels `sms` and `whatsapp`, and the error messages in Spanish.

### B2. Backend (`auth` module)

- **`OneTimeCodeSender` port** (`send(phone, code, channel)`) with two adapters: a development one that writes the code to the log **only when `NODE_ENV` is not `production`**, and the real one behind environment variables documented in `docs/operations/deployment.md`. **Do not choose or contract a SMS or WhatsApp provider**: leave the real adapter as an interface with its configuration and recommend two providers in the log with their approximate cost per message in Peru, marking the source. If configuration is missing in production, the Celular button shows «Pronto podrás entrar con tu celular» instead of failing.
- New migration: verified phone number on the account (unique, optional) and a challenges table with the **code stored as a hash**, channel, expiry, attempts and status.
- Endpoints (full Swagger):
    - `POST /api/auth/phone/start` `{ phone, channel }`: creates the challenge and sends the code. Always responds the same whether or not the account exists (it does not reveal whether the number is registered). Limit per number and per IP with the existing limiter.
    - `POST /api/auth/phone/verify` `{ challengeId, code }`: if the number already has an account, it opens a session as today; if not, it returns a **sign-up ticket** reusing the `social-sign-up-ticket` pattern to complete at `/login/completar`.
    - Add and verify a phone on an existing account from «Mi cuenta» (same code flow, with a signed-in session).
- Rules: a phone can only be on one account. **Organizer, photographer and super administrator** accounts can **link** a phone to sign in, but an account with one of those roles is **never created** by phone: a new number always creates an athlete. Never log codes, hashes or full numbers (mask them: `+51 9•• ••• 123`).
- Unit tests of the use case and e2e: correct start and verification, expired code, wrong code until lockout, resend too early, hourly limit, number already linked to another account, a new number that ends in sign-up, and that the `start` response does not change if the number exists.

### B3. Web

- The **Celular** button opens the flow on the same sign-in screen, with the same design:
    1. **Your number:** field with a fixed **+51** prefix and 9 digits, a **SMS / WhatsApp** choice (WhatsApp by default), button «Enviarme el código», and «Volver a otras opciones».
    2. **The code:** 6 boxes with `autocomplete="one-time-code"` and `inputmode="numeric"` (pasting the whole code must work), text «Te enviamos un código al +51 9•• ••• 123», «Reenviar en 0:30» with a countdown, and «Cambiar número».
    3. If it is an existing account, it signs in and respects `?volver=`. If it is new, it goes to `/login/completar` with first and last name, **optional e-mail** (with the note «para recibir tus comprobantes y recordatorios») and the legal checkbox.
- In «Mi cuenta», a section «Celular para entrar»: add, verify and remove.
- Accessible: labels, error messages associated with the field, and focus when the step changes.

### B4. Mobile

This is not part of the demo. Only make sure it still compiles and passes its tests if any API contract changes.

## C. Out of scope

- Contracting or configuring a real SMS or WhatsApp provider.
- Changing the athlete profile, registration or any other screen.
- Changing the Runkay name or brand (the name is still under evaluation).

## D. Agent log

Note at the close of each block: date and time, what was integrated, PR and merge, verification, screenshots, pending items and assumptions.

### 2026-12-16, Claude Code: blocks A, B and B4 complete

**What was integrated** (branch `feat/rediseno-acceso` in platform, backend, web and mobile; PRs open, **not merged**, see «PR and merge» below):

- **A. Access redesign (web):** `AuthPageLayout`, `AuthForm`, `SignInOptions` (formerly `SocialSignIn`) and `auth.css` rebuilt according to the four references. New generic components in the catalog: `SignInButton` and `ContourPattern` (atoms), `CodeInput` and `PasswordStrength` (molecules), and new props on `Input` (`fieldSize="lg"`, `leading`, `labelAside`, `ref`), `PasswordInput` (eye in the large size), `Button` (`trailingIcon`), `Chip` (`as="span"`) and `Icon` (`arrow-right`, `smartphone`). Product components: `AuthUpcomingEvent`, `PhoneCodeForm`, `PhoneSignUpForm` and `AccountPhonePanel`. All with a story and in `docs/design-system/inventario.md`.
- **B1. Rules:** `packages/rules/src/phone-sign-in.ts` (constants, channels, messages, number mask and format, code state and resend limits) and `passwordStrength` in `password.ts`, with tests.
- **B2. Backend:** `auth` module with the `OneTimeCodeSender` port (`log` and `webhook` adapters), migration `AddPhoneSignIn1795589000000`, seven endpoints with Swagger, unit and e2e tests (`test/phone-sign-in.e2e-spec.ts`), variables in `docs/operations/deployment.md`, `docker-compose.yml` and `.env.example`, and the phone `900000101` for Lucía Quispe in the demo seed.
- **B3. Web:** the «Entra con tu celular» step at `/login?celular=1`, phone sign-up at `/login/completar` and «Celular para entrar» in «Mi cuenta».
- **B4. Mobile:** `User.email` accepts `null` and `phone` is optional (a change to the `/auth/me` contract); the sidebar footer shows only the name if there is no e-mail.

**PR and merge:** [runkay-backend#16](https://github.com/jdanielarenasv/runkay-backend/pull/16), [runkay-web#26](https://github.com/jdanielarenasv/runkay-web/pull/26), [runkay-mobile#7](https://github.com/jdanielarenasv/runkay-mobile/pull/7) and the platform PR (submodules, `@runkay/rules`, variables and documents). **Integrated into `main`/`master` on 2026-12-16**, after the owner confirmed it in the chat. The authorization in point 0.3 had arrived as a commit on the branch (`98ae619`) in the middle of the run. Before the first merge, the tag `pre-rediseno-acceso` was created and pushed in the four repos (backend `200fa254`, web `9fea2e0`, mobile `c1a77d7` and platform `4c7fde8`). It was integrated with a merge commit: backend #16 (`7521599d`), web #26 (`8f604c0`) and mobile #7 (`53279af`). At the end, platform #28, with the references pointing to those merges.

**Verification** (Node 22.20 from `.nvmrc`):

- `npm run verify`: 14/14, with rules 184, backend 360, web Vitest 257 and mobile 574.
- `npm run test:stories`: 854/854.
- Backend e2e: 22 suites and 68 tests against a throwaway database (created and deleted).
- `docker compose config --quiet` with no errors.
- `field-validation.spec.ts` against the branch's web.
- `/code-review` of web and backend, with the fixes below.

**Screenshots** (`.agents/tasks/archive/access-redesign/screenshots/`, outside Git). Taken with Playwright at 1440 × 900 and 390 × 844, with the built web and the branch's API on separate ports and a throwaway database, with no console errors:

- `01` sign in and `02` create account.
- `03` number, `04` code and `05` wrong code.
- `06` `/login/completar` by phone.
- `07` Mi cuenta with the phone.
- `01-…-con-foto` and `02-…-con-foto`: the same screens on `next dev`, with the `fotos-dev` photo. The built web shows the landscape because those photos are not served in production.

Compared with the references: same structure, texts and hierarchy. The event card shows the city and the time instead of the registrants, and there is no «Mantener sesión» checkbox (see assumptions).

**Recommended SMS and WhatsApp providers** (none was contracted; prices checked on 2026-12-16, in US dollars, before IGV (Peruvian sales tax) and subject to change: confirm them in the account before budgeting):

| Provider                                                                        | Channel                                                | Approximate cost per message to a Peruvian mobile number                                                                                          | Source                                                                                                                                                                                                                                                                   |
| ------------------------------------------------------------------------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Meta, WhatsApp Cloud API** (direct, or with a BSP that charges little on top) | WhatsApp, authentication template                      | **≈ US$ 0.03** per delivered message (rate in force since October 1, 2026; before, US$ 0.02). Meta charges per delivered message, not per attempt | Meta's per-country rate compiled by [Voltade](https://voltade.com/resources/whatsapp/whatsapp-business-api-pricing) and [Yapper](https://yapper.chat/whatsapp-pricing/peru); the official one is the WhatsApp Business Platform pricing table at developers.facebook.com |
| **Twilio Programmable Messaging**                                               | SMS (and WhatsApp, with Meta's rate plus Twilio's fee) | **≈ US$ 0.25** per outbound SMS segment (a Runkay code fits in one segment), plus any carrier charges that apply                                  | [Twilio SMS pricing for Peru](https://www.twilio.com/en-us/sms/pricing/pe)                                                                                                                                                                                               |

Recommendation: WhatsApp as the default channel (it already is on the web) because it costs about one eighth of an SMS, and SMS as a fallback for people who do not use WhatsApp. With the `webhook` adapter, switching providers means changing the variables; WhatsApp needs an authentication template approved by Meta.

**Assumptions and decisions made without asking** (all reversible):

- **No «Mantener mi sesión iniciada» checkbox:** the API creates fixed 7-day sessions and has no long sessions, so the checkbox would change nothing (A2 asked to add it only if the backend already supported it).
- **`normalizeSignInPhone` instead of `normalizePhone`:** `@runkay/rules` already has `normalizePhone` (in `registrations.ts`, with a different meaning: international numbers for registrations). The new alias reuses `normalizeWhatsapp` without duplicating the logic.
- **Radius 14 (`radius-sm`) on the fields, not 16:** the Design System has no radius of 16 and loose tokens are not created.
- **Event card without a registrant count or avatar circles:** the public API only exposes free spots (`spotsLeft`), not confirmed registrants. The city with the time goes there instead.
- **«Pide tu acceso de organizador»** leads to the e-mail `RUNKAY_CONTACT_EMAIL` (the same one as the home page) and, if it is not configured, to the organizers section of the home page (`/#organizadores`): `/contacto` does not exist.
- **Order of the sign-in methods:** the one in the references (Google, Apple, Facebook, Strava, Garmin, Celular), not the one in `@runkay/rules`.
- **Required-field asterisks:** kept (Design System convention), although the references do not show them.
- **Create account panel benefits:** the three proposed ones are already in `FEATURES.md` on `main` (Yape, dependents, passport with achievements and photos); none had to be changed.
- **Neutral real adapter (`webhook`):** since no provider is chosen, the API sends `{ to, channel, message }` to an HTTPS address with a token; a small bridge translates it to the provider's API.
- **Three new messages in `@runkay/rules`:** `send_failed` (502, the provider failed), `sign_up_expired` (410) and `email_in_use` (409 from phone sign-up), so the API and the web say the same thing.
- **Account without an e-mail:** it receives no e-mails (orders, payments, reminders, transfers), but it does receive in-app notices, and its e-mail never matches an invitation, a profile claim or a transfer.
- **`PASSWORDLESS_ACCOUNT_MESSAGE`** (API) and the «Mi cuenta» notice (web) now also mention the phone.

**Owner's pending items:**

- Choose and contract the provider (with the WhatsApp template approved by Meta) and configure `RUNKAY_PHONE_CODE_*` in production. Meanwhile, in production the Celular button says «Pronto podrás entrar con tu celular».
- Decide whether an account created with the phone can later add an e-mail or a password (today there is no screen for that).
- Review whether the legal texts must mention the phone as sign-in data (new acceptance context `phone_sign_up`).
- Mobile does not have phone sign-in (out of scope, B4).

**Security risks to decide** (they came up in the code review; they were not changed because they are product decisions):

- **Unverified e-mail.** The e-mail typed when creating the account by phone is not verified, the same as in password sign-up and in «Completa tu registro» from Strava or Garmin (it was already like this). Other features trust that e-mail: guardian invitations, profile claims, spot transfers and purchased photos. Someone could register another person's e-mail before they do. Recommendation: verify the e-mail (a link) before using it for those features, in every sign-up.
- **Locking out someone else's number and message cost.** The limit of 5 codes per number per hour can be used up by anyone who types that number (with the per-IP limit, from several IPs), and each code costs a message. Recommendation when contracting the provider: its SMS fraud protection (for example, Twilio Verify's) or a CAPTCHA on «Enviarme el código».
- **Roles with more permissions sign in with the code alone.** As the instructions ask, organizers, photographers and super administrators can link a phone and sign in with it, without a password; whoever ends up with that number (SIM swap or recycled number) would get into the account. Recommendation: do not allow it for the super administrator, or also require the password for those roles.
- **Account without an e-mail:** it cannot accept what arrives by e-mail (guardian invitation, profile claim, spot transfer) and there is no way to add an e-mail later.

**Fixed after the review:** if the provider fails on resend, the previous code still works and the attempt does not use up the limit; challenges older than a day are deleted for all numbers; if another tab links the number while sign-up is being completed, the user signs in to that account; in «Mi cuenta», an expired session leads to `/login` instead of a generic error; and a number pasted with `+51` is accepted.

### 2026-12-16, Claude Code: development logs without sensitive data

When testing phone sign-in in the demo (`npm run demo`), the development logs did not meet the rule «never log codes, hashes or full numbers»; in production this did not happen. `backend.log` contained every TypeORM query with its parameters (phones, hashes of codes and passwords, e-mails) and `web.log` every server action with its arguments (phone, 6-digit code, link tokens) and the visits with tokens in the URL. With the owner's confirmation in the chat it was fixed and integrated: [runkay-backend#17](https://github.com/jdanielarenasv/runkay-backend/pull/17) (queries without parameters and errors without the quoted value) with [#18](https://github.com/jdanielarenasv/runkay-backend/pull/18) (its test failed in CI because of the terminal colors) and [runkay-web#27](https://github.com/jdanielarenasv/runkay-web/pull/27) (`logging.serverFunctions: false` and no visits with secrets in the URL, also inside `volver`). Verified with new tests, backend e2e 68/68 and live in the demo.

The demo test went through, at 390 px: signing in with Lucía's phone (wrong code, resend after 30 s, the previous code stops working, sign-in and «Mi cuenta»), creating an account with a phone only (no e-mail) and that account being unable to remove its only way to sign in. Everything worked. Afterwards, at the owner's request, the test account «Prueba Celular» (`+51 900 000 999`) was deleted from the demo database (today `runkay_demo`), with its sessions, its terms acceptance, its athlete profile and the codes requested for that number.
