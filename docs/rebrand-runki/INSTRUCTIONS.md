# Rename the product from Minka to Runki: instructions for autonomous execution

**Author:** the product owner (Daniel), December 19, 2026.
**For:** the Claude Code agent in VS Code.
**Run with:** `/rebrand-runki`.

**Decision (December 19):** the product is now called **Runki**. «Runki» means «you run» (*run* + the Quechua suffix *-nki*, «you»). This document is the owner's approval for the rename below.

**When to start:** only after `/events-brands` has finished: every block merged or logged, including block G (subdomains). If it is still running, stop and tell the owner in chat. Do not run both at once.

**Language.** Everything in the repository is in English. Only text that end users see stays in Spanish.

## 0. How to work

- **Read first:** `AGENTS.md`, `CONTRIBUTING.md`, `docs/HANDOFF.md`, `FEATURES.md`, `docs/design-system/`, `docs/legal/` and `docs/despliegue.md`.
- **Branches:** `feat/rebrand-runki` in the platform and in each submodule that changes.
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

## 1. What the checks found (December 19)

**Domains:**
- `runki.pe` and `runki.com.pe` are **free**.
- `runki.app`, `runki.run` and `runki.lat` are **free**.
- `runki.com` has been taken since 2011 (NameBright).

**INDECOPI, classes 9, 41 and 42:** no exact «RUNKI». The closest marks:
- **RUNA** (classes 9 and 42) and **RÚNA** (class 41);
- **RUNFIT** (9 and 41), **Runity** (41), **RUNTEK** (41) and **RUNNER** (9).

The owner should file the mark in 41, 42 and 9 soon and ask a trademark lawyer about RUNA. Add both items to `OWNER_TODO.md`, together with buying `runki.pe`, `runki.com.pe` and `runki.app`.

## 2. Scope: rename what people see, keep internal names

### 2.1 Change (everything a user, organizer or visitor can see)

1. **One source for the name.**
   - `BRAND_NAME` in `@minka/rules` (`packages/rules/src/beta.ts`) becomes `'Runki'`; update its test.
   - Find every user-facing «Minka» in web, mobile and backend (screens, emails, notifications, WhatsApp templates, errors, metadata, Open Graph, the PWA manifest, page titles, the beta gate and banner, `robots.txt`, legal texts, the demo seed) and make it use `BRAND_NAME`, or say «Runki» where a constant cannot be used.
   - Add a test in each app that fails if «Minka» appears in user-facing strings. Allow internal identifiers (section 2.2).
2. **Logo and icons.**
   - A new wordmark «Runki» in Geist Bold with the existing tokens. Replace the «M» mark with an «R» mark of the same shape and colors.
   - Update favicon, app icons (web, PWA, Android, iOS), the beta gate logo and email headers.
   - Everything stays inside the Design System: no new colors or fonts. Update `docs/design-system/` and the inventory if a component changes.
3. **Mobile app display name.** It becomes «Runki» on Android (`app_name`) and iOS (`CFBundleDisplayName`). **Keep the bundle and application IDs** as they are, so nothing installed breaks. Changing them is a separate decision for the owner (log it).
4. **Emails.** The sender name becomes «Runki». Keep the sending address and provider as configured, and add the new sending domain to `OWNER_TODO.md` for when `runki.pe` is bought.
5. **WhatsApp templates.** Update the template texts in `docs/beta-launch/whatsapp-templates.md` to say «Runki».
   - Meta must approve them again: add that to `OWNER_TODO.md`.
   - Until they are approved, the code keeps using the approved template names.
6. **Legal texts.** Replace the product name in `docs/legal/` and the in-app legal pages, and bump `LEGAL_VERSION`. The company's legal name stays «POR COMPLETAR» if it is still unknown.
7. **Watermarks.** Any default watermark text that names the product says «Runki».
8. **Domain-dependent config.** Wherever a default or example uses a Minka host, use `runki.pe` as the example. Real values come from environment variables.
   - Prepare the brand subdomains (`events-brands` block G) for `MINKA_BRAND_ROOT_DOMAIN=runki.pe`, so `timon.runki.pe` works once the owner buys the domain and sets the DNS.
   - Document those steps in `docs/despliegue.md`.
9. **Docs.**
   - `README.md` and `AGENTS.md` say the product is **Runki (formerly Minka)**.
   - `AGENTS.md` adds the rule «Internal names keep `minka` (section 2.2); the product name is Runki».
   - Do not rewrite historical docs (old instructions, work logs, handoff history).

### 2.2 Keep as they are (internal; renaming them is risky and nobody sees them)

- **Repository, package and workspace names:** `minka-platform`, `minka-backend`, `minka-web`, `minka-mobile`, `@minka/rules`, `MinkaApp`.
- **Environment variables** (`MINKA_*`), database names, Docker service names, migrations, cookie and storage keys, API paths.
- **Bundle and application IDs.**

Log in HANDOFF.md that renaming these is a possible later step (for example, renaming the GitHub repositories, which GitHub redirects). Only the owner decides it.

## 3. Report

In chat:
- the PRs;
- verification results;
- before and after screenshots (home, sign-in, event page, brand page, emails, mobile app);
- the test that guards against «Minka» in user-facing text;
- the owner's pending items:
  - buy the domains;
  - DNS and Vercel for `runki.pe` and the subdomains;
  - email domain;
  - Meta template re-approval;
  - filing the mark at INDECOPI;
  - the lawyer on RUNA.
