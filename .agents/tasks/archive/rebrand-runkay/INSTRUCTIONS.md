# Rename the product to Runkay: instructions for autonomous execution

**Author:** the product owner (Daniel), December 19, 2026.
**For:** the Claude Code agent in VS Code.
**Run with:** `/rebrand-runkay`.

**Decision (December 20):** the product is now called **Runkay**. «Runkay» means «the running, being a runner» (_run_ + the Quechua suffix _-kay_, as in _llamkay_). This document is the owner's approval for the rename below.

**When to start:** only after `/events-brands` has finished: every block merged or logged, including block G (subdomains). If it is still running, stop and tell the owner in chat. Do not run both at once.

**Language.** Everything in the repository is in English. Only text that end users see stays in Spanish.

## 0. How to work

- **Read first:** `AGENTS.md`, `CONTRIBUTING.md`, `docs/handoff.md`, `FEATURES.md`, `docs/design-system/`, `docs/legal/` and `docs/operations/deployment.md`.
- **Branches:** `feat/rebrand-runkay` in the platform and in each submodule that changes.
- **Authorization: commit, push and pull requests only.** Do not merge into `main` unless the owner authorizes it in chat (record his words in the work log). Never `push --force`, `reset --hard` or `clean`.
- **Verification before each PR:**
    - `npm run verify`;
    - backend e2e against a throwaway database;
    - `npm run db:check`;
    - `npm run test:stories`;
    - the mobile tests;
    - screenshots of the main screens at 390 px and 1440 px;
    - `/code-review`.
- **Tell the owner in chat right away whenever something needs him.**

## 1. What the checks found (December 20)

**Domains:** `runkay.com`, `runkay.pe` and `runkay.com.pe` are all **free**.

**INDECOPI, classes 9, 41 and 42:** no exact «RUNKAY». The closest marks:

- **RUNA** (classes 9 and 42) and **RÚNA** (class 41);
- **LLAMKAY** (42) and **SHAN-KAY** (41).

The owner should file the mark in 41, 42 and 9 soon and ask a trademark lawyer about RUNA. Add both items to `OWNER_TODO.md`, together with buying `runkay.com`, `runkay.pe` and `runkay.com.pe`.

**Logo and mascot.** The owner is choosing among three logo options (the R summit, the trail seal, the terraces) and three mascots (Wiku the vicuña, Taru the taruka, Atuq the Andean fox), drawn on December 20 with the current colors.

- Use the option he names in chat.
- If he has not chosen when this work starts, build the wordmark and leave the mark as a swappable component, then tell him.
- **Update (December 20):** he chose «La R veloz» and «Wiku canchero». Follow-up work: [.agents/tasks/archive/runkay-logo-mascot/](../runkay-logo-mascot/INSTRUCTIONS.md).

## 2. Scope: rename what people see, keep internal names

### 2.1 Change (everything a user, organizer or visitor can see)

1. **One source for the name.**
    - `BRAND_NAME` in the rules package (`packages/rules/src/beta.ts`) becomes `'Runkay'`; update its test.
    - Find every user-facing occurrence of the previous name in web, mobile and backend (screens, emails, notifications, WhatsApp templates, errors, metadata, Open Graph, the PWA manifest, page titles, the beta gate and banner, `robots.txt`, legal texts, the demo seed) and make it use `BRAND_NAME`, or say «Runkay» where a constant cannot be used.
    - Add a test in each app that fails if the previous name appears in user-facing strings. Allow internal identifiers (section 2.2).
2. **Logo and icons.**
    - A new wordmark «runkay» in Geist Bold with the existing tokens.
    - Replace the «M» mark with the logo option the owner chose (section 1), in the same colors.
    - Update favicon, app icons (web, PWA, Android, iOS), the beta gate logo and email headers.
    - Everything stays inside the Design System: no new colors or fonts. Update `docs/design-system/` and the inventory if a component changes.
3. **Mobile app display name.** It becomes «Runkay» on Android (`app_name`) and iOS (`CFBundleDisplayName`). **Keep the bundle and application IDs** as they are, so nothing installed breaks. Changing them is a separate decision for the owner (log it).
4. **Emails.** The sender name becomes «Runkay». Keep the sending address and provider as configured, and add the new sending domain to `OWNER_TODO.md` for when `runkay.pe` is bought.
5. **WhatsApp templates.** Update the template texts in `docs/operations/whatsapp-templates.md` to say «Runkay».
    - Meta must approve them again: add that to `OWNER_TODO.md`.
    - Until they are approved, the code keeps using the approved template names.
6. **Legal texts.** Replace the product name in `docs/legal/` and the in-app legal pages, and bump `LEGAL_VERSION`. The company's legal name stays «POR COMPLETAR» if it is still unknown.
7. **Watermarks.** Any default watermark text that names the product says «Runkay».
8. **Domain-dependent config.** Wherever a default or example uses a host with the previous name, use `runkay.pe` as the example. Real values come from environment variables.
    - Prepare the brand subdomains (`events-brands` block G) for `RUNKAY_BRAND_ROOT_DOMAIN=runkay.pe`, so `timon.runkay.pe` works once the owner buys the domain and sets the DNS.
    - Document those steps in `docs/operations/deployment.md`.
9. **Docs.**
    - `README.md` and `AGENTS.md` say the product is **Runkay** and that it was renamed.
    - `AGENTS.md` adds the rule that internal names keep the previous name (section 2.2) and the product name is Runkay (reversed later by [.agents/tasks/archive/rename-internal-runkay](../rename-internal-runkay/INSTRUCTIONS.md)).
    - Do not rewrite historical docs (old instructions, work logs, handoff history).

### 2.2 Keep as they are (internal; renaming them is risky and nobody sees them)

- **Repository, package and workspace names:** the platform, backend, web and mobile repositories, the rules package and the native app name.
- **Environment variables** (the product prefix), database names, Docker service names, migrations, cookie and storage keys, API paths.
- **Bundle and application IDs.**

Log in HANDOFF.md that renaming these is a possible later step (for example, renaming the GitHub repositories, which GitHub redirects). Only the owner decides it.

## 3. Report

In chat:

- the PRs;
- verification results;
- before and after screenshots (home, sign-in, event page, brand page, emails, mobile app);
- the test that guards against the previous name in user-facing text;
- the owner's pending items:
    - buy the domains;
    - DNS and Vercel for `runkay.pe` and the subdomains;
    - email domain;
    - Meta template re-approval;
    - filing the mark at INDECOPI;
    - the lawyer on RUNA.

---

## Work log

### Start (2026-12-20)

- **Precondition:** `/events-brands` finished: blocks A–G merged (platform #59, #60, #62–#65) and its final summary merged (#66). The instructions arrived in platform PR #61 (branch `feat/rebrand-runki`, docs only), merged into `main` with a merge commit (`f7a6ced`) on the owner's instruction.
- **Owner's authorization in chat (2026-12-20), verbatim:** «When /events-brands is fully finished (every block merged or logged, including block G), continue without waiting for me. I am traveling and will not answer, so never stop to ask; use the defaults and log every assumption. 1. git fetch origin, then merge pull request #61 (jdanielarenasv/runkay-platform, branch feat/rebrand-runki, docs only; it now renames to Runkay) into main with a merge commit, and pull main. 2. Run /rebrand-runkay from start to finish. I authorize commit, push, pull requests and merge into main/master for that work: tag pre-rebrand-runkay first, then merge as soon as verification is green, submodules first, merge commits only. If something is not green, leave its PR open, log why, and continue. 3. Keep every rule: never push --force, reset --hard or clean; keep internal names (repos, packages, variables, bundle IDs); everything in the repo in English, only user-facing text in Spanish. Do not promote to the online beta. 4. When done, add a summary to the work log in .agents/tasks/archive/rebrand-runkay/INSTRUCTIONS.md and to docs/operations/owner-todo.md: what was merged, the PRs, before and after screenshots, and what I must do (domains, DNS, Meta templates, INDECOPI).»
- **Tag `pre-rebrand-runkay`:** platform `f7a6ced`, backend `2d98bc12`, web `2f15feb`, mobile `c478590`.
- **Logo (default, section 1):** the owner had not named a logo option or mascot in chat, and the drawings are not in the repository. Built: the wordmark «runkay» and the mark as one swappable component, showing an «R» monogram in the badge the «M» used, same colors, until he chooses.

### Rename (2026-12-20)

- **PRs:** jdanielarenasv/runkay-backend#40, jdanielarenasv/runkay-web#51, jdanielarenasv/runkay-mobile#17 and the platform PR with the rules package (`BRAND_NAME = 'Runkay'`, every user-facing rule text, version bumps), `docs/legal/`, `docs/operations/whatsapp-templates.md`, `docs/operations/deployment.md` («Runkay domains»), `docs/design-system/`, `README.md`, `AGENTS.md`, examples, FEATURES, HANDOFF, PROJECT_STATUS, OWNER_TODO #38–#43 and this log.
- **What:** «Runkay» everywhere users see it, through `BRAND_NAME`: web screens, metadata, OG, beta gate, legal pages; API e-mails, messages, errors, PDFs, calendar files, Swagger, seeds; mobile screens and display name. Wordmark «runkay» (Geist Bold) with one swappable mark (`BrandMark` web, `LogoMark` mobile) showing an «R» until the owner picks a logo. Favicon, web icons, PWA manifest and Android/iOS launcher icons with the «R». Downloaded files `runkay-…`. Re-running the demo seed or the Perú Trail Series import renames old seed texts only when unchanged since seeding. `docs/operations/deployment.md` has the steps for `runkay.pe` and `timon.runkay.pe`.
- **Kept the previous name (at the time):** repositories, packages, the native app name, environment variables, database and Docker names, migrations, cookie and storage keys, headers, API paths, bundle IDs, WhatsApp template names, the importer user agent, seed test addresses. Renaming them was the owner's later decision, done in [.agents/tasks/archive/rename-internal-runkay](../rename-internal-runkay/INSTRUCTIONS.md).
- **Guards:** `runkay-web/src/presentation/brand-name.test.ts`, `runkay-mobile/__tests__/brand-name.test.ts`, `runkay-backend/src/shared/user-facing-brand.spec.ts` parse string literals, template parts and JSX text and fail on the previous name outside a short allow-list of internal names (now empty); each plants a leak to prove it catches one.
- **Verification:** rules 328; backend unit 717, e2e 34 suites / 117 (throwaway DB); web Vitest 393, stories 1023, build; mobile 33 suites / 781, debug Android build on the emulator; `docker compose config --quiet`. No schema change.
- **Screenshots (git-ignored)** in `.agents/tasks/archive/beta-launch/screenshots/rebrand-runkay/before/` and `after/`: `web-{home,login,register,event-demo,event-timon,brand-timon,events,beta-gate}-{390,1440}.png`; e-mails `email-{password-reset,passwordless-account,organizer-invitation,photo-order-ready}.png` (plus `email-registration-{pending-payment,confirmed}.png` after); mobile `mobile-{launcher,sign-in,home,events,icon}.png`; web icons `web-{favicon-32,apple-icon-180,icon-512}.png` after.
- **`/code-review` (high):** (1) the new guardian and health consent versions make older mobile builds fail those steps: kept on purpose, since no mobile build is installed outside development (the beta is web only and the app is not in the stores) and the code's rule is a new version per text change; (2) already seeded records kept the previous name: fixed (seeders renamed exact old seed texts; that one-time move was removed in December 2026). The demo waiver PDF already stored is left as is (documents are versioned and may be signed).
- **Assumptions:** logo default (see Start); `LEGAL_VERSION`, `GUARDIAN_CONSENT_VERSION` and `HEALTH_CONSENT_VERSION` = `2026-12-20` (every account accepts the terms again); participation, selfie-search and photo-purchase versions unchanged (their texts don't name the product); `runkay` added to reserved brand slugs; the in-app «R» is white on green like the old «M», the launcher icons and favicon use lime; Swagger says «Runkay API (servicio runkay-backend)».

### Summary for the owner (2026-12-20)

- **Merged** (merge commits, submodules first, after green CI): jdanielarenasv/runkay-backend#40 (`547a00f1`), jdanielarenasv/runkay-web#51 (`a64fc89`), jdanielarenasv/runkay-mobile#17 (`1d15515`), then jdanielarenasv/runkay-platform#67 (`e29eb44`). Before that, platform #61 brought these instructions (`f7a6ced`). Tag `pre-rebrand-runkay` marks the start in all four repositories. Nothing failed and no PR was left open. Not promoted to the online beta.
- **Before and after screenshots** (local, git-ignored): `.agents/tasks/archive/beta-launch/screenshots/rebrand-runkay/before/` and `after/`. Home, sign-in, create account, event pages, Timón's brand page, events list and beta gate at 390 and 1440 px; e-mails; the mobile launcher, sign-in, home and events; the new icons.
- **What you must do** (`docs/operations/owner-todo.md`):
    - #38: buy `runkay.pe`, `runkay.com` and `runkay.com.pe`, then DNS and Vercel for `runkay.pe` and `*.runkay.pe` (steps in `docs/operations/deployment.md`, «Runkay domains»);
    - #39: sender name «Runkay» in `RUNKAY_MAIL_FROM`, and the `runkay.pe` sending domain once bought;
    - #40: the six WhatsApp templates re-approved by Meta with the «Runkay» texts;
    - #41: file «RUNKAY» at INDECOPI in classes 41, 42 and 9, and ask a trademark lawyer about RUNA and the new legal versions;
    - #42: choose the logo and mascot (the «R» is a placeholder);
    - #43: check the iOS name and icons on macOS; bundle IDs stay as they are unless you decide otherwise (later changed to `com.runkay.app`).
- **Heads-up:** every account accepts the terms again (new legal version), and re-running the demo seed on the beta renames the old demo texts.
