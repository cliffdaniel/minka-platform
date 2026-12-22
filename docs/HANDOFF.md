# Handoff entre agentes

Last update: 2026-12-22, Claude Code (public beta; API redeployed from backend main).

## Public beta (2026-12-22)
**The owner made the beta public:** no access code, the banner stays (branches `feat/public-beta` in the web and the platform).
- **Switch:** `RUNKAY_BETA_GATE=false` (web only; `isBetaGateOn` in `@runkay/rules`) turns off the gate (`proxy.ts`, `betaGateDecision`, `betaCookieKey`, `/beta` returns to the page) and the `private` cache of `/media`. `RUNKAY_BETA_MODE=true` keeps the banner, `noindex`, `robots.txt` and the API answering only the web. `betaAccessCodeProblem` still requires the code whenever the beta is on (both apps), so the gate can come back.
- **Vercel:** `RUNKAY_BETA_MODE=true` and `RUNKAY_BETA_GATE=false` are Config (not secret) so `vercel pull` gives the build the real values: a Secret comes as a placeholder and static pages would lose the banner.
- **Smoke test:** `node scripts/beta/smoke.mjs <web> <api> --public` for the public beta; without the flag it checks the gate.
- **API:** full `scripts/beta/deploy-api.sh` from backend `main` (0ab4bfea) through `promote.sh` (database backup first).
- **Open now:** anyone can sign up and use server actions; costs are bounded by the API's caps (WhatsApp codes 300/day on the Meta test number, notices 200/day, Gmail, Rekognition 5000/month, selfie off). Closing again needs `npx vercel cache purge` after the redeploy (public `/media` copies on the CDN).

## runkay.com live (2026-12-22)
**The private beta answers at `https://runkay.com` and its API at `https://api.runkay.com`** (branch `chore/runkay-com-domain` in the platform; docs, `render.yaml` and the `.env.beta` example). The owner bought `runkay.com` in Vercel (team «cliffdaniel's projects», Vercel DNS). Full record in `docs/despliegue.md`, «Runkay domains» and «Hosts and promotion».
- **Vercel project `runkay-beta`:** domains `runkay.com`, `www.runkay.com` (308 to `runkay.com`, set with `vercel domains add … --redirect`), `*.runkay.com`, and the old `runkay-beta.vercel.app`, now a 308 to `runkay.com` with path and query (set through `vercel api … -X PATCH`): serving on two hosts would split the gate cookie and break social sign-in started on the old host, because the web always sends the OAuth return to `RUNKAY_SITE_URL`. Production variables `RUNKAY_SITE_URL=https://runkay.com`, `RUNKAY_BRAND_ROOT_DOMAIN=runkay.com`, `NEXT_PUBLIC_API_URL` and `API_URL` = `https://api.runkay.com`, now stored as Config so `vercel pull` gives the build their real values (the three secrets still come as placeholders, as before).
- **API:** `api.runkay.com` is an A record in Vercel DNS to the Vultr server; Caddy serves `api.runkay.com, 45-77-103-241.sslip.io` (backup `Caddyfile.bak-2026-12-22`). The API was only restarted with the new env (`deploy-api.sh --env-only`): `RUNKAY_SITE_URL=https://runkay.com` (e-mail links), `RUNKAY_ALLOWED_ORIGINS=https://runkay.com,https://www.runkay.com`; `RUNKAY_ALLOWED_ORIGINS` and `RUNKAY_OAUTH_REDIRECT_ORIGINS` (unset: OAuth returns only to `RUNKAY_SITE_URL`) are new `sync: false` keys in `render.yaml` read from `.env.beta`. The image on the server is still the backend of 2026-12-21 09:10 (a0ca47f1), one merge behind `main` (0ab4bfea, licensed photos for Timón's covers); not redeployed.
- **Web:** rebuilt from the commit already live (web d0a079a) with the new variables and promoted (`dpl_2p6xWAzZutuo1fkme95GrpQSZ9PE`; the previous one, `runkay-beta-5akl25wbk-cliffdaniels-projects.vercel.app`, is the rollback target).
- **Brand subdomains are on with the beta gate:** each subdomain asks for the code once. `timon.runkay.com` shows Timón's space; an unknown brand shows the gate before its 404.
- **Staged deployments are behind Vercel's deployment protection:** `smoke.mjs` on a `--skip-domain` URL fails everything but the API; use `npx vercel curl <path> --deployment <url>` there, or the smoke test on `runkay.com` after promoting.
- **Owner:** e-mail sending domain for `runkay.com` (OWNER_TODO #39) and social sign-in callbacks when a provider is turned on.

## Perú Trail Series covers and results (2026-12-20)
**The PTS importer now stores each event's cover from perutrailseries.pe** (branch `feat/pts-covers-results` in the backend and the platform; PRs open, not merged, not applied to the beta).
- **Covers:** `peru-trail-series/official-media.ts` reads the race page's main image (`og:image`, else the `wp-post-image` original size); `site.ts` `readPtsCovers` downloads it to `imports/peru-trail-series/cache/covers/` (2 s gap, `--offline`); the importer stores it with the featured-events `sharpImageFiles().cover` and `eventCoverKey`, credit «Foto: Perú Trail Series». `PtsImporter` now needs `storage` and the run option `images`. No API contract change.
- **Results:** none. The site has no per-race result pages (sitemap `resultado-sitemap.xml` lists only the three championship tables), and the 2025-2026 points table does not fit circuits (no times or bibs; includes Pachacamac 2025). The dry run prints this (`PTS_RESULTS_NOTE`) and warns if per-race pages appear.
- **Before `--apply` (main session):** the beta dry run also reports `date` changes on the four events (stored at 05:00 UTC, the plan writes 10:00 UTC = 05:00 Lima; written before the `TZ=UTC` fix) and creates the circuit «Perú Trail Series 2025-2026», which is not in the beta yet.

## rename-internal-runkay, block F: nothing keeps the previous name (2026-12-20)
**The owner decided on 2026-12-20 that the product's previous name disappears completely** (a `feat/remove-…` branch in the platform, backend, web and mobile, named after the decision; PRs open, not merged). `git grep -i` for it returns nothing in the four repositories; section 3 of [docs/rename-internal-runkay/INSTRUCTIONS.md](rename-internal-runkay/INSTRUCTIONS.md) now says «Nothing keeps the previous name».
- **Fallbacks removed (contract change for every session):** `readEnv` (`@runkay/rules`) returns only the `RUNKAY_*` value (no warning, no old name); `load-env.sh`, `api-env.py` and `demo.mjs` read only the current names (`.env.runkay-demo`, current `.demo/secrets.json` keys). Web ↔ API: only `x-runkay-proxy-key`, `x-runkay-client-ip`, `x-runkay-client-agent`. Web cookies: only `runkay_*` (`renamed-cookies.ts` deleted; the beta gate accepts only `runkay_beta` signed with the `runkay-beta` salt, so a guest with an older cookie types the code again). Signatures: only the `RunkayApp` user agent. Mobile: only the `pe.runkay.mobile.session` keychain service. `restore.sh`: only `runkay-db-*`. CI: only `RUNKAY_SUBMODULES_TOKEN`. Production refuses only `runkay_secret`. The tests of those fallbacks now prove the old names are no longer read.
- **One-time moves removed:** the seed renamers (old seed e-mails, previous default admin, the old admin address retirement, old seed texts in the beta demo seeder and the Perú Trail Series importer, and their unit and e2e tests), `scripts/rename-local-db.sh`, and the first-run cleanup in `scripts/beta/deploy-api.sh`.
- **Defaults:** WhatsApp notice prefix `runkay`; sign-in template `runkay_codigo` (`RUNKAY_META_WA_TEMPLATE` is no longer required with `RUNKAY_PHONE_CODE_SENDER=meta`); Rekognition prefix `runkay` (`render.yaml` `runkay-beta`); calendar UIDs `@runkay`; the previous name left `RESERVED_BRAND_SLUGS` (and the past brands migration's copy of the list).
- **Before the next beta API deploy (owner):** the local `.env.beta` must set `RUNKAY_WHATSAPP_NOTICE_TEMPLATE_PREFIX` to the prefix of the notice templates Meta already approved (it is not set today, so the API would ask for the pending `runkay_*` ones) and keep `RUNKAY_META_WA_TEMPLATE` on the approved sign-in template (set today). `scripts/beta/api-env.py` passes both. Remove both lines once Meta approves the `runkay_*` templates (OWNER_TODO #46).
- **Docker volumes:** defaults are now `runkay-platform_postgres_data` and `runkay-platform_backend_storage`. This machine's data was copied to them (backups first in `backups/volume-move-20261220/`: every local database with `scripts/backup.sh --db-only` and the files volume as a tar; `docker compose stop`, copy with a throwaway alpine container, old volume mounted read-only; `docker compose up -d postgres`); the row counts of all 26 local databases (1145 tables) are identical before and after. The volumes from before December 2026 are kept: deleting them is the owner's decision.
- **Migrations:** no migration class, file or stored name contained the previous name (checked in the code and in the `migrations` table of all 26 local databases), so nothing was renamed; only comments and the reserved-slug copy inside three past migrations changed.
- **Guards:** the four scans (`packages/rules/src/internal-name.test.ts`, backend `src/shared/user-facing-brand.spec.ts`, web `src/presentation/brand-name.test.ts`, mobile `__tests__/brand-name.test.ts`) fail on any occurrence, file names included, with no allow-list; each builds the word from two halves so the guard file passes its own scan, and each was proven to fail on a planted word.

## Wiku places (2026-12-20)
**Wiku is on the three screens the owner approved** (branch `feat/wiku-places` in the platform, web and mobile; PRs open, not merged).
- **Design System contract change:** `Mascot` (web and mobile) takes an optional `decorative` (web `aria-hidden` + `focusable="false"`; mobile `accessible={false}` and hidden descendants). Every product placement uses it; the inventory row and the Brand section of `docs/design-system/index.html` list where Wiku may appear. Anywhere else needs the owner's approval.
- **Web beta gate:** `BetaGateView` puts Wiku (72 px) beside the logo (`.beta-gate__brand`). **Web 404:** new `app/not-found.tsx` inside `PublicShell` (HTTP 404, `noindex`, Wiku tilted −8°, static), styles `.pub-not-found*` in `public-pages.css`; it also serves every `notFound()` and the brand-subdomain not-found rewrite, where «Volver al inicio» and the header and footer go to the root site (`currentBrandHost()` → `rootUrl`). **End of registration:** no success screen exists; every sign-up lands on the welcome, so Wiku sits in its `PageHeader` `actions` (web `/dashboard/bienvenida`, mobile `WelcomeScreen`).
- **Tests:** web `src/presentation/wiku-places.test.ts` (gate, 404 content, welcome), `brand-art.test.ts` (decorative), Playwright `tests/not-found.spec.ts` (HTTP 404; needs a running web), `BetaGateView` story play; mobile `__tests__/welcome-screen.test.tsx` and `brand-art.test.tsx`.
- Screenshots (git-ignored): `docs/beta-launch/screenshots/wiku-places/`.

## Beta promoted, block E done (2026-12-20)
- **Local folder:** the checkout is now `~/Projects/runkay-platform` (block E). The volumes kept their names from before December 2026 through `RUNKAY_VOLUME_PREFIX`'s default (block F moved them to `runkay-platform_*`), and the 26 local databases kept the same tables and users.
- **Beta promoted** from `main` (platform 438de8f, backend 1436bf32, web 51a94d6) with `scripts/beta/promote.sh`.
  - The beta database was backed up first (`backups/beta/runkay-db-20261220T193451Z.dump`).
  - Nine migrations ran, from `AddEventStaff` to `AddPodiums`, and the schema matches the entities.
  - The API now runs as `runkay-api` with `/opt/runkay/api.env`.
  - The smoke test passes 7/7 on the real domain, and the gate and events page work with the access code.
- **The beta web address in `.env.beta` was wrong.** The `BETA_WEB_URL` it had belongs to another organization, so the API's `RUNKAY_SITE_URL`, and with it the links in emails and WhatsApp notices, pointed there. It is fixed in `.env.beta` and on the server (`deploy-api.sh --env-only`), and `env-beta.example` and `OWNER_SETUP.md` now say so. The beta web is `https://runkay-beta.vercel.app`: run `scripts/beta/smoke.mjs` against it.
- **Vercel `RUNKAY_*` variables:** they are in Production with real values. `vercel pull` writes `[SENSITIVE]` for sensitive variables, so never copy values from `.vercel/.env.production.local`.
- **WhatsApp `runkay_*` templates:** all seven were submitted to Meta and are pending (OWNER_TODO #46).


## rename-internal-runkay, block D: docs and guards
**The product's previous name is gone from the docs, and a scan in each repository fails on any new occurrence** (2026-12-20, branch `feat/rename-internal-docs` in the platform, backend, web and mobile). Instructions: [docs/rename-internal-runkay/INSTRUCTIONS.md](rename-internal-runkay/INSTRUCTIONS.md), section 2 D; its section 3 says nothing keeps the previous name.

- **Guards (contract for every session):** `packages/rules/src/internal-name.test.ts` (platform files), `runkay-backend/src/shared/user-facing-brand.spec.ts`, `runkay-web/src/presentation/brand-name.test.ts` and `runkay-mobile/__tests__/brand-name.test.ts` read every file Git tracks and fail on any occurrence of the previous name, in any case, with an empty allow-list (section 3); they build the word without writing it. The literal scans for the previous name in user-facing strings stay.
- **Turborepo:** `@runkay/rules#test` hashes the platform's own files (not the submodules), so a doc change reruns the platform scan in `npm run verify`.
- **Docs:** product prose says Runkay (FEATURES, despliegue, design system source, diagrams and their SVG ids, the library pages, past instruction documents outside their work logs, `runkay-web/docs/design/home-v4.html`, the backend and mobile READMEs); stale names fixed (`runkay_db`, `runkay_demo`, `runkay_local`, `runkay-fotos`, `runkay-prod`, `runkay_beta` cookie in FEATURES). AGENTS.md says internal names were renamed to `runkay` and nothing keeps the previous name.
- **GitHub Actions is paused** (PR #74): pull requests are validated locally and say so (also recorded in section 3 of the instructions).

## rename-internal-runkay, block C: configuration and runtime
**Variables moved to `RUNKAY_*`, Docker `runkay-*`, local databases `runkay*`, cookies `runkay_*`, headers `x-runkay-*`** (2026-12-20, branch `feat/rename-internal-config` in the platform, backend, web and mobile; committed locally). Instructions: [docs/rename-internal-runkay/INSTRUCTIONS.md](rename-internal-runkay/INSTRUCTIONS.md), section 2 C.

- **Web ↔ API contract (for one release both names):** the API reads `x-runkay-proxy-key`, `x-runkay-client-ip`, `x-runkay-client-agent`, else the headers of before the rename (`LEGACY_*` constants in `client-ip.ts` and `client-device.ts`; removed later, see «Old-name fallbacks»). The web sends **both** names (`api-client.ts`, `client-ip.ts`, `document-actions.ts`) because the Vultr beta API still runs the previous version. Web-internal headers `x-runkay-brand-host` / `x-runkay-root-url` were renamed outright.
- **Variables:** every `RUNKAY_X` is read through `readEnv` (`@runkay/rules` `env.ts`): backend `envValue`/`envList` and the former local `value` helpers, the rules readers (beta, brand hosts, face search, legal, limits, commission, bib confidence), web pages, route handlers, `proxy.ts`, `next.config.ts`, Playwright config and tests. Missing or blank → the old name, one warning per old name per process (removed later). A source scan in each app (`env-reads.spec.ts` in the backend, `env-reads.test.ts` in the web) fails on a direct `env.RUNKAY_X` read. Platform scripts: `scripts/beta/load-env.sh`, `scripts/beta/api-env.py`, `scripts/demo.mjs` (also the old demo env file and old `.demo/secrets.json` keys).
- **Cookies:** written only as `runkay_session`, `runkay_beta`, `runkay_signup`, `runkay_oauth_<provider>`, `runkay_pedido_<id>`; read new, else the cookies of before the rename (`src/infrastructure/cookies/renamed-cookies.ts`). Beta gate: also a cookie signed with the old salt or under the old name; `proxy.ts` then wrote `runkay_beta` with the same expiry and expired the old cookie (removed later).
- **Mobile:** the keychain session moved from the service of before the rename to `pe.runkay.mobile.session` on first read (`useSession.ts`; removed later).
- **WhatsApp:** notice template names are `<RUNKAY_WHATSAPP_NOTICE_TEMPLATE_PREFIX>_<kind>` (rules `whatsappNoticeTemplatePrefix`, default now `runkay`); the sign-in template is `RUNKAY_META_WA_TEMPLATE` (default `runkay_codigo`). Until Meta approves the `runkay_*` templates, the owner's local `.env.beta` sets both to the names Meta already approved and `scripts/beta/api-env.py` passes them to the server. `runkay_*` copies listed in `beta-launch/whatsapp-templates.md`; OWNER_TODO #46.
- **Docker and local data:** `runkay-postgres`, `runkay-network`; volumes kept their names from before December 2026 (`name:`, prefix overridable with `RUNKAY_VOLUME_PREFIX`; block F moved them to `runkay-platform_*`). `scripts/rename-local-db.sh` renamed this machine's 24 databases and the role of before December 2026 to `runkay*` (row counts identical before and after); the move is done and the script was removed. Backups `runkay-db-*.dump` (`--db-only` added; `restore.sh` takes only `runkay-db-*`). New-setup defaults `runkay` / `runkay_db` / `runkay_secret`; production refuses the example password `runkay_secret`.
- **Beta scripts:** `deploy-api.sh` uses `/opt/runkay`, `runkay-beta-api`, `runkay-api`, `~/.ssh/runkay-beta-vultr`, with first-run handling of the old names (OWNER_TODO #45; that handling was removed later). Not run.

### Old-name fallbacks (removed)
They were kept for one release so the running beta kept working until the owner renamed the variables in Vercel and on the Vultr server (OWNER_TODO #44 and #45). On 2026-12-20 the owner decided that the previous name disappears completely, so they were removed: `readEnv` reads only `RUNKAY_*`; the API accepts and the web sends only the `x-runkay-*` headers; the web reads only the `runkay_*` cookies and the old beta cookie salt is gone; the mobile keychain move is gone; `load-env.sh`, `api-env.py`, `demo.mjs` and `restore.sh` take only the current names.

## Current task: runkay-logo-mascot
**The chosen logo «La R veloz» replaces the placeholder «R», and Wiku the vicuña joins the Design System** (2026-12-20, branch `feat/runkay-logo-mascot` in the platform, web and mobile; committed locally, not pushed). Instructions in [docs/runkay-logo-mascot/INSTRUCTIONS.md](runkay-logo-mascot/INSTRUCTIONS.md); sources in `docs/rebrand-runkay/assets/`.

- **Mark:** one even-odd path (the source's three mask cuts are holes inside the stem; same look, no mask ids) in `runkay-web/src/presentation/components/ui/brand-mark.ts` and `runkay-mobile/src/presentation/components/ui/Logo/brand-mark.ts`; tests in both apps check it against `runkay-mark.svg`. `BrandMark` (web) and `LogoMark` (mobile) draw the bare R; **Design System contract change:** `Logo` (both apps) and `LogoMark` take an optional `surface` (`light` default: ink R; `dark`: cream R and wordmark; `brand`: lime R, cream wordmark). Every current call site sits on a light background (public header over the cream hero, auth, beta gate card, top bar, sidebar), so all use `light`.
- **Icons:** web icons come from `BrandMark` with `paint` (`og/brand-icon-paint.ts`: ink R on lime, `runkay-app-icon-lime.svg`): `/icon/32|192|512` (tab and PWA manifest), `/apple-icon` (square); `app/favicon.ico` regenerated with `node scripts/brand-favicon.mjs <web-url>`. Mobile: `node runkay-mobile/scripts/brand-icons.mjs` (Node of `.nvmrc`, imports the TS modules; sharp from the workspace) rewrites the legacy `mipmap-*/ic_launcher(_round).png`, the iOS `AppIcon.appiconset` PNGs (square, opaque) and adds the **Android adaptive icon** (`mipmap-anydpi-v26/ic_launcher(_round).xml`, lime `values/ic_launcher_background.xml`, `drawable/ic_launcher_foreground.xml` with the skew baked in, inside the 66 dp safe zone, also used as the monochrome layer).
- **Mascot:** `Mascot` (`size` = height, accessible name «Wiku») in web `ui/Mascot.tsx` and mobile `ui/Mascot/`, from `mascot-art.ts` (identical in both apps; a mobile test compares them); stories `Foundations/Illustrations` in both. Fur colors live in the new `illustration` group of `docs/design-system/tokens.json` (not generated into `tokens.css` or `tokens.ts`): illustration only. Placed on product screens only where the owner approved on 2026-12-20 (see «Wiku places» above).
- **Docs:** «Brand» section in `docs/design-system/index.html` (`#marca`: allowed backgrounds, minimum size, clear space, app icons, Wiku and its colors); the placeholder «R» in the Design System pages' header is now the R; inventory rows `Logo` and `Foundations/Illustrations`. E-mails are plain text with no mark: nothing to change in the backend.

## Previous task: rebrand-runkay
**The product is called Runkay** (2026-12-20). Instructions, owner's merge authorization and work log in [docs/rebrand-runkay/INSTRUCTIONS.md](rebrand-runkay/INSTRUCTIONS.md).

- **Contract:** `BRAND_NAME` (`@runkay/rules`) = «Runkay»; any new user-facing text uses it, and the guard tests in web, mobile and backend fail on the previous name in user-facing strings. `LEGAL_VERSION`, `GUARDIAN_CONSENT_VERSION` and `HEALTH_CONSENT_VERSION` = `2026-12-20` (clients send the constant: web and mobile pick them up when rebuilt; the API rejects older ones). The order e-mail moved to `events/domain/registration-order-mail.ts`.
- **Logo:** replaced by «La R veloz» in runkay-logo-mascot (see above for how the mark and icons are regenerated now).
- **Internal names kept the previous name** at the time; **reversed on 2026-12-20** by rename-internal-runkay (its section 3: nothing keeps the previous name). Then: (repositories, packages, the native app name, database and Docker names, migrations, cookie and storage keys, API paths, bundle IDs, WhatsApp template names). Renaming them (for example the GitHub repositories, which GitHub redirects) is a possible later step that only the owner decides.

## Previous task: events-brands
**Featured real events, Timón's space, brands, sponsors, podiums and brand subdomains** (2026-12-19, in progress, one branch per block). Instructions, owner's merge authorization and the work log in [docs/events-brands/INSTRUCTIONS.md](events-brands/INSTRUCTIONS.md).

- **Block A, brands:** **API contract change.** New module `/api/brands`: `GET /api/brands/manage?organizerId=` (organizer: own brands; super admin: all or one organizer's), `POST /api/brands` (`{ name, slug?, description?, website?, instagram?, facebook?, tiktok?, strava?, accent?, organizerId? }`; 409 at 5 brands or taken address), `GET /api/brands/{id}/manage`, `PATCH /api/brands/{id}` (also `status: active|hidden`), `PUT|DELETE /api/brands/{id}/{logo|cover}` (multipart `image`, PNG/JPEG ≤ 512 KB), public `GET /api/brands/{id}/{logo|cover}` and `GET /api/brands/{slug}` (404 when hidden). `EventDto` gains optional `brandId` (the chosen brand, even if hidden) and `brand: { id, slug, name, accent, logoUrl? }` (only while active). `POST /api/events` and `PUT /api/events/{id}` accept `brandId` (same organizer; `null` removes it; omitted: the organizer's only visible brand on create, unchanged on edit); 400 «La marca elegida no existe.», 403 another organizer's brand. Circuits: `brandId` in `POST /api/circuits`, `PATCH /api/circuits/{id}`, the managed circuit and summaries. Migration `CreateBrands1795600000000` gives every existing organizer one brand. `EnsureOrganizerBrand` / `defaultBrandOf` give importers and seeds the same default. Rules in `@runkay/rules` `brands.ts`. Mobile ignores the new fields.

- **Block B, sponsors per event:** **API contract change.** Public `GET /api/events/{id}/sponsors` → `[{ id, name, tier: 'principal'|'official'|'collaborator', url|null, logoUrl|null }]` by tier then order (404 unless the event is published or completed and its organizer active); `GET /api/sponsors?brand={slug}` (same shape, de-duplicated, max 30); `GET /api/sponsors/{id}/logo` (PNG, JPEG or sanitized SVG, sandbox CSP); `POST /api/sponsors/{id}/clicks` (204; 404 without link or non-public event; 30/min per IP; no IP or user stored). Management for the event's organizer or super admin under `/api/events/{id}/sponsors`: `GET manage`, `POST` (409 above 30), `PATCH|DELETE /{sponsorId}`, `PUT order` (`{ ids }`, every sponsor once, else 409), `PUT|DELETE /{sponsorId}/logo` (multipart `logo`; 413, 415, 422), `GET clicks` → `{ eventId, from, to, sponsors: [{ id, name, tier, hasLink, total, lastDays, daily: [{ day, count }] }] }`. Links are canonical `https://` of at most 300 characters (`normalizeSponsorUrl`; international hosts and `host:port` accepted); open them with `target="_blank" rel="sponsored noopener"`. Logos live at `sponsors/{eventId}/{sponsorId}/{16 hex}.{ext}`, one file per upload. Web reports clicks with `navigator.sendBeacon` to `/auspiciadores/{id}/clic`; mobile, if it shows sponsors later, calls `POST /api/sponsors/{id}/clicks`. Migration `CreateEventSponsors1795601000000`.

- **Block C, featured real events:** **API contract change.** `EventDto` gains `externalRegistration`, `timeUnknown`, `coverUrl` and `coverCredit`. `POST /registrations` and `POST /orders` answer 409 «Las inscripciones de este evento se hacen en la web oficial del organizador, no en Runkay.» for flagged events (mobile hides «Inscribirme»). New public `GET /api/events/past?limit=&sport=&city=` (published or completed, most recent first, no demo events) and `GET /api/events/:id/cover` (only with credit; `max-age=3600`; 404 `no-store`); `GET /api/events/:id` also serves completed events. Events with `timeUnknown` count as upcoming until the end of their Lima day (`@runkay/rules` `eventEndsAt`). Migrations `AddEventExternalRegistration1795602000000` and `AddEventTimeUnknown1795603000000`. **Every backend entry point now runs with `TZ=UTC`** (`utc-process.ts`, first import of `main.ts` and every script; a test enforces it): `events.date` is `timestamp` without zone and node-postgres wrote it in the machine's zone, so data written by a host-run API or script in Lima reads 5 h early from now on (the container was already UTC). Importer: `scripts/beta/import-featured-events.sh` (dry run; `--apply` writes), data in the git-ignored `imports/featured-events/events.json`, format in `imports/featured-events/README.md`.

- **Block D, Timón's space:** **API contract change.** `event_results.club` (nullable, migration `AddEventResultClub1795604000000`): the CSV upload accepts an optional «club» column (also «equipo»/«team», ≤ 80 characters, `@runkay/rules` `parseResultsCsv`); `GET /api/events/{id}/results` rows carry `club`, shown only next to a full name (a linked adult), never next to initials (minors and unlinked rows); `GET /api/events/{id}/results/manage` shows it to the organizer. `GET /api/brands/{slug}` adds `pastEventsWithResults` (ids of listed, published past events with official results). Importer: `scripts/beta/import-timon.sh` (`TZ=UTC`; dry run, `--apply`) = the featured-events importer with a Timón adapter (`src/scripts/beta/timon/source.ts`, owner defaults in `TIMON_RACES`) reading the git-ignored `imports/timon/timon.json`; results go through `EventResults.importOfficial` (`featured-events/results.ts`, tracked in `sourceSnapshot` under `results:<modalityId>`, app edits kept). Draft (political) races keep no results. **For block E:** podiums read official results of published events only; result sex and per-sex positions are not stored yet (still in `timon.json`; re-run the import once a column exists). Mobile: no change needed (club is optional and not shown).

- **Block E, featured podiums:** **API contract change.** Public `GET /api/events/{id}/podiums` (published or completed events of an active organizer; 404 otherwise), organizer/super admin `GET /api/events/{id}/podiums/manage` (no cache; per person `photoChoice`, `candidates`, `photoNote`), `PUT /api/events/{id}/podiums/{modalityId}/hidden` `{ hidden }`, `PUT /api/events/{id}/podiums/photos/{registrationId}` `{ mode: auto|photo|none, photoId? }` (400 not a candidate, 404 not on a podium, 409 minor or initials), public `GET /api/brands/{slug}/podiums` (generals of the last 3 events, no photos) and `GET /api/athletes/{slug}/podiums` (only if the passport is public). `PATCH /api/athlete/profile` takes `podiumPhotoHidden`. `event_results` gains `sex` and `sexFromProfile` (the CSV's optional «sexo» column wins; otherwise the linked profile's, replaced or cleared on relink/unlink); migration `AddPodiums1795605000000` (also `athlete_profiles.podiumPhotoHidden`, tables `hidden_podiums`, `podium_photo_choices`). `@runkay/rules` `podiums.ts` builds the podiums: Damas/Varones only when every row of the modality has a sex, otherwise one «General»; then each category's top 3; same time = same position unless official positions differ. Photos: adults with their own account who did not hide it, watermarked preview of an album photo with their confirmed bib (published events), organizer override per registration. Web share image `/eventos/{id}/podios/imagen` (1200×630, no people). Mobile: not changed (out of scope).

- **Block G, brand subdomains:** **no API contract change; web routing contract.** Off unless `RUNKAY_BRAND_ROOT_DOMAIN` is set (web, server only; unset in the beta). `runkay-web/proxy.ts` runs `brandHostRoute` (`src/infrastructure/brand-hosts/brand-host-routing.ts`) before the beta gate: `{slug}.<root>/` rewrites to `/marcas/{slug}`; `/eventos/{id}`, `/resultados`, `/podios`, `/podios/imagen`, share images, `/auspiciadores/{id}/clic`, `/media`, `/_next`, `/fonts`, `/beta`, `/health` and static files are served on the subdomain; any other path gets a 307 to the root domain; `www` a 308 to the root; reserved, malformed or nested subdomains a 404 (`@runkay/rules` `brandHostOf`). Pages learn the brand only from the request headers `x-runkay-brand-host` and `x-runkay-root-url`, which the proxy strips from incoming requests and sets itself (`currentBrandHost()`); the event, results, podiums and brand pages 404 when the content is not that brand's (`shownOnBrandHost`), so unknown subdomains 404 too. Views take an optional `rootUrl` (`PublicShell`, `EventDetailView`, `BrandPublicView`, `EventResultsView`, `EventPodiumsView`) and write global links with `siteHref(rootUrl, path)`; a new public page that should live on brand subdomains needs its path in `BRAND_SPACE_PATHS`, the `shownOnBrandHost` check and `rootUrl`. Sessions stay on the root domain (no shared cookie). Next quirk: Next's own request URL is the address the server listens on, so rewrites must keep `request.nextUrl`'s origin, and locally `next dev` must bind `-H localhost` (details in `docs/despliegue.md`). **Custom domains later (out of scope):** a brand's own domain (for example `timon.pe`) could map to its space the same way: store verified domains per brand (a TXT record proving ownership), add them to the Vercel project through its API, and in `proxy.ts` look the host up (a small cached `GET /api/brands/by-domain/{host}`) to get the slug, then route exactly like `{slug}.<root>`; links to global pages would still go to the root domain, and sign-in would stay there.

## Previous task: kits-circuits-mobile
**Kit pickup staff, circuits with standings, adult-only selfie search and the mobile app catch-up** (2026-12-19, **finished**: blocks A, B, C and D (steps 1–7) merged; branches `feat/kit-staff`, `feat/circuits`, `feat/adult-selfie`, `feat/mobile-catch-up-1` to `-7`). Instructions, scope and the per-block work log in [docs/kits-circuits-mobile/INSTRUCTIONS.md](kits-circuits-mobile/INSTRUCTIONS.md).

- **Block A, kit pickup staff (ROL-12, ESC-09):** rules `@runkay/rules` `event-staff.ts` (permission `kit_delivery`, limit 50, invitation 7 days, access days 2 by default and up to 30, `eventStaffStatus`, «Deshacer» 5 minutes, `staffKitSearch`). Backend: entities `event_staff_members` and `kit_delivery_log`, column `events.staffAccessDays` (migration `AddEventStaff1795598000000`); use cases `EventStaff` (`application/event-staff.ts`) and `EventKits` with `access()` (organizer or staff); controllers `event-staff.controller.ts` (`/events/:id/staff`), `staff-invitation.controller.ts` (`/staff-invitations/:token`, `/staff/events`) and `kit.controller.ts` (`@Authenticated()`, `?q=` for staff, `DELETE …/kits/:code/delivery`, `GET …/kit-deliveries`). Web: `KitScanner` (BarcodeDetector or `jsqr`), `KitDesk` (organizer vs staff), `EventStaffPanel`, `StaffInvitationView` (`/staff/invitacion`), `StaffEventsView` (`/dashboard/entrega-de-kits`), delivery log CSV route `/dashboard/eventos/{id}/kits/entregas`, «Kits» in the dashboard navigation for staff (`DashboardExtras`). `next.config.ts` now sends `camera=(self)` (was `camera=()`), so the scanner can open the camera. Demo seed: «Voluntaria de demostración» (`BETA_DEMO_STAFF_EMAIL`, optional).
- **Block C, adult-only selfie search:** rules `face-search.ts`: `RUNKAY_ADULT_SELFIE_MIN_AGE` (default 21, 18–99), `isAdultFace`, `faceImagesPerPhoto` (2 for adult-only albums), status `on` for events with minors when the album's adult-only option is on; consent version `2026-12-19` (the notice now mentions age estimation). Backend `modules/photos`: `photo_albums.faceSearchAdultsOnly` and `album_photos.facesSkippedAt` (migration `AddAlbumAdultSelfie1795599500000`); port `FaceSearch.detectFaces` and `indexWithAges` (Rekognition `DetectFaces`/`IndexFaces` with `AGE_RANGE`); `PhotoProcessor.maskFaces` paints over faces estimated under the minimum age before indexing, and a face that still comes back under it is deleted at once; photos with a confirmed bib of a modality with minors are skipped, and `cleanup()` re-checks bibs changed later; `saveFaces` is a conditional update (same album mode) and discarded results are deleted from Rekognition; a minor's selfie gets 422 `not_adult`; adult-only photos and searches count 2 images against the monthly cap (`GET /metrics/face-images` adds `pendingImages`). Web: «Búsqueda por selfie solo para adultos» in the album forms and detail (shown when the event has minors), notices in `SelfieSearchView` and the legal notice page, the double count in `ProviderCostsPanel`. Known small gap: `clear()` deletes the collection before our face rows, so a worker indexing in that window could leave orphan faces until the next clear.
- **Block B, circuits with standings (ESC-05, ESC-07):** rules `@runkay/rules` `circuits.ts` (points table 100, 90, 80, 72, 65, 59, 54, 50, 46, 43 then −2 down to 1, double final, best N, minimum stages, tie-breaks, `CIRCUIT_MIN_STAGES_TO_PUBLISH`, `suggestCircuitGroup`, `circuitDocumentKey`). Backend module `src/modules/circuits` (tables `circuits` and `circuit_stages`, migration `CreateCircuits1795599000000`; groups, rules and mappings in jsonb); standings computed on read from official, not hidden results (`application/circuit-standings.ts`); endpoints `/circuits` (organizer), `GET /circuits/:id`, `/events/:id/circuits`, `/organizers/:id/circuits`, `/athletes/:slug/circuits`, `/athlete/circuits`, `/athlete/dependents/:id/circuits`. Web: `Circuits/` components (`CircuitEditor`, `CircuitsListView`, `CircuitPublicView`, `CircuitStandings`, `AthleteCircuitsPanel`), routes `/dashboard/circuitos`, `/dashboard/circuitos/[id]`, `/circuitos/[id]`; «Fecha N de <circuito>» on events, circuits on the organizer page and passports. Beta import creates «Perú Trail Series 2025-2026» (first stage number 2); demo seed adds «Circuito de demostración».
- **Block D, mobile app catch-up (merged, one PR per step, runkay-mobile#9 to #15):** step 1, athlete profile and persons in care, reuses web's `/api/athlete/...` endpoints with no backend change (`src/infrastructure/api/athletes.api.ts`, `src/presentation/components/Athletes/`, screens `AthleteProfile`, `Dependent`, `NewDependent`, `Welcome`, `GuardianInvitation`; «Perfil» in the tab bar). `ApiError` now carries the API's per-field `errors` as `fields`. The app shows the welcome whenever an athlete's `onboardedAt` is empty. Step 2, registration: web's five-step wizard (`RegistrationWizard`, `CompanionForm`, `EventOrdersSummary`) on `POST /events/{id}/orders`; the old short form and `registerForEvent` are gone; `ApiError` also carries the response `body`; the `Wizard` organism has a `busy` prop. Step 3, Yape and «Mis inscripciones»: `MyRegistrationsScreen` («Inscripciones» tab), `YapePaymentStep`, `PaymentProofUpload`, `CancelRegistrationButton`, `TransferSlot` on web's endpoints; new native dependency `@react-native-clipboard/clipboard` (iOS needs `pod install`); multipart bodies in `api-client.ts` no longer get a JSON content type. Step 4, signing: `Documents/` (`DocumentSigningFlow`, `DocumentViewer`, `SignaturePad`, `SignedDocumentsList`), `DocumentSigningScreen`, `src/infrastructure/files/pdf-download.ts`; native `react-native-pdf` and `react-native-blob-util` (iOS `pod install`); the app sends `User-Agent: RunkayApp (…)`, read by `@runkay/rules` `deviceSummary`. Step 5, kits: `KitQr`, `KitDesk`, `KitScanner`, `EventStaffPanel`, `StaffEventsView`, `StaffInvitationView`, `kits.api.ts`, `staff.api.ts`, `camera-permission.ts`; native `react-native-camera-kit` (iOS `pod install`); Android declares `CAMERA`, so every camera use must ask first; the dashboard also calls `GET /api/staff/events`. Step 6, photos: `Photos/` (`EventPhotosView`, `AlbumGallery`, `SelfieSearchView`, `PhotoRemovalForm`) on web's public photo endpoints; **the app never shows prices or purchase links** (store rules; buying stays on web). Step 7, notices: `NotificationBell` in the dashboard `TopBar` (`notifications` slot), `useNotifications` (reloads on focus and foreground, ignores stale loads), `notification-links.ts` maps web paths to app screens (other hosts are never opened); the WhatsApp opt-in in «Tus datos». No push notifications. **The app has no deep links yet:** a guardian invitation is accepted in the app by pasting the email link («Abrir una invitación»); Android App Links and iOS Universal Links for `/apoderados/invitacion`, `/staff/invitacion` and the sign-in code are a later step.
- **Beta gate and the mobile app (proposal for the owner, not built):** with `RUNKAY_BETA_MODE=true` the API answers only calls signed with `x-runkay-proxy-key` (`beta-gate.ts`), which the web server adds after the person types `RUNKAY_BETA_ACCESS_CODE`. The app calls the API directly, so **it cannot reach the beta API**, and the proxy key must never ship inside the app (anyone can extract it from the APK). Safe option: a new `POST /api/beta/app-session` (open path, rate-limited per IP like sign-in) that takes the same access code and returns a short-lived signed token (HMAC with a new `RUNKAY_BETA_APP_SECRET`, 7 days, `aud=app`); the gate accepts either the proxy key or a valid token in its own header; the app asks for the code once on its first screen, keeps the token in the secure store and asks again on 403. Rotating the access code or the secret closes every app session. Until the owner approves it, test the app against a local or non-beta API.
- **API contract change for mobile (block D):** `GET /api/events/:id/kits` is open to any signed-in account with access (organizer, super admin or staff) and returns `access`, `byStaff`, and per kit `deliveredBy` and `canUndo`; for staff, `registrations` holds only the matches of `?q=`.

## Previous task: private online beta (beta-launch)
**Private beta with the Perú Trail Series 2026 events** (2026-12-17, in progress; branch `feat/beta-launch` in the platform, backend and web). Instructions, owner's decisions and the per-block work log in [docs/beta-launch/INSTRUCTIONS.md](beta-launch/INSTRUCTIONS.md); run with `/beta-launch`. Tag `pre-beta-launch` in each merged repo marks the state before the first merge. Written in English (owner's language rule of December 17).

- **Block A:** [OWNER_SETUP.md](beta-launch/OWNER_SETUP.md) and `env-beta.example`. No `.env.beta` yet: nothing is deployed.
- **Block B, beta gate:** `@runkay/rules` `beta.ts` (`isBetaMode`, `BRAND_NAME`, gate copy, limits). Web: `runkay-web/proxy.ts`, `/beta`, `src/infrastructure/beta/beta-access.ts` (signed cookie, `safeReturnPath`), `BetaBanner` in the root layout, `app/robots.ts`, `/media/...` for API images (`apiAssetUrl` now returns `/media/...`), `serverApiFetch` and `proxyKeyHeaders`: **every server call to the API carries `X-Runkay-Proxy-Key`; a new raw `fetch` to the API must use `serverApiFetch`.** API: `betaGate` middleware in `configureApp`, `BetaModule` with `POST /api/beta-access`. **Contract (for Mobile):** with the beta on, the API refuses the app (403); with it off, nothing changes.
- **Block C, Perú Trail Series import:** backend `src/scripts/beta/` (`import-peru-trail-series.ts`, `beta-import.module.ts`, `peru-trail-series/` with `source.ts`, `page-text.ts`, `plan.ts`, `site.ts`, `importer.ts`), migration `AddEventSourceKey1795594000000` (`events.sourceKey`), platform `scripts/beta/import-peru-trail-series.sh`. Web: `EventDetailView` splits the description into the lead and «Sobre el evento» (`descriptionParagraphs`, `textWithLinks` in `public-events.ts`). **Contract:** `sourceKey` is not exposed by the API; Mobile shows the description as plain text (one block), which is fine.
- **Block D, photo import:** backend `src/scripts/beta/import-album-photos.ts` and `album-photos/`; migration `AddPhotoImportFields1795595000000` (`album_photos.sourceHash`, `photo_bibs.confidence`); `BibReader.read` now returns `{ bib, confidence }[]` and has `paid` (Rekognition counts against the `face_image` cap); `PhotoBibs.confirmHighConfidence`; `PhotoUploads.upload` takes an optional `sourceHash`. Rules: `bib-autoconfirm.ts`, `faceSearchPanelMessages`. Web: the confirm button in `AlbumDetailView`. **Contract:** new endpoint `POST /api/albums/:id/bibs/confirm-high-confidence`; photo DTOs do not expose the confidence. Mobile has no album panel, so nothing changes there.
- **Block E, watermark per album and no more placeholder domain:** rules `watermarkLabel`, `watermarkTextProblem`, `WATERMARK_TEXT_MAX_LENGTH` in `photos.ts` (`PHOTO_WATERMARK_TEXT` is gone). Migration `AddAlbumWatermark1795596000000` (`photo_albums.watermarkText` and `watermarkApplied`, `album_photos.watermarkStale`; every ready photo is marked once so the queue redoes the previews with the old placeholder domain from the originals). `PhotoProcessing.runOnce` uses leftover room for stale watermarks, holding each photo with a lease on `claimedAt` (a failed write is retried when the lease runs out), and every 5 minutes compares each album's label with `watermarkApplied`, so a renamed organizer or photographer also redoes the previews; originals are never rewritten. The super administrator's email is `RUNKAY_ADMIN_EMAIL` (default `admin@runkay.test`), and the old default password is refused by role, not by email. **Contract:** `AlbumDto` gains `watermarkText` and `watermark`; `POST`/`PATCH /api/albums` accept `watermarkText` (≤ 80, empty = default). Web: «Texto de la marca de agua» in the album form. Mobile: only a story link. On start the seed moved an account with the previous default admin address to `RUNKAY_ADMIN_EMAIL` (or, if that email was taken, to `retired-admin-<id>@runkay.invalid`), so nobody who registered that domain could reset its password; that one-time move was removed in December 2026.
- **Block F, demo accounts:** backend `src/scripts/beta/seed-beta-demo.ts` and `demo/` (`beta-demo-plan.ts`, `beta-demo-seeder.ts`, `beta-demo-context.ts`); e2e `test/beta-demo.e2e-spec.ts` (one flow per profile). Web: `initialParticipants`/`participantsChosen` in `registration-wizard.ts`. Platform: `scripts/beta/seed-beta-demo.sh`, [DEMO_SCRIPT.md](beta-launch/DEMO_SCRIPT.md), [OWNER_TODO.md](beta-launch/OWNER_TODO.md) (everything that depends on the owner), `render.yaml` region Virginia, and Vercel scripts that use the signed-in CLI when there is no `VERCEL_TOKEN`. No API contract change. Merged: [runkay-backend#29](https://github.com/jdanielarenasv/runkay-backend/pull/29) (`b57a98df`), [runkay-web#38](https://github.com/jdanielarenasv/runkay-web/pull/38) (`38d1405`).
- **Block G, WhatsApp notices:** backend `src/modules/whatsapp-notices/` (queue table `whatsapp_notices`, worker, Meta and log senders, `GET /metrics/whatsapp-notices`), hooks in `registration-orders.ts`, `event-reminders.ts` (documents pending and the day-before reminder) and `photo-albums.ts`; rules `whatsapp-notices.ts` and the notice cap in `usage-limits.ts`. **API contract change:** the own athlete profile gains `whatsappNotices` (PATCH accepts it, 400 in `errors.whatsappNotices` without a phone) and `whatsappNoticesAt`. Web: the checkbox in «Tus datos» and two cards in «Servicios que paga Runkay». Mobile has no opt-in yet. Templates for the owner: [whatsapp-templates.md](beta-launch/whatsapp-templates.md). Merged: [runkay-backend#30](https://github.com/jdanielarenasv/runkay-backend/pull/30) (`cf3cc7dd`), [runkay-web#39](https://github.com/jdanielarenasv/runkay-web/pull/39) (`81f9321`).

## Earlier task
**Cobros con Yape, firma de documentos, código por WhatsApp y fotos sin comisión** (2026-12-17, en curso; rama `feat/cobros-firmas` en plataforma, backend y web). Instrucciones, decisiones del dueño y bitácora por bloque en [docs/cobros-firmas/INSTRUCCIONES.md](cobros-firmas/INSTRUCCIONES.md). Se lanza con `/cobros-firmas`. Etiqueta `pre-cobros-firmas` en cada repo con el estado anterior al primer merge.

- **Bloque A, fotos sin comisión:** `DEFAULT_PHOTO_COMMISSION_PERCENT = 0` en `@runkay/rules` y `photoCommissionNotice(percent)` («Runkay no cobra comisión: recibes el 100 % de cada venta.»). `GET /api/metrics/photographer` y `GET /api/photo-earnings` suman `commissionPercent` (la vigente): el panel del fotógrafo y sus ganancias muestran el aviso según ese valor. Los pedidos guardan su porcentaje; los de antes conservan el suyo (prueba e2e cambiando la variable a mitad del pedido). **Contrato (para Mobile):** solo un campo nuevo en esas dos respuestas.
- **Bloque B, código por WhatsApp con Meta y tope de gasto:** adaptador `meta` en `runkay-backend/src/modules/auth/infrastructure/meta-one-time-code-sender.ts` (Graph `v27.0`, plantilla de autenticación; variables `RUNKAY_META_WA_*` y `RUNKAY_META_GRAPH_VERSION`). El puerto envuelto `LIMITED_ONE_TIME_CODE_SENDER` (`application/daily-code-limit.ts`) reserva cada código en `provider_usage` (tabla nueva, clave servicio + período) antes de enviarlo y lo devuelve si el envío falla. Al llegar al tope responde 429 con `dailyLimit: true` y avisa una vez por día con `AdminAlerts` (`notifications/application/admin-alerts.ts`, avisos `admin_alert`, reutilizable por otros topes). El adaptador `log` no cuenta. `GET /api/metrics/phone-codes` alimenta `ProviderCostsPanel` en Inicio del super administrador. **Contrato (para Mobile):** `POST /api/auth/phone/start` puede responder 429 con `dailyLimit: true` y el mensaje de `phoneSignInMessages.daily_limit`; aviso nuevo `admin_alert` en la campana.
- **Bloque C, Yape con QR y lectura de la captura:** QR de Yape del organizador y del fotógrafo (puerto `YapeQrImage` con `sharp` + `jsqr`, `shared/application/yape-qr-codes.ts`, tokens `ORGANIZER_YAPE_QR` y `PHOTOGRAPHER_YAPE_QR` exportados por `UsersModule` y `PhotosModule`; columna `yapeQrKey`). Lectura de capturas: puerto `PAYMENT_PROOF_READER` (exportado por `EventsModule`; adaptadores `tesseract` y `none`, `RUNKAY_PAYMENT_PROOF_READER`), caso de uso `PaymentProofReadings` y `PaymentProofWorker` (cada 5 s y al subir). Reglas en `@runkay/rules` (`payment-proofs.ts`, `yape-qr.ts`). Migración `AddYapePayments1795591000000` (solo agrega columnas e índices). El bloque E reutiliza el lector y el QR del fotógrafo. **Contrato (para Mobile):** `payment` (`PaymentInstructions`) suma `yapeQr: boolean`; las órdenes que ve el organizador suman `proofReading`; los perfiles de organizador y fotógrafo suman `yapeQr` y sus `PUT` lo aceptan y lo ignoran; `GET /api/metrics/organizer` suma `paymentProofs`; endpoints nuevos `PUT/GET/DELETE /api/users/organizers/me/profile/yape-qr`, `PUT/GET/DELETE /api/photographers/me/yape-qr` y `GET /api/registration-orders/{id}/yape-qr`. Mobile no muestra el QR ni la lectura todavía (fuera del alcance).
- **Bloque D, firma electrónica de documentos:** módulo `documents` en la API (`runkay-backend/src/modules/documents`): entidades `event_documents`, `event_document_versions`, `document_signatures` (evidencia, solo se agrega) y `document_signing_codes`; puertos `DOCUMENT_STORE`, `PDF_DOCUMENTS` (pdf-lib: revisa el PDF y agrega la «Hoja de firmas») y `SIGNATURE_IMAGES` (sharp); casos de uso `EventDocuments` (organizador), `DocumentSigning` (deportista: código y firma), `SignedDocuments` (enlaces que vencen y verificación) y `SignatureStatus` (exportado: lo usan inscritos y kits). El código va por correo o, sin correo, por `LIMITED_ONE_TIME_CODE_SENDER`. Reglas en `@runkay/rules` (`document-signing.ts`). Migración `CreateEventDocuments1795592000000` (solo crea). Web: `/dashboard/eventos/{id}/documentos`, `/dashboard/inscripciones/firmar`, `/verificar/{código}` y el visor con `pdfjs-dist` (worker servido por la web). **Contrato (para Mobile):** la lista de inscritos del organizador suma `signaturesPending?` y las inscripciones de kits suman `signaturesPending`; endpoints nuevos `/api/events/{id}/documents…`, `/api/document-signing…`, `/api/document-versions/{id}/pdf` y `/api/document-signatures…` (ver FEATURES.md). Mobile no firma todavía: un deportista que solo usa la app firma desde la web.
- **Bloque E, fotos por Yape directo al fotógrafo:** `PaymentPort` pasa a `PhotoPayments` (`yapeDirect` siempre y `simulated` solo fuera de producción con `RUNKAY_PAYMENT_PROVIDER=simulated`, para fotógrafos sin Yape); `paymentForAlbum` decide. El lector y el trabajador de capturas se movieron a `shared/` (`payment-proof-readings.ts`, `payment-proof-worker.ts`) con `payeeId` y `holderOf`; `PhotosModule` arma los suyos (`PHOTO_PROOF_READINGS`, `PHOTO_PROOF_WORKER`) y la huella repetida se busca en las dos tablas (`shared/infrastructure/proof-images.typeorm.ts`). Reglas en `@runkay/rules` (`photo-orders.ts`: estados `in_review` y `rejected`, `PHOTO_SALES_SOON`, `photoOrderCommissionPercent`). Migración `AddPhotoYapePayments1795593000000` (solo agrega). Web: `PaymentProofReview` sale de `OrderReviewPanel` y lo usa también `PhotographerOrdersPanel`; `YapePaymentStep` y `PaymentProofUpload` aceptan a quién se paga y adónde se sube. **Contrato (para Mobile):** `PhotoOrderStatus` suma `in_review` y `rejected`; `paymentProvider` puede ser `yape-direct`; los pedidos suman `payment?`, `proofUploadedAt`, `operationNumber` y `rejectionReason`; los álbumes de la galería suman `forSale`; `POST /api/photo-orders` responde 409 si el fotógrafo no vende; los totales de `GET /api/photo-earnings` suman `paidDirect` y `GET /api/metrics/photos` suma `balance` (las ventas por Yape directo quedan `paidDirect` en `photo_ledger_entries` y no suman al saldo por liquidar); endpoints nuevos `GET /api/photo-orders/{id}/yape-qr`, `POST/GET /api/photo-orders/{id}/payment-proof`, `POST /api/photo-orders/{id}/confirm`, `POST /api/photo-orders/{id}/reject` y `GET /api/photographers/me/photo-orders`. Mobile no vende fotos (sin cambios).
- **Bloque F, tope mensual de la búsqueda por selfie:** `FaceImageQuota` (`photos/application/face-image-quota.ts`) reserva cada imagen en `provider_usage` (servicio `face_image`, periodo `AAAA-MM`) antes de llamar a Rekognition, con `AdminAlerts` al 80 % y al 100 % (claves `face-images-80:<mes>` y `face-images-limit:<mes>`). `FaceIndexing` toma solo las fotos que caben y reserva exactamente esas; si la reserva falla, las devuelve a la cola (`FaceStore.unclaim`) sin gastar intentos. `SelfieSearch` reserva una imagen por búsqueda y la devuelve si no llega al servicio. `PublicGallery` apaga `selfie.available` al tope. Reglas en `@runkay/rules` (`usage-limits.ts`: `RUNKAY_FACE_MONTHLY_IMAGE_LIMIT`, `RUNKAY_FACE_COST_USD`, umbrales y avisos). Sin migración: la tabla ya existía. **Contrato (para Mobile):** endpoint nuevo `GET /api/metrics/face-images`; `faceSearch.paused` nuevo en `GET /api/albums/{id}` (encendida, pero en pausa por el tope); `faceSearchMessages.unavailable` cambió de puntuación («…por ahora; busca por tu número de dorsal.»). Mobile no busca por selfie.

### Antes: Limpieza de ramas y capturas del portafolio** (2026-12-16, a pedido del dueño; [runkay-platform#31](https://github.com/jdanielarenasv/runkay-platform/pull/31) merge `8da4dbd0` y el PR de la plataforma con esta nota).

- **Ramas:** cada repositorio queda solo con su rama principal (`main` en plataforma, backend y mobile; `master` en web), en local y en GitHub. Se borraron 75: 74 ya integradas (72 con su PR fusionado y dos de mobile que solo existían en local) y `portafolio-capturas` de runkay-web, que nunca se integró. Antes de borrar cada una se comprobó que su último commit estuviera en la rama principal. Los PR siguen en GitHub y la etiqueta `pre-rediseno-acceso` sigue en los cuatro repos. **Las ramas que nombra este archivo ya no existen:** búscalas por su PR.
- **`gh-pages` se queda** (decisión del dueño): publica https://jdanielarenasv.github.io/runkay-platform/ con el design system y los diagramas. No la borres en una limpieza.
- **Capturas del portafolio:** las 10 capturas de web, app móvil y Storybook del 12 de diciembre solo estaban en `portafolio-capturas`. Ahora viven en [docs/portafolio/](portafolio/README.md), con un README de qué muestra cada una. Como la plataforma es pública y runkay-web es privado, se revisaron antes de subirlas: portadas ilustradas, sin fotos de personas, y datos ficticios del seed.
- **Demo:** se borró de la base de la demo la cuenta de prueba «Prueba Celular» (`+51 900 000 999`) con sus sesiones, su aceptación de términos, su perfil y los códigos de ese número ([runkay-platform#30](https://github.com/jdanielarenasv/runkay-platform/pull/30) merge `14455a9f` lo anota en la bitácora). Lucía conserva su celular.
- **Permisos de Claude Code:** los personales van en `.claude/settings.local.json`, fuera de Git; `.claude/settings.json` se compartiría con todo el repo. El permiso de Claude en Chrome para `localhost:3100` (la web de la demo) se movió ahí.
- **Verificación:** CI de la plataforma en verde en #31 y en `main` después del merge.

### Antes: Logs de desarrollo sin datos sensibles (2026-12-16; [runkay-backend#17](https://github.com/jdanielarenasv/runkay-backend/pull/17) merge `ca01645a` y [#18](https://github.com/jdanielarenasv/runkay-backend/pull/18) merge `3e11a8d3` (la prueba quita los colores de la terminal: en CI TypeORM pinta el SQL), [runkay-web#27](https://github.com/jdanielarenasv/runkay-web/pull/27) merge `1d622e14` y [runkay-platform#29](https://github.com/jdanielarenasv/runkay-platform/pull/29) merge `74cd01e7` con las referencias).

Al probar la entrada con celular en la demo, los logs de desarrollo guardaban celulares completos, códigos, hashes y tokens, contra la regla del rediseño.

- **Backend:** `QueryLoggerWithoutParameters` (`src/shared/infrastructure/query-logger.ts`) escribe las consultas de TypeORM sin sus parámetros y tapa el valor que Postgres cita en un error (`invalid input syntax for type uuid: "…"`). `databaseConfig` lo usa en todos los entornos; las consultas solo se ven en desarrollo, como antes.
- **Web:** `next.config.ts` apaga `logging.serverFunctions` (los argumentos de las acciones) e ignora las visitas con `token`, `clave`, `firma`, `code`, `state` o `codigo` en la URL, también codificados dentro de `volver`.
- **Regla:** un parámetro nuevo con un secreto en la URL de la web se agrega a `secretQueryParams` en `next.config.ts` y a `src/next-config.test.ts`.
- **Verificación:** lint, tipos, pruebas y build de web y backend (8/8), e2e del backend 68/68 en una base desechable, y en vivo en la demo: una entrada con celular deja 0 números completos, 0 parámetros y 0 hashes en `backend.log`, y 0 acciones o tokens en `web.log`. La línea «[solo desarrollo] Código para +51 9•• ••• 101…» del adaptador `log` sigue: es intencional.

### Antes: Rediseño del acceso y entrada con celular (2026-12-16; rama `feat/rediseno-acceso` en plataforma, backend, web y mobile; PR: [runkay-backend#16](https://github.com/jdanielarenasv/runkay-backend/pull/16), [runkay-web#26](https://github.com/jdanielarenasv/runkay-web/pull/26), [runkay-mobile#7](https://github.com/jdanielarenasv/runkay-mobile/pull/7) y [runkay-platform#28](https://github.com/jdanielarenasv/runkay-platform/pull/28); integrados con merge commit tras la confirmación del dueño, con la etiqueta `pre-rediseno-acceso` en los cuatro repos para volver atrás). Instrucciones, supuestos, proveedores y pendientes en la bitácora de [docs/rediseno-acceso/INSTRUCCIONES.md](rediseno-acceso/INSTRUCCIONES.md).

- **Web, acceso:** `/login` y `/login?registro=1` según las cuatro referencias (`AuthPageLayout`, `AuthForm`, `SignInOptions`, `auth.css`). Formas de entrar arriba (3 × 2 con «Celular»), correo debajo; panel con curvas de nivel, disciplinas, foto y la tarjeta del próximo evento (login) o beneficios (registro). En celular, cabecera de 250 px. Sin casilla «Mantener sesión» (la sesión dura 7 días fijos).
- **Web, celular:** `/login?celular=1` (`PhoneCodeForm`: número con +51 y canal; código en 6 casillas, reenvío con cuenta regresiva, cambiar número), `/login/completar` con `PhoneSignUpForm` cuando el intento viene del celular (cookie `runkay_signup` con `provider: 'phone'` y el número enmascarado) y «Celular para entrar» en «Mi cuenta» (`AccountPhonePanel`). Acciones en `src/presentation/actions/phone-actions.ts` (solo muestran mensajes conocidos de la API) y cliente en `src/infrastructure/api/phone.api.ts`.
- **Design System:** átomos `SignInButton` y `ContourPattern`, moléculas `CodeInput` y `PasswordStrength`; `Input` (`fieldSize="lg"`, `leading`, `labelAside`, `ref`), `PasswordInput` (ojo en `lg`), `Button` (`trailingIcon`), `Chip` (`as="span"`), íconos `arrow-right` y `smartphone`. Todos solo Web por ahora, con historia e inventario.
- **Reglas:** `packages/rules/src/phone-sign-in.ts` (6 dígitos, 10 min, 5 intentos, reenvío a 30 s, 5 por hora, canales, mensajes) y `passwordStrength`. **Regla:** los mensajes del celular viven ahí; API y web los importan.
- **Backend:** `OneTimeCodeSender` con adaptadores `log` (solo fuera de producción) y `webhook` (`RUNKAY_PHONE_CODE_*`, en `docs/despliegue.md`), migración `AddPhoneSignIn1795589000000` (no destructiva: `users.email` opcional, `users.phone` único, `phoneVerifiedAt`, tabla `phone_sign_in_challenges`), siete endpoints con Swagger y e2e `test/phone-sign-in.e2e-spec.ts`. Seed: Lucía Quispe con `+51900000101`.
- **Cambio de contrato para Mobile (anotado aquí por la regla de varias sesiones):** `email` de la cuenta puede ser `null` y `/auth/me` suma `phone`. Mobile ya acepta los tipos; no tiene la entrada con celular.
- **Probar en local:** en `/login?celular=1` escribe `900000101` (Lucía) o cualquier `9XXXXXXXX`; el código sale en el log del backend (`[solo desarrollo] Código para +51 9•• ••• 101 por WhatsApp: 123456`).
- **Verificación:**
  - `npm run verify` 14/14: rules 184, backend 360, web Vitest 257 y mobile 574.
  - Historias 854/854.
  - e2e del backend 68/68 (22 suites) contra una base desechable.
  - `docker compose config` sin errores.
  - Capturas a 390 y 1440 px (web compilada + API de la rama en puertos aparte) en `docs/rediseno-acceso/capturas/`, fuera de Git.
  - `/code-review` de web y backend: se arreglaron cinco hallazgos y tres riesgos de seguridad quedaron para el dueño (en la bitácora).
- **Node:** usa el de `.nvmrc` (22.20). Con 22.12, `test:stories` falla al cargar `@tailwindcss/postcss` («require() of ES Module»).
- **Pendientes:** proveedor real y su plantilla de WhatsApp (dueño); agregar correo o contraseña a una cuenta creada con el celular; Mobile sin entrada con celular.

### Antes: Next 16.5.2 y Storybook 10.6/10.7 (2026-12-16; [runkay-web#25](https://github.com/jdanielarenasv/runkay-web/pull/25), [runkay-backend#15](https://github.com/jdanielarenasv/runkay-backend/pull/15), [runkay-mobile#6](https://github.com/jdanielarenasv/runkay-mobile/pull/6) y el PR de la plataforma con el lockfile).

- **Web:** `next` y `eslint-config-next` 16.5.2; Storybook 10.6.10 (la 10.2 no funciona con Next 16.5: 309 historias fallaban en `useRouter`). `react` y `react-dom` quedan fijos en 19.2.3, igual que mobile: el workspace comparte un solo React y npm intentaba subir `react-dom` a 19.3 sin `react`.
- **Se quitó `HydrateWhenParsed`:** Next 16.5.2 trae React 19.3 canary, que regresa el cursor de hidratación al retomar un elemento suspendido. Sin el componente, 0/122 recargas con error (con 16.1.6 eran 9/20); `/`, `/eventos` y `/creditos` 0/20 cada una; `next start` 0/48.
- **Config de Next:** `turbopack.root` apunta a la plataforma (`next` vive ahora en el `node_modules` de la raíz; sin esto Turbopack no lo encuentra). `agentRules: false` y `experimental.agentUpgrade: false`: `next dev` 16.5 escribía su propio `runkay-web/AGENTS.md`. El «⨯ agentUpgrade» del arranque solo dice que está apagado.
- **`instrumentation.ts`** importa la verificación de variables de producción (`src/infrastructure/config/check-production-env.ts`) solo en el runtime de Node; así el bundle de Edge no avisa por `process.exit`. Sigue saliendo con 1 sin las variables.
- **Lint nuevo (react-hooks 7.1, `set-state-in-effect`):** `BibTagger` y `Select` ajustan su estado durante el render en vez de en un efecto.
- **Guion de la demo:** capturas con `caret: 'initial'`. Con el valor por defecto Playwright escribe `caret-color` en los inputs y, si la página aún no hidrató (`next dev` en frío), React reporta un error de hidratación que ningún usuario ve.
- **Backend:** typescript-eslint 8.76 (lo trae `eslint-config-next` y se comparte en la raíz) marca 22 aserciones innecesarias; se quitaron, y `photo-order.controller.ts` tipa las negativas por tipo sin cast. `sharp-photo-processor.spec.ts` tiene 30 s de timeout (con la máquina cargada pasaba de 5 s).
- **Mobile:** Storybook 10.6.10 (núcleo compartido con web) y `@storybook/react-native` 10.7.3; `.storybook/main.js` usa `deviceAddons`. `storybook.requires.ts` se regenera (ignorado en Git y en ESLint junto al `.js`). **Sin probar en emulador ni dispositivo**: solo el bundle de Android con Metro (13 MB) y las pruebas.
- **Raíz:** `ajv-keywords ^3.5.2` como devDependency de la plataforma para que la raíz quede con ajv 6 y `ajv-keywords` 3 (backend) y la versión 5 se anide con ajv 8 bajo `schema-utils`. Sin esto, el build de web fallaba con «Cannot find module 'ajv/dist/compile/codegen'».
- **Aviso conocido:** `npm ls` marca el peer `eslint >=9` de `eslint-config-next` contra el ESLint 8 de la raíz (backend y mobile). Web usa su ESLint 9 anidado; no afecta.
- **Fuera:** majors de Storybook 11, ESLint 10, TypeScript 7 y Vitest 5.
- **Verificación:** web lint, `tsc`, Vitest 250, historias 811/811, guion 11/11 en frío (dos corridas), `next build` y la imagen Docker `healthy`; backend lint, build y 336 pruebas; mobile lint, typecheck y 574 pruebas.

### Antes: Demo del deportista: error de hidratación de la portada al recargar** (2026-12-16, [runkay-web#24](https://github.com/jdanielarenasv/runkay-web/pull/24), merge `0f9be35`).

- **Causa (solo `next dev`):** con los scripts en caché, Next empieza a hidratar antes de que el navegador ejecute los `self.__next_f.push(...)` del final del HTML. En desarrollo, la salida de cada componente de servidor va en su propia fila RSC; la de `PublicHeader` todavía no está y React se suspende dentro de `div.home` (o `div.site`). Al retomarlo, React 19.2.3 lo vuelve a reclamar sin regresar el cursor de hidratación y reporta «+ div.home / - a.site-skip». Pasaba en cualquier recarga con caché (≈1 de 4 en `/`, a veces en `/eventos`), no solo con `location.href`. En producción no pasa (0/90): las filas no se separan.
- **Arreglo (web):** `Navigation/HydrateWhenParsed.tsx` en `app/layout.tsx`. Fuera de producción, si el documento se está leyendo, se suspende hasta `DOMContentLoaded` (tope de 1 s); suspenderse en un componente y no en un elemento HTML evita el error de React. **Regla:** no quitarlo mientras Next traiga React 19.2.3; al subir Next, probar recargas con caché en `/` antes de retirarlo. Retirado en runkay-web#25 con Next 16.5.2.
- **Verificación:** sin el cambio 9/20 recargas con error; con él 0/20, y 0/120 en todas las variantes (incluido `location.href = '/'` desde varias páginas). Build de producción 0/60. Vitest 254, historias 811/811, guion 11/11.

### Antes: Demo del deportista: migas de pan sin recargar la página (2026-12-16, [runkay-web#23](https://github.com/jdanielarenasv/runkay-web/pull/23), merge `f973312`).

- **Causa:** las 14 vistas públicas usaban `Breadcrumbs` sin `linkAs`; «Inicio» recargaba la portada entera y, en `next dev`, esa recarga mostraba a veces el error de hidratación de arriba.
- **Arreglo (web):** `Navigation/SiteBreadcrumbs.tsx`, un adaptador de cliente que le pasa `NextLink` a `Breadcrumbs`, como `AppPageHeader`. Es de cliente porque una vista del servidor no puede pasarle `NextLink` como prop a un módulo de cliente («Functions cannot be passed directly to Client Components»). **Regla:** las vistas de producto usan `SiteBreadcrumbs` (lo vigila `breadcrumbs-links.test.ts`).
- **Corrección:** el «404 en `/dashboard/reportes`» anotado antes no era un error. Esa dirección no existe (solo `/dashboard/reportes/[reporte]`, que descarga cada CSV) y nada la enlaza.

### Antes: Demo del deportista: aviso de View Transition en la consola (2026-12-16, [runkay-web#22](https://github.com/jdanielarenasv/runkay-web/pull/22), merge `97d16fc`).

- **Causa:** `public-site.css` activaba `@view-transition` (transición entre documentos) solo en las páginas con `PublicShell`. En una carga completa hacia una página sin él, como `/eventos` → `/login`, Chrome la abortaba y dejaba «InvalidStateError: Transition was aborted… opt-in disabled» en la consola.
- **Arreglo:** se quitó. Moverla a `app/globals.css` no bastó: Chrome la seguía abortando a menudo aunque las dos páginas la activaran (4 de 5 veces, con la regla ya cargada). Next cambia de página sin recargar, así que el efecto solo se veía en recargas completas.
- **Verificación:** recorrido de cuatro navegaciones completas con Playwright, dos veces: sin el aviso. `turbo run lint typecheck test build --filter=runkay-web` 5/5.
- **Visto de paso:** un error de hidratación en la portada al recargarla entera. Se llegaba con las migas de pan; se arregló en runkay-web#23 (arriba).

### Antes: Demo del deportista: el «1 Issue» de `next dev` (2026-12-16, rama `fix/demo-dev-issues` en web y plataforma; [runkay-web#21](https://github.com/jdanielarenasv/runkay-web/pull/21), merge `24b90d4`).

- **Causa:** dos errores de hidratación por fechas con hora. React los informa como «Recoverable Error» y Next los muestra en el globo rojo «1 Issue», aunque `devIndicators` esté apagado.
  - El plazo para ceder en `TransferSlot` y `/ceder-cupo` usaba `dateStyle: 'long'` + `timeStyle: 'short'`. Node escribe «31 de diciembre de 2026, 8:00 a. m.» y Chrome 159 «… de 2026 a las 8:00 a. m.».
  - La columna «Inscrito» de la tabla de inscritos y «Entregado el…» en Kits: Node pone un espacio de no separación en «a. m.» y el navegador uno normal.
  - El «Functions cannot be passed directly to Client Components» del registro de la web era de una corrida vieja (el registro de `.demo/web.log` se acumula entre arranques) y no se reproduce.
- **Arreglo (web):** `formatPeruDateAtTime` («31 de diciembre de 2026 a las 8:00 a. m.», con «a la 1:00») y `formatPeruShortDateTime` («4 dic., 05:27 a. m.») en `ui/Typography.tsx`, con espacios normales y probados. Lo usan `TransferSlot`, `RegistrationTransferView`, la acción de ceder el cupo, `RegistrationsTable` y `KitDesk`. **Regla:** una fecha con hora que se dibuja en un componente de cliente usa los `formatPeru*` de `ui`; no se arma con `Intl` en el componente.
- **Guion:** `capture()` falla si se ve el globo de Next (`expectNoDevIssues`).
- **Verificación:** `tsc`, lint, Vitest 249, historias 811/811 y guion de la demo 11/11 tras `npm run demo -- --reset`. Recorrido con Playwright de 27 páginas públicas y con sesión (deportistas y organizador) a 390 y 1440: sin globo.
- **Visto de paso:** el aviso de View Transition se arregló después, en runkay-web#22.

### Antes: Demo del deportista, P2: ceder el cupo
Rama `feat/demo-deportista-transfer` en backend, web y plataforma. PR y merge: ver la bitácora.

- **Backend:** migración `AddRegistrationTransfers1795588000000` (nueva y no destructiva): `events.allowsTransfer` y `transferDeadline`, `registrations.transferredAt` y la tabla `registration_transfers` (hash del enlace, correo, vence, aceptado o anulado). `RegistrationTransfers` (`events/application/registration-transfers.ts`) ofrece (envía el correo y solo entonces guarda; anula el anterior), anula, muestra y acepta; `RegistrationTransferStoreTypeorm.accept` bloquea la inscripción, revisa duplicados, cambia los datos al perfil de quien acepta con un código del kit nuevo y guarda su aceptación legal. Los recordatorios (`ReminderSourceTypeorm`) ahora van a cada cuenta dueña de sus inscripciones de la orden: quien pagó ya no recibe los datos de quien reclamó (fase 3b) o aceptó un cupo, y esas personas reciben el suyo.
- **Contrato de API (para Mobile):** endpoints nuevos `POST/DELETE /api/registrations/{id}/transfer`, `GET /api/registration-transfers/{token}` y `POST /api/registration-transfers/{token}/accept` (pide `legalVersion`). Cambian: el evento acepta y devuelve `allowsTransfer` y `transferDeadline` (sin los campos se conservan); `OrderRegistrationDto` suma `transferred` y `transferOffer`; `OrderEventDto` suma `allowsTransfer` y `transferDeadline`. Mobile no cambió.
- **`@runkay/rules`:** `transfers.ts` (plazo, vencimiento del enlace, correo y mensajes).
- **Web:** «El deportista puede ceder su cupo» y su plazo en el formulario del evento; `TransferSlot` («Ceder mi cupo», ofrecimiento pendiente y «Anular») en «Mis inscripciones»; `/ceder-cupo` (`RegistrationTransferView`, con la casilla de términos); «Te cedieron este cupo» y «Cupo cedido». Borrador de privacidad con ceder el cupo. El guion suma el paso 13 (Jorge cede su caminata a Lucía); el seed permite ceder en la Caminata.
- **Pendiente:** `tsc -p tsconfig.json` (con las pruebas) marca dos dobles viejos de las pruebas de fotos (`face-search.spec.ts`, `photo-albums.spec.ts`); el build y Jest no los ven.

### Antes: Demo del deportista, fase 5 (P1): dorsales por CSV
Rama `feat/demo-deportista-bibs-csv` en backend, web y plataforma. PR y merge: ver la bitácora.

- **Backend:** `POST /api/events/{id}/bibs/import` (multipart, campo `file`, 1 MB; UTF-8 o Windows-1252) en `kit.controller`. `EventKits.importBibs` lee el CSV con `parseBibsCsv` y `KitStoreTypeorm.importBibs` aplica el plan en una transacción con el evento bloqueado: busca a cada persona por documento (y modalidad si viene), aplica lo que puede y devuelve `{ assigned, problems[] }` con la línea y el motivo de lo que no aplicó. Si dos personas intercambian dorsales en el mismo archivo, se libera primero el de las dos. `csv-upload.ts` comparte la subida con la carga de resultados. Sin cambios de esquema.
- **Contrato de API (para Mobile):** endpoint nuevo arriba; `RegistrationDto.bib` (nuevo campo) en `GET /api/events/{id}/registrations`, y el CSV de inscritos suma la columna «Dorsal» (vacía en las canceladas). Mobile no cambió.
- **`@runkay/rules`:** `csv.ts` (`csvHeaderKey`, `csvSeparator`, `splitCsvLine`, antes dentro de `results.ts`) y en `kits.ts` `parseBibsCsv`, `planBibImport`, `csvDocumentNumber` y los mensajes `kitMessages.csv*`.
- **Web:** en «Entrega de kits», `ImportBibsForm` dentro de `KitDesk`: «Descargar inscritos (CSV)», llenar la columna «Dorsal» y «Cargar dorsales»; muestra lo cargado y la lista de problemas por línea. El guion lo usa en el paso 8 (Valeria, 314).
- **Pendiente:** P2 (ceder cupo).

### Antes: Demo del deportista, fase 3b (P1): otra persona adulta, y traspaso al cumplir 18
Rama `feat/demo-deportista-companions` en backend, web y plataforma. PR y merge: ver la bitácora.

- **Backend:** tabla `profile_claims` (migración `CreateProfileClaims1795587000000`, nueva y no destructiva) con el hash del enlace, el correo, el tipo (`registration` o `coming_of_age`) y quién lo usó. `ProfileClaims` (`athletes/application/profile-claims.ts`) agrega y corrige a otra persona adulta, envía el enlace al inscribirla (cada envío anula el anterior), invita a quien cumplió 18 (reemplaza la invitación pendiente) y acepta el reclamo; `ProfileClaimStoreTypeorm.claim` lo hace en una transacción: reemplaza un perfil propio vacío o fusiona en uno con datos, pasa las inscripciones a la cuenta (`registrations.userId`), revoca apoderados y borra la salud del apoderado. Las órdenes marcan `claimed` (para quien pagó) y `paidByOther` (para la persona).
- **Contrato de API (para Mobile):** endpoints nuevos `GET/POST /api/athlete/companions`, `PATCH /api/athlete/companions/{id}`, `POST /api/athlete/companions/{id}/claim-link`, `POST /api/athlete/dependents/{id}/account-invitation`, `GET /api/profile-claims/{token}` y `POST /api/profile-claims/{token}/accept`. Cambian: `OrderRegistrationDto.claimed` y `MyOrderDto.paidByOther` (nuevos campos), `GET /registration-orders/mine` incluye órdenes pagadas por otra cuenta, y `data` de cada participante acepta región, distrito, parentesco, talla de zapatilla y club. Mobile no cambió.
- **`@runkay/rules`:** `claims.ts` (validación de la otra persona, mensajes del reclamo y de los 18, `PROFILE_CLAIM_TTL_DAYS`, `PROFILE_CLAIM_PATH`).
- **Web:** «Otra persona (adulta)» en el asistente (`CompanionForm`), `/reclamar` (`ProfileClaimView`; el registro desde ese enlace no pasa por la bienvenida), `CompanionsPanel` en «Mi perfil», `OwnAccountInvite` en la ficha del menor que cumplió 18, «Tiene su cuenta» y «Te inscribió …» en «Mis inscripciones». Borrador de privacidad con los datos de otra persona adulta. El guion cubre el paso 12; el seed suma a Diego (18, a cargo de Carlos).
- **Pendiente:** dorsales por CSV y P2 (ceder cupo).

### Antes: Demo del deportista, fase 7 (P1): pasaporte deportivo
(2026-12-16, rama `feat/demo-deportista-passport` en backend, web y plataforma). PR y merge: ver la bitácora.

- **Backend:** `AthletePassports` (`athletes/application/athlete-passports.ts`) con `PassportSourceTypeorm` (consultas de solo lectura a inscripciones, resultados y fotos) y `PassportController`. El pasaporte público se arma campo por campo (`PublicPassport`): sin dorsal, categoría, inscripción ni enlaces de evidencia, solo eventos de organizadores activos y nunca el de un menor (sin cuenta o con menos de 18 según `isMinorOn`). `slugFor` ya no deja guiones dobles ni al inicio. Sin migración: `publicPassport` y `publicSlug` ya estaban en `athlete_profiles`. El seed suma la Travesía a Nado Mollendo (natación, con oficiales) y un álbum de demostración con imágenes generadas y una compra pagada de Lucía (`fotografo.demo@runkay.test`).
- **Contrato de API (para Mobile):** endpoints nuevos `GET /api/athlete/passport`, `GET /api/athlete/dependents/{id}/passport` y `GET /api/athletes/{slug}/passport` (FEATURES.md y Swagger; el público tiene DTOs propios, `PublicPassportEventDto` y `PublicPersonalBestDto`). Nada existente cambia. Mobile no cambió.
- **`@runkay/rules`:** `passport.ts` (distancia de una modalidad, disciplina de un deporte, tiempo que vale, mejores tiempos, logros y slug público). «21K» y «Media maratón» cuentan como la misma distancia.
- **Web:** `/dashboard/pasaporte` (y `/[id]` para cada menor) y `/deportistas/[slug]` con `PassportView` (Product); «Pasaporte» en el menú del deportista. El texto del pasaporte público en «Mi perfil» dice qué se muestra. El guion de Playwright cubre el paso 10.
- **Después (2026-12-16, runkay-web#17):** borradores legales de `/privacidad` y `/terminos` con resultados públicos, pasaporte y fotos; lo que debe revisar un abogado en `docs/legal/README.md`. `LEGAL_VERSION` sigue en `2026-12-16`.
- **Pendiente entonces:** otro adulto (3b), traspaso al cumplir 18, dorsales por CSV y P2.

### Antes: Demo del deportista, fase 6 (P1): resultados
(2026-12-16, rama `feat/demo-deportista-results` en backend, web y plataforma, integrada). PR y merge: ver la bitácora.

- **Backend:** `EventResults` (`events/application/event-results.ts`) con `ResultStoreTypeorm` y `ResultController`: CSV oficial por modalidad (reemplaza los oficiales de esa modalidad; vincula por dorsal y luego por documento), vinculación a mano, ocultar autodeclarados, tiempo autodeclarado de quien inscribió y página pública con iniciales para menores y no vinculados. Migración `CreateEventResults1795586000000` (tabla `event_results`). El seed carga oficiales de la Media Maratón del Sur y el tiempo de Valeria en la Rodada (Carlos registra el suyo en vivo).
- **Contrato de API (para Mobile):** endpoints nuevos `GET /api/events/{id}/results`, `GET …/results/manage`, `POST …/results` (multipart), `PUT …/results/{resultId}/registration`, `PUT …/results/{resultId}/hidden`, `PUT /api/registrations/{id}/result` y `GET /api/event-results/mine` (`{ results, officialModalityIds }`) (tabla en FEATURES.md y Swagger). Nada existente cambia. Mobile no cambió.
- **`@runkay/rules`:** `results.ts` (lectura del CSV, tiempos, iniciales, enlace de Strava o Garmin, clasificación comunitaria, etiquetas «Oficial» / «No oficial» y mensajes).
- **Web:** `/eventos/{id}/resultados` (`EventResultsView`, enlace en la página del evento) y `/dashboard/eventos/{id}/resultados` (`ResultsDesk`, botón «Resultados» en Inscritos); «Mis inscripciones» muestra el resultado con su fuente y `SelfReportButton`; acciones en `result-actions.ts` con su fixture de Storybook. `apiFetch` ya no pone `Content-Type: application/json` cuando el cuerpo es `FormData`. `next.config.ts` sube el límite de las acciones del servidor a 2 MB (el CSV llega a 1 MB). El guion de Playwright cubre el paso 9.
- **Pendiente:** archivo GPX/FIT como evidencia.

### Antes: Demo del deportista, P1: recordatorios y campana de avisos
(2026-12-16, rama `feat/demo-deportista-reminders` en backend, web y plataforma, integrada). PR y merge: ver la bitácora.

- **Backend:** módulo `notifications` (tabla `notifications`, migración `CreateNotifications1795585000000`, `NOTIFICATION_STORE` exportado para otros módulos) y en `events` los recordatorios: `EventReminders` con `ReminderSourceTypeorm` y el trabajo programado `ReminderWorker` (como `PhotoWorker`; `RUNKAY_REMINDER_WORKER_INTERVAL_MS`, 10 minutos, 10 s en la demo, `0` lo apaga). 7 días y 1 día antes, a quien pagó cada orden confirmada: correo con cada participante y aviso en la campana, una sola vez por orden. `RegistrationOrders.review` también deja un aviso (pago confirmado o rechazado).
- **Contrato de API (para Mobile):** endpoints nuevos `GET /api/notifications/mine` y `POST /api/notifications/mine/read` (tabla en FEATURES.md y Swagger). Nada existente cambia. **Mobile no cambió:** podría sumar la campana con esos dos endpoints.
- **Web:** `NotificationBell` (Product, `DropdownMenu` con `Badge`) en `AppTopBar` antes del menú de la cuenta; el layout del panel la carga con los avisos (sin campana si la API falla); `markNotificationsReadAction` con su fixture de Storybook. El guion de Playwright revisa la campana en el paso 7.
- **Pendiente:** avisos para el organizador y campana en tiempo real.

### Antes: Demo del deportista, P1: cancelar la inscripción
(2026-12-16, rama `feat/demo-deportista-cancel` en los tres repos, integrada). PR y merge: ver la bitácora.

- **Contrato de API (para Mobile):** `POST/PUT /api/events` aceptan `allowsCancellation`, `cancellationDeadline` (antes del inicio), `refundPolicy` (≤1500) y `guardianAuthorizationText` (≤3000); al editar sin ellos se conservan (salvo un plazo que quede después de la fecha nueva, que se quita). `POST /api/registrations/{id}/cancel` ya no es solo del organizador: quien inscribió cancela si el evento lo permite, no venció el plazo, no recogió el kit y su pago no está en revisión (409 con el motivo). Cancelar dentro de una orden pendiente o rechazada baja su total. **Mobile no cambió:** no muestra ni envía estos campos y su formulario de evento los conserva.
- **`@runkay/rules`:** `cancellations.ts` (permiso y plazo, validación del plazo, límites de texto y mensajes).
- **Web:** sección «Cancelación y devoluciones» en el formulario del evento (`EventCancellationFields`, `readCancellation`); «Cancelar inscripción» en Mis inscripciones (`CancelRegistrationButton`, `cancelMyRegistrationAction`), con la política de devoluciones; el QR se oculta en inscripciones canceladas.
- **Pendiente:** Mobile podría sumar la sección de cancelación a su formulario de evento.

### Antes: Demo del deportista, P1: entrega de kits y dorsales
(2026-12-16, rama `feat/demo-deportista-p1` en los tres repos, integrada). PR y merge: ver la bitácora (sección 12 de INSTRUCCIONES.md).

- **Backend:** `EventKits` (`events/application/event-kits.ts`) con `KitStoreTypeorm` y `KitController`: buscar por el código del QR, marcar la entrega (una vez, solo confirmadas, con quién, a quién y cuándo), dorsal uno por uno y numeración en bloque por modalidad (con el evento bloqueado). Migración `AddRegistrationBibUnique1795584000000`: índice único `(eventId, bib)` entre inscripciones activas y dorsales antiguos normalizados.
- **Contrato de API:** endpoints nuevos `GET /api/events/{id}/kits`, `GET …/kits/{code}`, `POST …/kits/{code}/delivery`, `PUT /api/events/{id}/registrations/{registrationId}/bib` y `POST /api/events/{id}/bibs` (tabla en FEATURES.md y Swagger). Los dorsales se guardan normalizados como en la búsqueda de fotos. Mobile no cambia.
- **`@runkay/rules`:** `kits.ts` (dorsal, número inicial, siguientes dorsales libres, código del kit desde el QR o su URL, «entregado a» y mensajes).
- **Web:** `/dashboard/eventos/{id}/kits` (`KitDesk`, enlace «Kits y dorsales» en Inscritos), acciones en `kit-actions.ts` con su fixture de Storybook; «Mis inscripciones» muestra el código bajo el QR, el dorsal y «Buscar mis fotos» en eventos pasados. El guion de Playwright cubre el paso 8.
- **Pendiente:** carga de dorsales por CSV, entrega por nombre sin código, rol de «equipo de kits», y el resto del P1 (cancelar, recordatorios, otro adulto, edición de cancelación/devoluciones/autorización, traspaso al cumplir 18), fases 6 y 7 y el P2.

### Antes: Demo del deportista, P0 de las fases 1 a 5 y fase 8 (2026-12-15/16, rama `feat/demo-deportista` en los tres repos). Alcance y autonomía aprobados en [docs/demo-deportista/](demo-deportista/INSTRUCCIONES.md); supuestos en DECISIONES.md y avance en la bitácora (sección 12 de INSTRUCCIONES.md). PR y merge: ver la bitácora.

- **Backend:** módulo `athletes` (perfil, personas a cargo, apoderados con invitación por correo, salud con consentimiento versionado, registro de consultas de emergencia) y en `events` las órdenes de inscripción (`registration_orders`) con captura de Yape en almacenamiento privado, revisión del organizador con correos, calendario `.ics`, vista de emergencia y eventos guardados. Migración `CreateAthleteProfiles1795583000000` sin cambios destructivos (crea el perfil de cada inscrito existente). Seed de la demo en `src/seed/athlete-demo-*.ts` (lo carga `seed:demo` después del catálogo).
- **Contrato de API que cambia:**
  - Las inscripciones tienen `participantProfileId` (quién participa); la columna `userId` sigue siendo quién inscribió y la API la llama `registeredByUserId`. `RegistrationDto` suma `orderId`.
  - `POST /api/registrations/{id}/confirm` responde **409** si la inscripción es de una orden: se confirma la orden (`POST /api/registration-orders/{id}/confirm`).
  - Las modalidades aceptan `minAge` y `maxAge` (número o `null` para quitarlas). `EventDto` suma `allowsCancellation`, `cancellationDeadline`, `refundPolicy` y `guardianAuthorizationText` (la edición de esos campos por el organizador es P1).
  - Endpoints nuevos (`/api/athlete/*`, `/api/events/{id}/orders`, `/api/registration-orders/*`, `/api/saved-events`, emergencia y calendario): tabla en FEATURES.md y Swagger.
  - **Mobile no cambió:** sigue con el formulario corto (`POST /api/events/{id}/registrations`), que crea el perfil del participante por dentro. Compila igual.
- **`@runkay/rules`:** `athletes.ts` (edades, regiones, perfil, salud, apoderados, elegibilidad por modalidad y categoría, textos y versiones de consentimientos) y `registration-orders.ts` (estados, captura, total). `LEGAL_VERSION` sube a `2026-12-16`: todas las cuentas aceptan los textos nuevos al entrar.
- **Web:** `/dashboard/perfil` (+ `menores/nuevo` y `menores/{id}`), `/dashboard/bienvenida`, `/dashboard/inscripciones` (+ subida y vista de la captura y `.ics` por rutas de la web que reenvían a la API con la sesión), `/dashboard/guardados`, `/apoderados/invitacion`, la vista de emergencia y el asistente de inscripción familiar en `/eventos/{id}/inscripcion` (el formulario anterior `RegistrationView` quedó sin usar en la web). «Para ti» en `/eventos` y la estrella de guardar en las tarjetas. Componentes nuevos en `src/presentation/components/Athletes/` con historias en `Product/` y el fixture `src/stories/fixtures/athlete-actions.ts`.
- **Design System:** el `Stepper` muestra en el celular (menos de 600 px) solo la etiqueta del paso actual. Mobile no tiene ese cambio (no usa el asistente).
- **Demo:** `npm run demo` (y `-- --reset`) en `scripts/demo.mjs`; la web corre con `next dev`, con `allowedDevOrigins` para la IP de la red (variable `RUNKAY_DEV_ORIGINS`) y sin el indicador de desarrollo. Prueba del guion: `runkay-web/tests/demo-deportista.spec.ts` (390×844, capturas a 390 y 1440 en `docs/demo-deportista/capturas/`); necesita la base recién sembrada (`--reset`) porque inscribe a la familia de Carlos.
- **Pendiente (P1/P2, ver INSTRUCCIONES):** página de kits `/dashboard/eventos/{id}/kits` y dorsales, cancelar, recordatorios, inscribir a otro adulto, edición por el organizador de cancelación/devoluciones/autorización, traspaso al cumplir 18, resultados (fase 6), pasaporte y fotos (fase 7), ceder cupo (P2). La región de la web (`peru-regions.ts`) y la de `@runkay/rules` (`regionForCity`) están duplicadas: unificarlas.

### Antes: Beta, Bloque E4: ventas, ganancias y paneles de fotos
(2026-12-09). Misma rama `feat/beta-fotografos`. Con E4 se cierra el bloque E. Revisado con `/code-review` y publicado en PR encadenados sobre `feat/beta-legal-despliegue-metricas`. Mobile no cambia en este bloque. **Sin merge:** nadie los mergea sin el OK del dueño.

| PR | Commit | Estado al 2026-12-09 |
| --- | --- | --- |
| [runkay-backend#5](https://github.com/jdanielarenasv/runkay-backend/pull/5) | `258dee5d` | Abierto, sin conflictos. El repo no tiene CI propio; lo cubre el CI de runkay-platform#11 con este commit. |
| [runkay-web#10](https://github.com/jdanielarenasv/runkay-web/pull/10) | `48b3160` | Abierto, sin conflictos. El repo no tiene CI propio; lo cubre el CI de runkay-platform#11 con este commit. |
| [runkay-platform#11](https://github.com/jdanielarenasv/runkay-platform/pull/11) | `dcf432b` | Abierto, sin conflictos y con el CI en verde (`MERGEABLE`, `CLEAN`): «Lint, tipos, pruebas y build» y «E2E del backend (PostgreSQL)». `dcf432b` es el merge de `feat/beta-legal-despliegue-metricas` con las correcciones del bloque D. |

- **Orden para integrar:** primero la cadena del bloque D (abajo); después runkay-backend#5 y runkay-web#10; al final runkay-platform#11, con las referencias actualizadas a los commits que queden en la rama base de cada submódulo.
- **Descripciones de los cuatro PR de la plataforma, backend y web actualizadas el 2026-12-09** con las correcciones, los commits y el CI.

- **Tablas nuevas** (`CreatePhotoEarnings1795582000000`, sin cambios destructivos): `photo_ledger_entries` (libro de ganancias: `sale` con venta bruta, comisión, porcentaje y neto copiados del pedido, un movimiento por pedido con índice único; `payout` con el neto en negativo, referencia y quién la registró) y `album_daily_stats` (vistas y búsquedas por dorsal por álbum y día; solo números). La migración copia una vez los pedidos que ya estaban pagados.
- **Venta en el libro:** `PhotoOrdersTypeorm.markPaid` marca el pago y escribe la venta en una sola sentencia (CTE con `UPDATE … RETURNING` e `INSERT … ON CONFLICT DO NOTHING`): no queda pedido pagado sin movimiento.
- **Liquidaciones a mano:** `POST /api/photo-payouts` (super administrador) revisa con `checkPayout` de `@runkay/rules` y vuelve a revisar con el saldo bloqueado (`pg_advisory_xact_lock` por fotógrafo). La e2e manda dos a la vez por más del saldo y entra una sola. No hay edición ni anulación.
- **Conteos:** `PublicGallery.photos` suma una vista (y, con dorsal, una búsqueda) al pedir la primera página de fotos; si el conteo falla, la galería sigue. Las búsquedas por selfie salen de `face_searches`.
- **Contrato de API nuevo:** `GET /api/metrics/photographer`, `GET /api/photo-earnings` y `/entries` (`photographerId` para el super admin), `GET /api/events/{id}/photo-sales`, `GET /api/metrics/photos`, `GET` y `POST /api/photo-payouts`. Ninguno devuelve nombre ni correo de compradores. Detalle en FEATURES.md.
- **`@runkay/rules`:** `photo-earnings.ts` (saldo, `solesAmount`, `parseSolesAmount`, `checkPayout`, `payoutOccurredAt`, mensajes).
- **Web:** «Ganancias» (`/dashboard/ganancias`, fotógrafo) con CSV (`/dashboard/reportes/ganancias-fotos`); «Liquidaciones» (`/dashboard/liquidaciones` y el libro de cada fotógrafo en `/dashboard/liquidaciones/[id]`, super admin); panel del fotógrafo y totales de fotos en Inicio; «Fotos del evento» en el resumen del evento. Componentes nuevos `PhotographerMetricsPanel`, `EarningsView`, `EventPhotoSalesPanel`, `PhotoPlatformPanel`, `PayoutsView` y `PayoutForm`, con historias. `recordPayoutAction` vive en `photo-actions.ts` (con su fixture para Storybook).
- **Arreglo visto en la demo:** los paneles que pasan columnas (funciones) a `DataTable` o `linkAs` a `Button` deben ser `'use client'`, como `PlatformMetricsPanel`; si no, la página del servidor da 500. Las historias no lo detectan porque en Storybook todo es cliente.
- **Pruebas e2e que cambian:** `photo-orders` y `face-search` borran primero los movimientos del libro (la clave foránea del libro a los pedidos es `RESTRICT`).
- **No se tocó el perfil deportista** ni Mobile. Sin variables de entorno nuevas.
- **Decisiones pendientes del dueño:** comisión (10 % por defecto), frecuencia y forma de liquidar, monto mínimo, cómo corregir una liquidación mal anotada y qué pasa con la venta de una foto retirada después de pagada.
- **Revisión antes del push (2026-12-09).** `/code-review` sobre la plataforma, el backend y la web desde `feat/beta-legal-despliegue-metricas`. Se corrigió en el bloque E:
  - **Reglas:** «Sub-N», «U-N», «hasta N» y «menores de N» cuentan como categoría con menores hasta N = 23 (una Sub-20 tiene deportistas de 16 y 17 años); «hasta 21 km» ya no cuenta. El plazo de borrado de los datos faciales cuenta desde que termina el evento según `eventEndsAt` (con las fechas de las modalidades); una fecha vacía no lo rompe.
  - **Procesamiento de fotos:** una foto que tumba el proceso queda «Con error» al vencer su último intento, en lugar de reintentarse cada 10 minutos para siempre. Un error después de `markReady` (borrar el archivo subido, sugerir dorsales) ya no marca la foto como fallida. Si la foto se borró mientras se procesaba, se borran los archivos generados.
  - **Rostros:** al ocultar una foto por un pedido de retiro o al borrarla, sus rostros se borran del servicio (`FaceSearch.deleteFaces`, Rekognition `DeleteFaces`) y de `photo_faces` en el momento. Rekognition vuelve a crear la colección si otra instancia la borró.
  - **Límite de selfies:** la búsqueda se reserva antes de llamar al servicio (`FaceStore.reserveSearch` con `pg_advisory_xact_lock` por álbum y conexión); varias a la vez ya no pasan el límite. Una imagen inválida no gasta búsquedas.
  - **Borrar una foto pedida a la vez:** el borrado no pasa si hay un pedido (`DELETE … WHERE NOT EXISTS` y la llave foránea), con 409 en lugar de 500.
  - **Ganancias:** las liquidaciones se consultan aparte (`ledger(…, 'payout')`): ya no se pierden las antiguas con más de 5000 movimientos. La lista de pedidos del super administrador ya no trae enlaces de descarga.
  - **Web:** «Paquete de búsqueda por selfie» en lugar de «Paquete null»; los formularios de álbum y la casilla de términos del pedido conservan lo escrito tras un error; guardar un álbum con la selfie «No disponible» no la apaga; los 400 de una liquidación muestran el motivo por campo; `/pedidos/[id]/acceso` exige un UUID; las subidas con error permanente no se reintentan; un dorsal inválido en un álbum avisa; textos sin un deporte en particular.
  - **Respaldo:** con `RUNKAY_STORAGE_PROVIDER=s3`, `scripts/backup.sh` respalda solo la base y avisa que el bucket va aparte; avisa también si el `.tar.gz` sale vacío.
  - **Los tres hallazgos del código del bloque D** (`isDocumentType` con `constructor` y dos de `restore.sh`) se corrigieron en la rama del bloque D (runkay-platform#10, `4f70fd7`), que se integró aquí con un merge. Ver «Correcciones del 2026-12-09» en la sección del Bloque D.
- **Siguiente:** revisión de los PR por el dueño; nada más sin su OK.

### Antes: Beta, Bloque E3: búsqueda por selfie y pedidos de retiro de fotos
Commits locales: plataforma `44b0b5c`, backend `c9d53800`, web `3f6fc7b` (2026-12-08).

- **Tablas nuevas** (`CreateFaceSearch1795581000000`, sin cambios destructivos): `photo_faces` (foto + id del rostro del proveedor; nunca vectores), `face_searches` (álbum, huella HMAC de la IP, versión del aviso, resultado y cantidad), `face_data_deletions` (motivo, fotos y rostros borrados) y `photo_removal_requests`. `album_photos` suma `hiddenAt`, `hiddenById`, `facesIndexedAt`, `faceCount` y `faceIndexAttempts`; `photo_albums`, `faceCollectionAt`.
- **Puerto nuevo `FaceSearch`** (`RUNKAY_FACE_SEARCH`): `none`, `filename` (falso determinista: lee `rostro-ana` del nombre; ignorado en producción) y `rekognition` (colección por álbum, `IndexFaces` y `SearchFacesByImage`; nunca probado contra AWS). Trabajo programado `FaceWorker` dentro de la API: indexa y borra (vencido, apagado o con menores) y registra cada borrado.
- **La selfie no se guarda:** pasa en flujo de la web a la API, se procesa en memoria y se descarta. La búsqueda firma las fotos encontradas (`matchToken`, 2 horas) para comprar el paquete con `faceMatch`.
- **Menores:** casilla «Incluye participantes menores de 18 años» por modalidad (`includesMinors` en `POST/PUT /api/events`; al editar, omitirlo conserva el valor) y detección por texto de la categoría o del nombre (`@runkay/rules` `modalitiesIncludeMinors`). Con menores, la selfie queda apagada y bloqueada.
- **Fotos retiradas:** el super administrador oculta una foto desde «Reclamos de fotos»; deja de verse, venderse, buscarse y descargarse, también en pedidos pagados (`removed` en cada foto del pedido; la descarga responde 410).
- **Contrato de API que cambia:** el álbum del panel trae `faceSearch` y `photos.hidden`; cada foto, `hiddenAt` y `facesIndexed`; el álbum público, `selfie`; `POST /api/photo-orders` acepta `faceMatch` y responde 410 si venció. Endpoints nuevos: `POST /api/photo-albums/{id}/face-search`, `POST /api/photos/{id}/removal-requests` y `/api/photo-removal-requests` (listar, `hide`, `dismiss`). Detalle en FEATURES.md.
- **`@runkay/rules`:** `face-search.ts` (ajustes por entorno, estado, mensajes, aviso `2026-12-08`, detección de menores) y `photo-removals.ts`. `eventFormValues` lleva `includesMinors`.
- **Web:** `/eventos/[id]/fotos/[albumId]/selfie` (aviso con casilla sin marcar y, recién al aceptar, la selfie) con su route handler `…/selfie/buscar`; «Buscar con selfie» en la galería; «Pedir que quiten esta foto» en la vista grande; `/busqueda-por-selfie` (aviso legal); `/dashboard/reclamos-fotos` («Reclamos de fotos», super administrador); estado de la selfie y bloqueo por menores en el álbum del panel; «Retirada» en la cuadrícula y en el pedido. Componentes nuevos `SelfieSearchView`, `PhotoRemovalForm` y `PhotoRemovalsTable`, con historias. `requestPhotoRemoval` vive en `photo-removals.api.ts` (solo servidor): `photos.api.ts` también lo usan componentes de cliente y no puede importar `next/headers`.
- **Arreglo en la e2e:** `UPDATE … RETURNING` por `DataSource.query` devuelve `[filas, cantidad]` en PostgreSQL; la toma de fotos a indexar lo envuelve en un CTE con `SELECT`, como la cola de procesamiento.
- **Docker y variables:** `.env.example` trae `RUNKAY_FACE_SEARCH=filename` para desarrollo; `docker-compose.yml` pasa las variables vacías (la API y la web) y el contenedor queda `healthy` sin selfie. Tabla, dónde viven los datos faciales y costo estimado en [despliegue.md](despliegue.md#búsqueda-por-selfie-y-datos-faciales).
- **No se tocó el perfil deportista** ni Mobile. **La política de privacidad no cambió** (dice que no se usa reconocimiento facial: cierto mientras la selfie esté apagada en producción).
- **Sin verificar:** Rekognition real (colecciones, región `sa-east-1`), SMTP real de los avisos de retiro y Mobile.
- **Límites conocidos:** el falso guarda las colecciones en memoria (se pierden al reiniciar la API); el vector de una foto retirada sigue en la colección hasta que esta se borra; el registro de búsquedas y de borrados no se borra solo.
- **Decisiones pendientes del dueño:** usar o no la selfie, proveedor y región (los datos salen del país), revisión legal del aviso y de la privacidad (subir `LEGAL_VERSION`), plazo de 90 días, umbral 90 %, 5 búsquedas por hora, 50 resultados, política de menores y conservación de los registros.

### Antes: Beta, Bloque E2: galería pública, dorsales y pedidos de fotos
**Beta, Bloque E2** (2026-12-08). Commits locales: plataforma `703a99a`, backend `06fcd82d`, web `409c507`.

- **Tablas nuevas** (`CreatePhotoOrders1795580000000`, sin cambios destructivos): `photo_bibs` (foto + dorsal, `source` `suggested` o `confirmed`), `photo_orders` (montos congelados, comisión, versión de los términos, hash de la clave del comprador, pago y vencimiento de descargas), `photo_order_items` y `photo_downloads` (cada intento con su resultado). `album_photos.bibsCheckedAt`. Las FK a álbum y foto son `RESTRICT`: una foto en un pedido no se borra (409).
- **Puertos nuevos con adaptador falso y determinista:**
  - `BibReader` (`RUNKAY_BIB_READER`): `none`, `filename` (lee `dorsal-123` del nombre; ignorado en producción) y `rekognition` (`@aws-sdk/client-rekognition`, nunca probado contra AWS real).
  - `PaymentPort` (`RUNKAY_PAYMENT_PROVIDER`): sin cobro (producción) o `simulated` (solo desarrollo, desde «Pedidos de fotos» del super administrador).
  - Enlaces de descarga firmados con HMAC (`RUNKAY_DOWNLOAD_SECRET`, obligatoria en un despliegue real; en el ensayo local `make up` se usa una de desarrollo). 7 días y 10 descargas por foto, con `FOR UPDATE` sobre el pedido para que dos descargas a la vez no pasen el límite.
- **Contrato de API que cambia:**
  - `GET /api/albums` y `/api/albums/{id}` traen `sales: { orders, total }`; cada foto, `bibs` y `bibsCheckedAt`. `GET /api/albums/{id}/photos` acepta `review=pending`.
  - `DELETE` de una foto en un pedido responde 409.
  - Endpoints nuevos: galería pública (`/api/events/{id}/photo-albums`, `/api/photo-albums/{id}[/photos]`), dorsales (`PUT …/photos/{photoId}/bibs`), vista previa del panel y `/api/photo-orders` (crear, ver con `X-Order-Token`, listar, pago simulado, descargar). Detalle en FEATURES.md.
- **`@runkay/rules`:** `photo-orders.ts` (dorsales, comisión y montos al céntimo, comprador, términos de compra `2026-12-08`, límites de descarga y mensajes).
- **Web:**
  - Públicas: `/eventos/[id]/fotos`, `/eventos/[id]/fotos/[albumId]`, `/pedidos/[id]`, `/pedidos/descarga` y `/terminos-de-compra-de-fotos`. «Ver fotos» en el detalle del evento solo con álbumes publicados.
  - Panel: `/dashboard/fotos/[id]/dorsales` (fotógrafo) y `/dashboard/pedidos-fotos` (super administrador).
  - Route handlers: `/pedidos/[id]/acceso` (cookie `httpOnly` por pedido), `/pedidos/[id]/fotos/[photoId]` (descarga en flujo) y `/dashboard/fotos/[id]/vista-previa/[photoId]`.
  - Componentes de producto en `Photos/`: `EventPhotosView`, `AlbumGallery`, `PhotoCheckoutForm`, `PhotoOrderView`, `DownloadProblemView`, `BibTagger` y `PhotoOrdersTable`, con historias.
- **Arreglo compartido:** `Input` importa su propio `fields.css`. Antes solo lo cargaba el layout del panel, así que en las páginas públicas (también el Libro de Reclamaciones del Bloque D1) los campos salían sin borde. Las fechas de los pedidos usan reloj de 24 horas: «a. m.» se escribe distinto en Node y en el navegador y rompía la hidratación.
- **Docker y variables:** `.env.example` trae `RUNKAY_BIB_READER=filename` y `RUNKAY_PAYMENT_PROVIDER=simulated` para desarrollo; `docker-compose.yml` las pasa vacías por defecto (corre con `NODE_ENV=production`). Tabla en [despliegue.md](despliegue.md).
- **No se tocó el perfil deportista** ni Mobile.
- **Sin verificar:** Rekognition y un cobro real (no hay proveedor), un bucket S3 real y el envío de correo por SMTP.
- **Decisiones pendientes del dueño:** comisión (10 % por defecto), proveedor de cobro y medios de pago, devoluciones, si se paga la lectura automática de dorsales, revisión legal de los términos de compra, retención de las originales y proveedor y región del bucket.

### Antes: Beta, Bloque E1: fotógrafos, álbumes y subida de fotos
(2026-12-07). Rama `feat/beta-fotografos` en la plataforma, `runkay-backend` y `runkay-web`, creada desde `feat/beta-legal-despliegue-metricas`. Con commits locales, sin push ni PR.

- **Rol nuevo `photographer`** (migración `AddPhotographerRole1795578000000`, `ALTER TYPE … ADD VALUE IF NOT EXISTS`). Se crea solo por invitación del super administrador (`POST /api/users/photographers`), con el mismo enlace de 7 días que los organizadores. `INVITED_ROLES` (backend) e `InvitedRole` (web) reúnen los dos roles invitados.
- **Contrato de API que cambia para otros clientes:**
  - `POST /api/auth/invitations/check` responde también `role`. La web la usa para el texto de la activación.
  - Reenviar, desactivar y reactivar aceptan fotógrafos. La negativa interna `not_organizer` pasó a `not_invited`; el HTTP sigue siendo 409.
  - **Mobile no conoce el rol:** un fotógrafo que entra a la app lo ve como deportista, y la API le niega lo que no es suyo. Queda para cuando se decida llevar fotos a Mobile.
- **Tablas nuevas** (`CreatePhotoAlbums1795579000000`, sin cambios destructivos): `photographer_profiles`, `photo_albums` y `album_photos`. La cola de procesamiento vive en `album_photos` (`status`, `attempts`, `claimedAt`) y se toma con `FOR UPDATE SKIP LOCKED`. El trabajador (`PhotoWorker`) corre dentro de la API cada `RUNKAY_PHOTO_WORKER_INTERVAL_MS`; en pruebas está apagado.
- **Puertos con adaptador falso y determinista:**
  - `FileStorage`: disco o S3 por `RUNKAY_STORAGE_PROVIDER`. El adaptador S3 se probó con un cliente falso, nunca con un bucket real.
  - `PhotoProcessor`: `sharp` en la app, falsos en las pruebas unitarias.
  - Ninguna prueba necesita credenciales.
- **Web:**
  - Pantallas: `/dashboard/fotos` (lista por rol), `/dashboard/fotos/nuevo`, `/dashboard/fotos/[id]` (subida, precios, publicar, cuadrícula), `/dashboard/perfil-fotografo` y la página pública `/fotografos/[id]`.
  - Route handlers `…/subir` y `…/miniaturas/[photoId]`: reenvían la foto en flujo y piden la miniatura con el token de la cookie.
  - Componentes de catálogo nuevos (solo Web): `Dropzone` y `UploadList`.
  - «Nuevo evento» y las páginas de eventos del panel ahora son solo de organizador y super administrador (`publishesEvents`). Antes se abrían a todo lo que no fuera deportista.
- **Docker:** la imagen de la API instala `fontconfig` y `font-dejavu` para el texto de la marca de agua. Construida el 2026-12-07.
- **No se tocó el perfil deportista** (lo desarrolla Mario Zárate).
- **Decisiones pendientes del dueño:**
  - la comisión de Runkay (10 % por defecto, para E2);
  - cuánto tiempo se guardan las originales, y la región y el proveedor del bucket;
  - el rostro y los menores de edad (E3).

### Antes: Beta, Bloque D: legal, despliegue y métricas, en revisión
**En revisión** (2026-12-07). Publicado con el OK del dueño, en PR encadenados contra `feat/beta-organizador-evento`. **Sin merge.**

| PR | Commit | Estado al 2026-12-09 |
| --- | --- | --- |
| [runkay-backend#4](https://github.com/jdanielarenasv/runkay-backend/pull/4) | `34e366db` | Abierto, sin conflictos. El repo no tiene CI propio. |
| [runkay-web#9](https://github.com/jdanielarenasv/runkay-web/pull/9) | `4550b0a` | Abierto, sin conflictos. El repo no tiene CI propio. |
| [runkay-mobile#5](https://github.com/jdanielarenasv/runkay-mobile/pull/5) | `4543aca` | Abierto, sin conflictos. El repo no tiene CI propio. |
| [runkay-platform#10](https://github.com/jdanielarenasv/runkay-platform/pull/10) | `4f70fd7` | Abierto, sin conflictos y con el CI en verde (`MERGEABLE`, `CLEAN`): pasaron los dos jobs, «Lint, tipos, pruebas y build» y «E2E del backend (PostgreSQL)». `4f70fd7` trae las correcciones del 2026-12-09 (ver abajo); antes estaba en `e41e67d`. |

- **Orden para integrar:**
  1. La cadena anterior: runkay-platform#9, runkay-backend#3, runkay-web#8 y runkay-mobile#4.
  2. Los tres PR de submódulo de este bloque.
  3. El de la plataforma, con las referencias actualizadas a los commits que queden en la rama base de cada submódulo.
- **CI de la plataforma:** el dueño creó el secreto de CI de los submódulos (hoy `RUNKAY_SUBMODULES_TOKEN`) el 2026-12-07, con un token *fine-grained* de solo lectura de contenido sobre los tres submódulos. Cuando venza, el checkout vuelve a fallar con `Input required and not supplied: token` y hay que crear otro.
- **Cambio en el CI (`e41e67d`):** la primera corrida falló porque dos pruebas de render de mobile (`App.test.tsx` y `profile-history.test.tsx`) pasaron su límite de 5 s. Corrían en paralelo con `next build` en un runner de 4 núcleos; en local tardan ~1,5 s sin caché. Ahora el CI hace lint, typecheck y build primero, y después las pruebas con `turbo run test --concurrency=1`. No se tocó ninguna prueba ni su límite.
- **Cambio de contrato que rompe builds viejos de la app:** el registro, el alta con redes sociales, la activación de una invitación y la inscripción responden 400 sin `legalVersion`. Ver D1.
- **Correcciones del 2026-12-09** (hallazgos de `/code-review` de la rama E sobre código de este bloque):
  - `isDocumentType` (`@runkay/rules`) acepta solo las claves propias: un `documentType` como `constructor` daba 500 en el Libro de Reclamaciones (`CreateComplaintDto` solo valida que sea texto); ahora es un error del campo. La inscripción ya respondía 400 por el `@IsIn` de su DTO. Prueba en `legal.test.ts` y `registrations.test.ts`.
  - `scripts/restore.sh` revisa antes de crear la base la carpeta de archivos (carpeta vacía y con permiso de escritura), el `.tar.gz`, las sumas (falla si un archivo no tiene la suya), la URL (sin `dbname=` en las opciones) y que el `.dump` se pueda leer (`pg_restore --list`). Verifica solo los archivos que se pasan, toma las rutas relativas desde donde se llama y arma la URL de la base nueva aunque la original no traiga nombre de base. Probado con un `docker` falso (diez casos) y con una restauración real, con rutas relativas, en una base desechable: 35 cuentas y 124 eventos, igual que la base en uso.
- **PR que salen de esta rama** (bloque E, fotógrafos y venta de fotos, abiertos el 2026-12-09 contra `feat/beta-legal-despliegue-metricas`): [runkay-backend#5](https://github.com/jdanielarenasv/runkay-backend/pull/5), [runkay-web#10](https://github.com/jdanielarenasv/runkay-web/pull/10) y [runkay-platform#11](https://github.com/jdanielarenasv/runkay-platform/pull/11), con el CI en verde. Su estado está arriba, en «Última tarea». Si la rama del bloque D avanza, se integra en `feat/beta-fotografos` con un merge.
- **Pendiente:** revisión del dueño y merge. `/steward` (seguimiento de los PR) lo inicia el dueño.

### Antes: Beta, Bloque D3: métricas y reportes
(2026-12-06, misma rama `feat/beta-legal-despliegue-metricas`, después del OK del dueño a D2). Con esto se cerró el Bloque D.

- **Contrato de API (nuevo, no rompe nada):** `GET /api/events/{id}/metrics` (organizador del evento o super admin), `GET /api/metrics/organizer` (organizador), `GET /api/metrics/platform` (super admin) y `GET /api/metrics/income?by=event|month` (organizador lo suyo, super admin todo). Detalle en FEATURES.md y Swagger (tag `metrics`).
- **Backend:** módulo `runkay-backend/src/modules/metrics` (puerto `MetricsStore`, adaptador `MetricsTypeorm` con SQL agregado, caso de uso `OrganizerMetrics`, DTOs uno por archivo). El día de una inscripción sale de `createdAt` (timestamp sin zona escrito por `now()`) leído en la zona de la sesión de PostgreSQL y pasado a hora de Perú; el mes de un ingreso, de `statusChangedAt` (o `createdAt` si fue gratis).
- **Base:** migración `AddMetricsIndexes1795577000000` (índices `registrations_event_status_idx` y `events_organizer_idx`, con sus `@Index` en las entidades). `db:check` sin diferencias.
- **Reglas:** `packages/rules/src/metrics.ts` (estados activos, seis cifras desde un `GROUP BY status`, suma en céntimos, uso del cupo, cupo total, serie diaria con ceros, días y meses de Perú).
- **Web:** página `/dashboard/eventos/[id]` (resumen; antes no existía: `dashboardRoute` ahora trata todo `/dashboard/eventos/…` como detalle), «Ver resumen» en el menú de la lista y en Inscritos, paneles en `/dashboard` para organizador y super admin, rutas CSV (`/dashboard/reportes/[reporte]` y `/dashboard/eventos/[id]/inscritos/csv`, armadas en el servidor con `csvResponse` y `reportResponse`). Molécula nueva `TrendChart` en el catálogo (con historia e inventario).
- **Mobile:** tarjetas en «Ver programa» de eventos propios (`loadMetrics` en `EventsListView`) y en el inicio del organizador (`useOrganizerMetrics`). El cliente rechaza respuestas sin las cifras (`isRegistrationMetrics`). `App.test` suma `/metrics/organizer` a sus respuestas laterales. **Sin revisión en emulador.**
- **Sin cambios** al perfil deportista ni a la identidad visual. Sin seguimiento de visitas ni cookies.
- **Capturas:** `.capturas-ds/beta-bloque-d3/` (fuera de Git), con datos de demostración en una base desechable.

### Antes: Beta, Bloque D2: despliegue seguro
(2026-12-06, misma rama `feat/beta-legal-despliegue-metricas`, después del OK del dueño a D1). Todo lo de despliegue está en [docs/despliegue.md](despliegue.md).

- **Esquema (cambio para quien trabaja en local):** `DB_SYNC` es `false` por defecto (database.config y compose) y la API corre las migraciones pendientes al arrancar, en una transacción y con `pg_advisory_lock` (`runMigrationsLocked`, `schema-migrations.ts`). La lista de migraciones vive ahora en `runkay-backend/src/shared/infrastructure/migrations.ts`. Nuevas:
  - `CreateBaseSchema1795559000000`: el esquema anterior a la primera migración, para que una base vacía se pueda desplegar; todo con `IF NOT EXISTS`.
  - `AlignSchemaWithEntities1795576000000`: agrega `social_identities.email` y `email_verified` si faltan y renombra dos llaves foráneas al nombre de TypeORM. Solo agrega o renombra.
  - Guardas al inicio de `DefineUserRoles`, `ExpandEvents`, `CreateOrganizerProfiles` y `AddEventSchedule`: no hacen nada si una base creada con `DB_SYNC` ya tiene su cambio. En bases donde ya corrieron, nada cambia.
  - `events.modalities` usa `default: () => "'[]'"` en la entidad: con `::jsonb`, TypeORM veía siempre una diferencia que no existía.
  - Probado en base vacía, copia de la base local y base desechable creada solo por sincronización: sin diferencias con las entidades y con las mismas cuentas y roles. `test/migrations.e2e-spec.ts` cubre la vacía y la sincronizada (crea y borra bases: el usuario de la base de pruebas debe poder hacer `CREATE DATABASE`).
  - `npm run db:migrate` y `npm run db:check` (script `src/scripts/migrate.ts`).
- **Arranque en producción:** `productionEnvProblems` (backend) y `instrumentation.ts` (web) detienen el arranque si faltan variables obligatorias. Con `RUNKAY_SITE_URL` en localhost (`make up`) solo avisan («Ensayo local»): el stack local sigue arrancando sin correo real.
- **HTTP:** `configureApp` (helmet, CORS, cuerpo, prefijo y Swagger) lo comparten `main.ts` y `test/security.e2e-spec.ts`. CORS en producción: `RUNKAY_ALLOWED_ORIGINS` o el origen de `RUNKAY_SITE_URL`. Swagger: apagado en producción salvo `RUNKAY_ENABLE_DOCS=true`. La e2e verifica el 429 en login, registro, recuperación, invitación y reclamos.
- **Salud:** `/api/health` suma el almacenamiento (`StorageHealthIndicator`: guarda y borra un archivo de prueba). La web tiene `GET /health`.
- **Docker:** backend con etapa `prod-deps` (`npm ci --omit=dev`), código de root en solo lectura, `HEALTHCHECK` con Node y `enableShutdownHooks`. La web recibe `NEXT_PUBLIC_API_URL` como argumento de build (antes la imagen quedaba con `127.0.0.1:4000` para el navegador) y su única carpeta escribible es `.next/cache`. El compose espera a que el backend esté sano para levantar la web.
- **CI:** `.github/workflows/ci.yml` (verify y backend-e2e con PostgreSQL). Necesita el secreto `RUNKAY_SUBMODULES_TOKEN`: los submódulos son privados. En verde desde el 2026-12-07 (ver «Última tarea»).
- **Respaldos:** `scripts/backup.sh` y `scripts/restore.sh`, probados con la base local: las mismas filas por tabla y los mismos 19 archivos tras restaurar. `backups/` está en `.gitignore` y `.dockerignore`.
- **Historial revisado:** sin secretos ni `.env` versionados en los cuatro repos. Solo ejemplos de README de `dotenv` dentro del `node_modules` que el backend versionó hasta noviembre.
- **Pendientes del dueño:** la lista está en docs/despliegue.md (dominio, hosting con HTTPS, base administrada, almacenamiento compartido si hay varias instancias, correo con recomendación Resend, secretos, destino de los respaldos, token del CI, datos de la empresa).

### Antes: Beta, Bloque D1: textos legales
(2026-12-06, `PROMPT_bloque_D_legal_despliegue_metricas.md` del dueño). Rama nueva `feat/beta-legal-despliegue-metricas` en los tres submódulos y la plataforma, creada desde `feat/beta-organizador-evento`.

- **Contrato de API (cambio que rompe clientes viejos):** `POST /api/auth/register`, `/auth/oauth/sign-up`, `/auth/invitations/accept` y `/events/{id}/registrations` piden `legalVersion` (la vigente, `LEGAL_VERSION` de `@runkay/rules`); sin ella responden 400. Web y mobile de esta rama ya la envían; un build viejo de la app no puede registrarse ni inscribirse. `GET /api/auth/me` suma `legalVersion`. Nuevos: `POST /api/legal/acceptance`, `POST /api/complaints` (público, 10 por hora por IP) y `GET /api/complaints` (super admin).
- **Base:** migración `CreateLegalTables1795575000000` (columnas `users.legalVersion` y `legalAcceptedAt`, tablas `legal_acceptances` y `complaints`; solo agrega). Probada sobre una copia desechable de la base local: sin diferencias nuevas. Siguen las tres de antes (`social_identities.email`, `email_verified`, valor por defecto de `events.modalities`): las arregló el Bloque D2.
- **Cuentas creadas sin formulario** (Google o Apple con correo, cuentas anteriores a hoy): la web las manda a `/aceptar-terminos` antes del panel (`needsLegalAcceptance`; el super admin no). Mobile no tiene ese paso.
- **Sin `/cookies`:** solo hay cookies necesarias; se explica en la política de privacidad.
- **Datos de la empresa:** variables `RUNKAY_COMPANY_*` y `RUNKAY_PRIVACY_EMAIL` en backend y web (compose y `.env.example`); vacías, se ve «POR COMPLETAR». **No se inventó ningún dato.**
- **Átomo `Checkbox` (web):** `label` acepta `ReactNode` (para los enlaces). `validationMessage` tiene un mensaje propio para una casilla obligatoria.
- **Texto corregido:** el formulario de inscripción (web y mobile) decía «Tus datos solo los ve el organizador del evento»; también los ve el super administrador.
- **Mario:** no se tocó el perfil deportista. Sí se agregó la casilla al `RegistrationForm` de inscripción.
- **Capturas:** `.capturas-ds/beta-bloque-d1/` (fuera de Git).

Antes:
**Beta, Bloque C: evento público e inscripción** (2026-12-04, misma rama `feat/beta-organizador-evento`, sin commit ni push). Con esto quedan los tres bloques del prompt; pagos, fotos y métricas vienen después.

- **La inscripción la construyó Claude** con el OK del dueño («sigue con el bloque C»), aunque HANDOFF la reservaba para Mario. No se tocó el perfil deportista: solo `EventRegistrationPanel` (el punto de entrada que se le había dejado) y páginas nuevas. **Avisar a Mario** antes de que siga con la inscripción.
- **Contrato de API:** modalidades con `price`, `capacity`, `registrationDeadline` (y `id` en la entrada, para conservarlas al editar); `GET /api/events/{id}` suma `spotsLeft`. Endpoints nuevos: `POST /api/events/{id}/registrations`, `GET /api/events/{id}/registrations/mine`, `GET /api/events/{id}/registrations`, `POST /api/registrations/{id}/confirm` y `/cancel`.
- **Cambio de comportamiento al editar:** antes cada edición generaba IDs nuevos para las modalidades; ahora se conservan si el cliente envía el `id` (web y mobile lo hacen). Un cliente viejo que no lo envía recrea las modalidades, y la API rechaza la edición si eso quitaría una modalidad con inscritos.
- **Base:** migración `CreateRegistrations1795574000000` (tabla `registrations`, índice único parcial por evento, modalidad y cuenta activa). Precio, cupo y fecha límite viven en el jsonb de `events.modalities`, sin cambio de columnas. Probada sobre una copia desechable sin diferencias nuevas.
- **Una persona por modalidad:** por cuenta **y** por documento (tipo y número), para que no se inscriba dos veces con otra cuenta.
- **Cupos y concurrencia:** la inscripción bloquea la fila del evento en una transacción. La e2e manda 8 inscripciones simultáneas a un cupo de 3 y entran exactamente 3.
- **Login con vuelta:** `/login?volver=` (solo rutas del sitio, `safeReturnPath`) para correo y contraseña, al crear la cuenta y con redes sociales (el destino viaja en la cookie del intento).
- **Revisión de código antes del push** (`/code-review` en los tres submódulos): se corrigieron, entre otros, una redirección abierta con tabulador en `volver`, la inyección de fórmulas en los CSV, la carrera entre editar un evento e inscribirse, el correo «enviado» sin proveedor en producción y el enlace a localhost sin `RUNKAY_SITE_URL`. También se corrigió en `@runkay/rules` que precios como S/ 19.99 se rechazaban por coma flotante y que despublicar un evento ya empezado permitía editarlo. **Pendientes de decisión del dueño:** despublicar un evento con inscritos que todavía no empezó (hoy se permite y sus inscritos dejan de ver la página) y que un tercero gaste el límite de 3 correos por hora de otra persona.
- **Mobile:** detalle del evento con precios y «Inscribirme», pantalla `EventRegistration`. El panel de inscritos es solo de web. Sin revisión en emulador, por pedido del dueño.
- **Capturas:** `.capturas-ds/beta-bloque-c/` (fuera de Git), 7 pantallas a 390 y 1440 px con datos «(demo)» en una base desechable.

Antes:
**Beta, Bloque B: olvidé mi contraseña** (2026-12-04, misma rama `feat/beta-organizador-evento`, sin commit ni push). Detenido al cerrar el bloque: C espera el OK del dueño.

- **Contrato de API nuevo:** `POST /api/auth/password-reset` (siempre 202 con el mismo texto, sin esperar el envío), `/check` y `/confirm` (204; cierra todas las sesiones, no abre una). Tokens en `account_tokens` con `purpose = 'password_reset'`, 1 hora. Sin migración nueva.
- **Cuentas sin contraseña** (redes sociales u organizador sin activar) reciben un correo que explica cómo entrar, sin enlace: este flujo no define contraseñas para ellas (sigue pendiente del dueño).
- **Límite de intentos:** `ClientIpThrottlerGuard` reemplaza a `ThrottlerGuard` en todos los endpoints de acceso y limita por la IP del cliente que manda la web, firmada con `RUNKAY_PROXY_KEY` (encabezados `X-Runkay-Client-Ip` y `X-Runkay-Proxy-Key`; en la web, `authFetch` en `src/infrastructure/api/client-ip.ts`). Resuelve el «problema conocido» de la IP compartida. Sin la clave en los dos lados, todo sigue como antes. Además, 3 correos por hora por dirección (`MemoryRequestLimiter`, en memoria: con varias instancias hay que pasarlo a un almacén compartido).
- **Correo:** `SmtpMailSender` (nodemailer 8.0.2, agregado al lockfile de la raíz sin cambiar otras versiones) y `mailSenderFromEnv` según `RUNKAY_MAIL_PROVIDER` (`log` o `smtp`) y `SMTP_*`/`RUNKAY_MAIL_FROM`; en compose y `.env.example`. **Proveedor sin elegir.**
- **Mobile:** «¿Olvidaste tu contraseña?» en el login y la pantalla `ForgotPassword`; el enlace del correo abre la página web. **Pendiente:** enlaces profundos (App Links / Universal Links) para abrir la pantalla de contraseña nueva dentro de la app. Sin revisión en emulador, por pedido del dueño.
- **Capturas:** `.capturas-ds/beta-bloque-b/` (fuera de Git), 6 pantallas a 390 y 1440 px, con el flujo real.

Antes:
**Beta, Bloque A: organizador** (2026-12-04, `PROMPT_organizador_evento.md` del dueño). Rama `feat/beta-organizador-evento` en backend (sale de `social-sign-in`), web y mobile (salen de `feat/design-system-v1-fase-5`) y la plataforma. **Sin commit, push ni PR hasta el OK del dueño.** Detenido al cerrar el bloque: B y C esperan su OK.

- **Contrato de API nuevo o cambiado:** `POST /api/users/organizers` recibe solo `{ name, email }` (con `password` responde 400) y devuelve `invitation: { expiresAt, sent }`; `POST /api/users/{id}/invitation`; `POST /api/auth/invitations/check` y `/accept`; `POST /api/events/{id}/publish` y `/unpublish`; el perfil del organizador suma `yape`, `yapeHolder` y `paymentNote`; `GET /api/dashboard` suma `invitationExpiresAt` en `users`; `PUT /api/events/{id}` edita borradores en cualquier momento.
- **Base:** migraciones `CreateAccountTokens1795572000000` (tabla `account_tokens`, solo hashes; la reutiliza la recuperación de contraseña del Bloque B con `purpose = 'password_reset'`) y `AddOrganizerPaymentFields1795573000000` (solo agrega columnas). Probadas sobre una copia desechable de la base local sin diferencias con la sincronización.
- **Hallazgo previo, no corregido:** en esa copia, la sincronización todavía agregaría `social_identities.email` y `email_verified` y el valor por defecto de `events.modalities`. `CreateSocialIdentities1795571000000` usa `CREATE TABLE IF NOT EXISTS`, así que no agrega las columnas a una tabla creada antes por la sincronización. Una base con `DB_SYNC=false` quedaría sin esas columnas.
- **Correo:** puerto `MailSender` (`src/shared/domain/mail-sender.ts`) con `LogMailSender`; en producción no escribe el cuerpo. El proveedor real va en el Bloque B.
- **`@runkay/rules`:** `account-links.ts` (mensajes del enlace), `accounts.ts` (estado de la cuenta), `payment.ts` (Yape) y en `events.ts`: `publish`/`unpublish` en `refuseEventChange`, `eventStage`, `canDuplicateEvent` y `duplicateEventValues`.
- **Duplicar** no guarda nada: abre «Nuevo evento» lleno, sin fechas (`?copiar=` en web, ruta `CreateEvent` con `copyOf` en mobile). Por eso `events.date` sigue siendo obligatorio.
- **Bases desechables** en el Postgres local: una para e2e, una copia para migraciones y una para capturas ( cuentas `…@runkay.test` con contraseña solo en el scratchpad de la sesión). Se pueden borrar.
- **Capturas:** `.capturas-ds/beta-bloque-a/` (fuera de Git), 9 pantallas a 390 y 1440 px.

Antes:
**Ajustes del dueño sobre la fase 5** (2026-12-02, misma rama `feat/design-system-v1-fase-5` en runkay-web y la plataforma).

- **Acceso social:** `/login` vuelve a mostrar siempre las cinco redes (`socialProviders` de `@runkay/rules`). `listSocialProviders` se quitó de `oauth.api.ts` porque quedó sin uso.
- **Header:** `Navbar` en variante `plain` o `floating` es fijo arriba (`sticky` y `fixed`) y suma `data-scrolled` al bajar (fondo crema y sombra). El acceso (`AuthPageLayout`) usa `PublicHeader` y recibe `photo` (el héroe de `fotos-dev`); sin foto queda el paisaje.
- **Autocompletado:** `SearchBar` acepta `suggestions` (combobox de ARIA, `rankSuggestions` sin tildes). `PublicSite/search-suggestions.ts` las arma con ciudades, deportes, organizadores y eventos para el home y `/eventos`.
- **Select propio:** el átomo `Select` es un botón `combobox` con lista del DS y un `<select>` oculto para formularios y `onChange`; `onBlur` ahora es `() => void`. Los filtros de ciudad y fecha y «Filas por página» lo usan. Las historias que usaban `selectOptions` hacen clic en la opción.
- **Lo destacado:** `splitHomeEvents` acepta `hasPhoto` y destaca primero los eventos con foto de su organizador.
- **Más fotos (2026-12-02, segunda vuelta):** 7 fotos nuevas de Lima 42K, Media Maratón de Lima y Peru Trail Series en `fotos-dev` (registradas en `runkay-web/docs/producto/fotos.md`). andesrace.pe rechaza descargas automáticas, así que Andes Race sigue con 2. `SitePhotos` suma `blocks` (bloques del home); `CoverBlock` acepta `photo`; las tarjetas de disciplinas toman la foto de un evento de esa disciplina.
- **Eventos demo en borrador (base local):** los 103 eventos de las cuentas `…@runkay.test` pasaron a borrador a pedido del dueño; solo se ven los 6 reales. Su estado anterior está en `.capturas-ds/eventos-demo-estado-previo.csv` y `.capturas-ds/restaurar-eventos-demo.sh` lo devuelve.
- **Datos locales reales (fuera de Git):** `.capturas-ds/seed-organizadores.cjs` carga con el `DemoSeeder` a Andes Race, Lima 42K, Media Maratón de Lima y Peru Trail Series (cuentas `…@organizadores.runkay.test` con contraseña aleatoria no guardada) y 6 eventos tomados de sus sitios (`.capturas-ds/sitios/eventos.json`). Correr con `TZ=UTC`. Fechas reales salvo dos supuestos de prueba: Lachay Trail el 18 de octubre de 2027 (el sitio no da año) y la Media Maratón de Lima el 22 de agosto de 2027 (la de 2026 fue el 23 de agosto).

Antes:
**Design System v1, fase 5: mobile** (2026-12-02). Rama `feat/design-system-v1-fase-5` en runkay-mobile (sale de `feat/design-system-v1`), runkay-web y la plataforma (salen de la fase 4). **Sin push ni PR hasta el OK del dueño.** Con esto quedan las cinco fases.

- **Componentes con los mismos nombres que web:** `Button` (`primary` en tinta, `brand`, `secondary` con borde fino), `Chip` (`variant`, activo en tinta), `SearchBar`, `EventCover` (`react-native-svg`, paletas en `molecules/EventCover/cover-palettes.ts`, también `disciplineAccent`), `EventCard` (`components/Events/`, con `EventDate` y `event-dates.ts`) y `OrganizerEventCard` (antes `Dashboard/EventCard`).
- **Pantallas:** `LoginScreen` con `AuthBenefits` debajo del formulario (`AuthLayout` suma `aside`); `DashboardHome` con `accent` en cada `StatCard` y colores por disciplina en la dona; `EventsListView` muestra `EventCard` a quien solo consulta y `OrganizerEventCard` a quien gestiona; `EventProgramDetails` acepta `withCover` (portada, fecha y modalidades con categorías) y lo usa el diálogo de la lista.
- **Tokens:** `tokens.ts` suma `shadowFloat`; los radios `field`, `panel` y `hero` se quitaron de `tokens.json`, de `tokens.css` (web y docs) y de `tokens.ts`. `Surface` en web acepta `compact`, `sm`, `md` y `lg`. `theme/mix.ts` mezcla colores para los tonos suaves.
- **Fotos:** `paisaje-andes.png` reemplaza a `running-arequipa.jpg` en la historia de `Image`.
- **APK:** el APK de depuración que había no traía `react-native-svg`; se recompiló con `./gradlew installDebug`.
- **Capturas:** emulador Android, con una cuenta de deportista de prueba creada en la base local (`capturas.ds.…@runkay.test`; la contraseña está solo en `.capturas-ds/cuenta-prueba.txt`, fuera de Git).

Antes:
**Design System v1, fase 4: panel** (2026-12-02). Rama `feat/design-system-v1-fase-4` en runkay-web y en la plataforma (salen de `feat/design-system-v1-fase-3`). **Sin push ni PR hasta el OK del dueño.**

- **Radios y sombra:** en `ui.css`, `account.css` y las historias, `radius.field` → `sm`, `panel` → `md`, `hero` → `lg` y `shadow.raised` → `shadow.card`. Los tokens viejos siguen en `tokens.json` porque mobile los usa; se limpian en la fase 5. `compact` se queda.
- **Barra lateral clara:** destino actual en `brand-soft`, texto en tinta y negrita; hover en `chip-bg`.
- **KPIs con color suave:** `StatCard` acepta `tone`; `DashboardView` asigna uno por tipo de indicador.
- **Gráficos:** `ChartDatum.color` opcional; la dona por disciplina usa `disciplineAccent` (tonos del paisaje con 3:1 o más). La barra mensual sigue en verde de marca.
- **Tablas y paneles:** encabezado de tabla en `chip-bg`; paneles, indicadores y tarjetas con `shadow-card`.
- **Formularios:** `fields.css`, `select.css` y `schedule.css` pasan a tokens directos (sin colores de reserva ni radios sueltos, salvo la geometría de los íconos del calendario). Envío en `brand`: `EventForm`, `OrganizerForm`, `OrganizerProfileForm` y el organismo `Form`.
- **Borrado:** la regla `.dashboard-photo` de `account.css`, sin uso. Con el OK del dueño, también la foto sin registro `running-arequipa` (web, docs y mobile): las historias del catálogo y `docs/design-system/index.html` usan la ilustración propia `paisaje-andes.svg` (`paisaje-andes.png` en mobile).
- **Capturas:** del Storybook (marco, inicio, tablas, formularios), porque el panel pide sesión.

Antes:
**Design System v1, fase 3: cuenta** (2026-12-02). Rama `feat/design-system-v1-fase-3` en runkay-web y en la plataforma (salen de `feat/design-system-v1-fase-2`). **Sin push ni PR hasta el OK del dueño.**

- **Acceso y registro** (`/login`, `/login?registro=1`, `/login/completar`): `AuthPageLayout` nuevo, con el formulario en tarjeta blanca y un panel claro (paisaje de los Andes y tres beneficios que el producto cumple). Botones de enviar en `brand` (`AuthForm`, `SocialSignUpForm`, `PasswordForm`).
- **Redes: solo las que funcionan.** `/login` llama a `listSocialProviders()` (`GET /api/auth/oauth/providers`) y pasa a `SocialSignIn` solo esas. **En local no aparece ninguna**, porque la API responde `[]` sin credenciales. Esto reemplaza la decisión anterior de mostrar siempre las cinco.
- **Perfil de deportista:** no existía como página. «Mi cuenta» (`/dashboard/cuenta`) suma `AccountProfile` («Tus datos»: nombre, tipo de cuenta, correo y forma de acceso, solo lectura) arriba de la contraseña. **Pendiente del dueño:** si quiere editar datos o un perfil con más información (deportes, ciudad), es una función nueva y necesita backend.
- **Borrado:** `docs/design-system/tokens.landing-conceptos.json` (colores del cartel), que ya nadie usa.

Antes:
**Design System v1, fase 2: web pública** (2026-12-02). Rama `feat/design-system-v1-fase-2` en runkay-web y en la plataforma (salen de `feat/design-system-v1`). **Sin push ni PR hasta el OK del dueño.**

- **`/eventos`:** cabecera clara con `SearchBar` compacto, `EventFilters` (chips con cifra, ciudad y fecha), cuadrícula de `EventCard`, 12 por página con `Pagination` en modo enlaces (`?pagina=`) y `CoverBlock` para crear cuenta. Ya no agrupa por mes. La ruta lee los filtros con `parseEventFilters`.
- **`/eventos/[id]`:** tarjeta de fecha, portada con `Foto` (foto del organizador o paisaje), modalidades, programa (solo horarios de salida y cierre cargados), categorías, recorrido y lugar, `EventRegistrationPanel` (mismas props: el punto de entrada para Mario no cambió) y relacionados en `EventCard`.
- **`/organizadores/[id]`:** ahora dentro de `PublicShell`; `OrganizerPublicProfile` cambió a banda `brand-soft` con contacto y `EventCard` (recibe `photos`).
- **`/creditos`:** pasa a las clases de `public-pages.css`.
- **Compartido:** `PublicSite/event-filters.ts` (texto, disciplina, ciudad, fecha, página; el home lo reutiliza desde `home-filters.ts`), `EventFilters`, `CoverBlock`, `event-photos.ts` (antes `Landing/home-photos.ts`). `Pagination` acepta `hrefTemplate` y `PaginationButton` acepta `href`.
- **Borrados por duplicar el sistema:** `EventTile` (`EventPhotoCard`, `EventGrid`, `DateBadge`), `EventSearch`, `Decor` y `artwork.ts`. Con el OK del dueño (2026-12-02) también `Countdown`, `CountUp` y `PeruMap`, que ya no se usaban; `peru-regions.ts` sigue porque `/eventos` acepta `?region=`. `public-site.css` queda solo con el marco.
- **Siguiente:** fase 3 (crear cuenta, iniciar sesión, perfil de deportista) con el OK del dueño.

Antes:
**Design System v1, fase 1: base compartida** (2026-12-02, `PROMPT_design_system_todas_las_paginas.md` del dueño). Rama `feat/design-system-v1` en runkay-web (sale de `feat/home-v4`, porque `master` todavía no tiene el home v4 ni el sitio público) y en la plataforma (sale de `feat/home-v4`). **Sin push ni PR hasta el OK del dueño.** Un PR por fase.

- **Fuente:** `docs/design-system/fuente/` es la copia del artifact del Design System del dueño (README, `tokens.json` del sistema, y guía y vista de cada componente). No se copió encima de `docs/design-system/` para no pisar `tokens.json`, que sigue siendo la única fuente.
- **Tokens en revisión:** `docs/design-system/tokens.experimental.json` (formato de `tokens.json`; solo lo que cambia o se agrega, con `mapping` de nombres y `outsideTheSystem` para las variantes de portada que el sistema nombra pero no define). `scripts/sync-tokens.mjs` genera además `runkay-web/src/presentation/theme/tokens.experimental.css`, que `app/globals.css` carga después de `tokens.css`. Aprobado y fusionado (ver abajo).
- **Componentes:** `Button` (variante nueva `brand`; `primary` pasa a tinta y `secondary` a superficie con borde), `Chip` (`variant` `filter`, modo enlace con `aria-current`, activo en tinta), `SearchBar` (molécula nueva), `Navbar` (`variant` `plain` y `floating`; la barra del panel sigue `solid`), `Footer` (sobre el fondo), `EventCover` (solo tokens; escenas según su guía), `EventCard` (organismo nuevo en `PublicSite/`), `PublicHeader` y `PublicFooter` (producto; `PublicShell` los usa y `SiteFooter` se borró). La tarjeta del panel `Dashboard/EventCard` se renombró a `OrganizerEventCard`.
- **Home:** recompuesto con esos componentes; `landing.css` solo usa tokens. Se borraron `docs/design/tokens.home-v4.json` y su prueba; ahora `theme/design-system-v1.test.ts` rechaza colores, radios o sombras sueltos en los archivos del sistema y comprueba que cada token usado exista.
- **Efecto global:** los tokens nuevos de `canvas`, `ink`, `muted` y `border` y el `Button` primario en tinta cambian también el panel y el acceso. Los formularios aún usan `primary` (tinta); el sistema pide `brand` en formularios: se ajusta en las fases 3 y 4.
- **Tokens aprobados (2026-12-02):** el dueño aprobó el diff, la correspondencia de nombres y las variantes de portada. Se fusionaron en `tokens.json` (versión 1.0), se borró el experimental, se regeneró `tokens.css` y se actualizaron `docs/design-system/tokens.css`, `og-theme.ts` y `runkay-mobile/src/theme/tokens.ts` (rama `feat/design-system-v1` en mobile, desde `tokens-display-hero`; su prueba de sincronización ahora pasa `mountain-1` a `mountain1`). Mobile cambia de colores y de cuerpo de texto (17), pero sus pantallas pasan al sistema en la fase 5.
- **Siguiente:** fase 2 en la rama `feat/design-system-v1-fase-2` (sale de `feat/design-system-v1`).

Antes:
**Fotos reales en el home v4** (2026-12-02, pedido del dueño, rama `feat/home-v4`). 9 fotos de prueba en `runkay-web/public/fotos-dev/`, fuera de Git: el héroe es de Peru Trail Series (Calango) y hay dos por organizador para portadas. Se descargaron solo de andesrace.pe, lima42k.com.pe, perutrailseries.pe y mediamaratondelima.com.pe, con el permiso de los organizadores que indicó el dueño. Están registradas en la tabla «Fotos de desarrollo» de `runkay-web/docs/producto/fotos.md`, con URL de origen y autor si aparece.
- **Cómo llegan al home:** `public/fotos-dev/fotos.json` (local) lista la foto del héroe y las de cada organizador. `src/infrastructure/photos/dev-photos.ts` lo lee solo fuera de producción, y `Landing/home-photos.ts` asigna a cada evento solo fotos de su propio organizador. Tipos `SitePhoto` y `SitePhotos` y `organizerKey` en `domain/entities/site-photo.ts`.
- **Ningún evento de la base es de esos cuatro organizadores** (los 76 son de los organizadores de demo), así que hoy las portadas siguen con el paisaje y solo el héroe lleva foto. Si se cargan eventos de esos organizadores con el mismo nombre, sus portadas toman las fotos solas.
- **Protección verificada:** `npm run build` falla con un archivo que nombra `fotos-dev/` y con una foto en `public/fotos/` sin fila en la primera tabla; la tabla de desarrollo no habilita publicar. `next start` en producción no menciona `fotos-dev` en el HTML.
- **Para publicarlas:** copiarlas a `public/fotos/` y agregar su fila a la primera tabla, con un autor real o la decisión del dueño sobre «No figura».

Antes, en la misma rama:
**Home v4** (2026-12-02, `PROMPT_home_v4.md` del dueño). Rama `feat/home-v4` en runkay-web (sale de `public-site`, porque `master` todavía no tiene `/eventos` ni el detalle a los que enlaza el home) y en la plataforma (sale de `public-site-social`). **Sin push ni PR: el dueño lo pidió así hasta revisar.** Alcance: solo el home (`app/(landing)/page.tsx` y `Landing/`); no se tocó mobile, backend, el acceso ni el dashboard.

- **Especificación:** `runkay-web/docs/design/home-v4.html` es el artboard «Home (v4)» del canvas del dueño («Propuesta visual clara: portada y registro»), sin el runtime del editor; `home-v4-1/2/3.png` son capturas de esa especificación a 1440 px (el dueño no adjuntó las suyas).
- **Reemplaza** la portada «Cartel deportivo» (fondo noche y lima). El acceso (`AuthPageLayout`, `auth.css`) sigue con el cartel porque el prompt pide no tocar el registro; los tokens `concept-1-cartel` siguen en uso ahí.
- **Componentes nuevos:** `PublicSite/EventCover.tsx` (paisajes SVG por disciplina, paletas en `cover-palettes.ts`), `Landing/FeaturedEvents.tsx` (cliente, flechas), `Landing/HomeCards.tsx`, `Landing/home-filters.ts` (filtros en la dirección). `Foto` cambió de contrato: `src?`, `alt`, `credit?` y la disciplina del paisaje de reemplazo; ya no recibe un registro. `PhotoCreditsView` arma su propia figura.
- **Fotos:** registro que habilita publicar en `runkay-web/docs/producto/fotos.md` (vacío). `scripts/check-fotos.mjs` corre en `npm run build` (y por eso en `npm run verify`); falla si un archivo de `public/fotos/` no tiene fila con permiso = sí o si el código nombra `fotos-dev/` fuera de `photo-source.ts`. `public/fotos-dev/` está en el `.gitignore` de web y en el `.dockerignore` de la plataforma. **No hay CI en GitHub** (no existe `.github/workflows`): el chequeo corre en el build local y en el de Docker.
- **Datos:** sin precios en `Event`, así que no hay filtro «Solo gratis». Las cifras, ciudades y disciplinas salen de `GET /api/events/upcoming`.
- **Tokens experimentales:** `runkay-web/docs/design/tokens.home-v4.json` (colores, radios, sombras y paletas de portada). `Landing/home-tokens.test.ts` falla si `landing.css` o `cover-palettes.ts` se desincronizan. **Pendiente del dueño:** aprobar que pasen a `docs/design-system/tokens.json`.
- **Pendiente del dueño:** revisar las capturas a 1440 y 390 px, dar el OK antes de llevar el estilo a otras pantallas y entregar las fotos con permiso.

Antes, **sitio público para deportistas, segunda versión** (2026-12-02). En revisión, sin merge: [runkay-web#1](https://github.com/jdanielarenasv/runkay-web/pull/1), [runkay-mobile#1](https://github.com/jdanielarenasv/runkay-mobile/pull/1) (tokens) y el PR de la plataforma (rama `public-site-social`). El dueño pidió más impacto: banner oscuro animado, fotos, buscador, cuenta regresiva, carrusel, mosaico de disciplinas, transiciones entre páginas y un pie nuevo. Lo acompaña el acceso con redes sociales (Google, Facebook, Apple y Strava). Ver «Sitio público para deportistas» y «Acceso con redes sociales» en FEATURES.md. Por la regla del Prompt v4 («en una web que dice Perú, solo fotos de peruanos y de eventos hechos en el Perú»), se retiraron el mismo día las 21 fotos CC0 de deportistas extranjeros. El sitio usa arte de color por disciplina hasta que lleguen fotos autorizadas (registro y auditoría en [docs/producto/fotos.md](producto/fotos.md); componente `Foto` y `photo-registry.ts`). Las fotos retiradas siguen en el historial de la rama `public-site` de runkay-web: conviene «Squash and merge».

- **Para Mario (inscripción):** la base está lista y la inscripción no existe. El punto de entrada es `runkay-web/src/presentation/components/PublicSite/EventRegistrationPanel.tsx`. Sin sesión invita a crear cuenta; con sesión hoy lleva al organizador, y ahí va la acción de inscribirse. La API ya devuelve `organizer` y `modalities` (con sus `categories`) en `GET /api/events/:id`.
- `eventsApi.findById` ahora devuelve `null` ante un 404 o un 400.
- `GetUpcomingEventsUseCase` recibe solo `findUpcoming`. Hay un caso de uso nuevo, `GetPublicEventUseCase`.
- El ámbar (`chart-amber`) se usa como decoración en el sitio público, con aprobación del dueño. Está anotado en el inventario.
- Tokens nuevos en el Design System: `typeSize.display-hero` (88) y `motionMs.slow` (640), sincronizados en web (`tokens.css`) y mobile (`tokens.ts`).
- **Prompt v4** (portada y acceso, tres conceptos): el dueño eligió el **concepto 1 «Cartel deportivo»** y quedó aplicado a la portada (`LandingView`) y al acceso (`AuthPageLayout`, `SocialSignIn` debajo del formulario) el 2026-12-02. Los conceptos 2 y 3 se borraron, y también la portada anterior y sus piezas (`DisciplineMosaic`, `Marquee`, el carrusel). **Pendiente del dueño:** aprobar que los colores del concepto (`concept-1-cartel` en `tokens.landing-conceptos.json`) pasen a `tokens.json` y a mobile; hoy viven como variables en `Landing/landing.css` y `Account/auth.css`.

En paralelo, **acceso con redes sociales** (2026-12-02), aprobado por el dueño: Google, Facebook, Apple y Strava en `/login` para deportistas (ver «Acceso con redes sociales» en FEATURES.md). En revisión, sin merge: [runkay-backend#2](https://github.com/jdanielarenasv/runkay-backend/pull/2) y [runkay-web#1](https://github.com/jdanielarenasv/runkay-web/pull/1), más `@runkay/rules` (`social.ts`), compose y `.env.example` en el PR de la plataforma.

- **Contrato de API nuevo:** `GET /api/auth/oauth/providers`, `GET /api/auth/oauth/{provider}/authorization-url`, `POST /api/auth/oauth/{provider}` (200 sesión o 202 registro pendiente) y `POST /api/auth/oauth/sign-up`. `GET /api/auth/me` suma `hasPassword`; `PUT /api/auth/password` responde 400 a una cuenta sin contraseña.
- **Base:** tablas `social_identities` y `social_sign_up_tickets` (migración `CreateSocialIdentities1795571000000`, solo crea tablas; comprobada contra la sincronización sin diferencias).
- **Web:** rutas `app/auth/[provider]` y `app/auth/[provider]/callback` (GET y POST para Apple), página `/login/completar`, componentes `Account/SocialSignIn.tsx` y `Account/SocialSignUpForm.tsx`, historias `Product/SocialSignIn` y `Product/SocialSignUpForm` (**falta correr `npm run test:stories`**: no se corrió para no chocar con la sesión del sitio público). Los botones usan las clases de `Button` (`ds-btn`) con la marca del proveedor, porque `Button` solo acepta íconos del catálogo.
- **Para el contenedor:** hay que reconstruir el contenedor del backend para que tenga los endpoints; sin credenciales no aparece ningún botón.
- **Corrección de seguridad (revisión de código, mismo día):** el vínculo automático por correo permitía tomar una cuenta ajena. Alguien ocupaba el correo de otra persona (registro con contraseña, el correo escrito tras Strava o el de Facebook) y, cuando la dueña real entraba con Google, su identidad quedaba en esa cuenta. Ahora `social_identities` guarda `email` y `email_verified`, y un Google o Apple verificado solo se vincula a una cuenta de deportista **sin contraseña** cuyo correo ya probó un proveedor en otra identidad vinculada. En cualquier otro caso responde 409 («Entra como la creaste…»). Las cuentas con contraseña nunca se vinculan solas.
- **El correo escrito en «Completa tu registro» no se comprueba**, igual que el del registro con contraseña: Runkay no envía correos. Esas cuentas quedan con el correo sin probar y no pueden ser destino de un vínculo. **Decisión pendiente del dueño:** confirmar el correo por mensaje.
- **`GET /api/auth/me`** carga el hash de la contraseña en la misma consulta de la sesión (antes hacía una segunda consulta para `hasPassword`).
- **Garmin Connect** (agregado el mismo día, a pedido del dueño): quinto proveedor, `garmin` en `@runkay/rules` («Garmin Connect»), `GarminProvider` en el backend con PKCE y variables `GARMIN_CLIENT_ID` y `GARMIN_CLIENT_SECRET` (compose y `.env.example`). Solo da `userId`, sin correo ni nombre: usa «Completa tu registro» y nunca es destino de un vínculo. Las direcciones salen de la especificación oficial de Garmin (`OAuth2PKCE.pdf` del portal de desarrolladores). El token es `https://connectapi.garmin.com/di-oauth2-service/oauth/token`, no `diauth.garmin.com`, que aparece solo en guías de terceros. Requiere solicitar el ingreso al Connect Developer Program; no se probó con credenciales reales. **Web:** el botón y la marca los pone la sesión que rediseña el login (`Account/SocialSignIn.tsx`). Las rutas `app/auth/[provider]` ya sirven para Garmin sin cambios.
- **Problema conocido (previo):** `ThrottlerGuard` limita por `req.ip`, y todos los pedidos de la web a la API (login, registro y redes sociales) salen del servidor de la web con la misma IP. Los 10 pedidos por minuto se comparten entre todas las personas. Hace falta limitar por la IP del cliente (por ejemplo, con un encabezado de confianza que ponga la web) o con otra clave.
- **Pendiente:** Mobile (botones y flujo nativo con los SDK de cada proveedor o `AuthSession`); probar cada proveedor con credenciales reales (Apple necesita un túnel HTTPS); decidir si las cuentas sin contraseña pueden definir una.

Antes, el **catálogo amplio de datos demo** (2026-12-02), pedido por el dueño: `npm run seed:demo` ahora suma 17 organizadores con 5 a 7 eventos cada uno (102 eventos de running, ciclismo, natación y triatlón), con varias distancias por evento y categorías por edad y nivel (Novel, Máster, Ultramáster, Élite, relevos). Datos en `runkay-backend/src/seed/demo-catalog.ts`; cuentas en [DEV_USERS.md](DEV_USERS.md). Cargado en la base local de Docker Compose. En revisión, sin merge: [runkay-backend#1](https://github.com/jdanielarenasv/runkay-backend/pull/1) y el PR de la plataforma (rama `seed-demo-catalog`), que apunta a esa rama del backend.

Antes, **cambiar la contraseña y desactivar organizadores** (2026-12-02), aprobado por el dueño, más las pruebas que faltaban de editar y cancelar eventos y la revisión en pantalla de web. Está integrado en `main` (backend, mobile y plataforma) y `master` (web) y publicado (ver «Cuentas: contraseña y acceso de organizadores»).

Antes, **editar y cancelar eventos** (2026-11-30) quedó integrado en `main` (backend, mobile y plataforma) y `master` (web) y publicado.

Antes de eso, PROMPT_v2 quedó terminado e integrado: las fases 0 a 4 están en `main` (backend, mobile y plataforma) y en `master` (web). El 2026-11-30 también se quitó la compatibilidad con `runner` en los clientes y se corrigieron dos detalles de la plataforma (ver «Limpieza del 2026-11-30»).

Antes, Codex corregía los controles de formulario y se detuvo el 2026-11-26 por límite de uso (vuelve el 1 de diciembre de 2026). Ese trabajo se terminó y publicó en las sesiones siguientes; las secciones de abajo lo cuentan en orden.

## Estado del 2026-11-27 (ya publicado)
- Plataforma: `README.md` y `docs/design-system/{controles,design-system,reference}.css|js` modificados. Archivos nuevos: AGENTS.md, CLAUDE.md, CONTRIBUTING.md, docs/HANDOFF.md, docs/PROJECT_STATUS.md.
- runkay-web: `Input`, `PasswordInput`, `SearchSelect`, `ScheduleField`, `ClockPicker`, `OrganizerProfileForm`, layout del dashboard y Storybook modificados; nuevos `Input/fields.css`, `Organizers/OrganizerLogoField.tsx` y `Organizers/upload.css`.
- runkay-mobile: componentes `Input`, `PasswordInput`, `OrganizerLogoField`, `PickerSheet`, `CalendarPicker`, `ClockPicker`, `ScheduleField` y `SearchSelect` modificados.
- runkay-backend: `dist/` dejó de versionarse (ya estaba en .gitignore). No hay cambios de código.

## Decisiones de esta sesión
- `runkay-mobile/__tests__/App.test.tsx`: la prueba de login usa `findAllByType(Input)[0]`. `PasswordInput` ahora envuelve a `Input` y la prueba encontraba dos.
- `runkay-mobile/.eslintrc.js`: `Input` se suma a las excepciones de `react/jsx-props-no-spreading`, junto a `TextInput` y `TouchableOpacity`, porque `PasswordInput` reenvía las props de `Input`.
- AGENTS.md pasa a ser la fuente neutral y CLAUDE.md la importa.

## Verificación en web (2026-11-27)
Storybook en Chrome (escritorio) y la app real con Playwright a 390 px. Un solo borde, foco visible, select, calendario y reloj funcionando. Corregido: «Noviembre De»; cuadrícula de horas sin scroll interno; fecha y hora en una columna a menos de ~330 px; el primer campo inválido queda bajo la cabecera pegajosa; `lang="es"` y título con el nombre del producto (era «Create Next App»). La prueba de perfil espera ahora «Subir logo» en el estado vacío.

Errores de campo: resueltos con `ValidatedForm` (`src/presentation/components/Form/ValidatedForm.tsx`), que intercepta el evento `invalid`, traduce el mensaje y lo pasa a `Input` y `SearchSelect` por contexto. Cubierto por `tests/field-validation.spec.ts`.

Para correr el e2e: backend en :4000 con una base desechable, web compilada (`npm run build` + `next start`; el modo dev cuelga el evento `load` desde 127.0.0.1) y variables `RUNKAY_{ORGANIZER,ATHLETE,ADMIN}_{EMAIL,PASSWORD}` y `RUNKAY_PROFILE_TEST_{EMAIL,PASSWORD}`. `account-access.spec.ts` llama también a la API (`RUNKAY_API_URL`, por defecto `http://127.0.0.1:4000`) para crear su propio organizador. El backend limita los logins por minuto: usa `--workers=1` y espera entre corridas. La prueba de eventos no es idempotente con datos previos.

La base local (en los volúmenes de antes de diciembre de 2026) se migró el 2026-11-27 con `DB_SYNC=false` y `DB_MIGRATIONS_RUN=true`: se aplicaron las 5 migraciones y su único usuario, el administrador por defecto de entonces, pasó de `admin` a `super_admin`. Ya arranca con `DB_SYNC=true`. No hay organizadores ni eventos en esa base. El respaldo previo no se versionó.

## Pruebas de historias (2026-11-27)
- Web: `npm run test:stories` (`tests/storybook/stories.spec.ts`, config `playwright.storybook.config.ts`) recorre las 101 historias del build estático: render, `play`, consola y axe (serious y critical). Sirve el build con `python3 -m http.server` en el puerto 6007.
- Mobile: `__tests__/stories.test.tsx` renderiza las 92 historias con un compositor mínimo (aplica `args`, `render` y `decorators`). No usa `@storybook/react` porque es solo ESM y Jest 29 no lo transforma. No ejecuta los `play`.
- Defecto de producto corregido: en `SearchSelect` web, «Cargar más resultados» y «Reintentar» cerraban el popup y abortaban la carga porque el botón recibía el foco y luego se deshabilitaba. Ahora evitan el cambio de foco con `onMouseDown`.
- Historias corregidas: «Keyboard Dismissal» (el clic de `userEvent` no enfoca un `<summary>`) y «Choose Date/Time» (carrera con el `<dialog>` que tarda en desmontarse). `asyncUtilTimeout` sube a 5 s en `.storybook/preview.tsx`.
- No se volvió a correr el e2e de Playwright tras el cambio en `SearchSelect`.

## Sistema de diseño (HTML)
Actualizado el 2026-11-27 para reflejar lo hecho en la sesión: errores de campo propios (`accesibilidad.html`, `patrones.html`), pruebas de historias y la regla del foco en listas remotas (`equipo.html`, `accesibilidad.html`) y el campo de subida de logo con su estado vacío (`patrones.html`, `patrones.js`, `.sr-only` en `controles.css`). El prototipo del logo ahora usa `.runkay-upload*` en lugar del `<input type="file">` nativo. Verificado solo con comprobaciones del DOM en un navegador; no se revisó el aspecto visual de las páginas.

## Sistema de diseño completo (2026-11-28)
El usuario pidió un catálogo real: antes había 2 átomos y 7 moléculas, sin paleta ni tipografía visibles. Ahora, en Web y Mobile, con los nombres de [inventario.md](design-system/inventario.md):
- 8 fundamentos (Colors con hex y contraste WCAG, Typography, Spacing, Radius, Elevation, Layout, Motion, Iconography).
- 56 átomos, 22 moléculas, 16 organismos y 3 plantillas. Se eliminó el nivel Páginas; sus interacciones pasaron a `Organisms/AuthForm`, `OrganizerForm` y `EventForm`.
- Web: componentes en `runkay-web/src/presentation/components/ui/` con estilos solo con tokens (`ui.css`), historias en `src/stories/{foundations,atoms,molecules,organisms,templates}`. Mobile: `src/presentation/components/{ui,molecules,organisms}` y `src/theme/tokens.ts`.
- Web tiene la capa de tokens generada (`tokens.css`); antes definía 10 variables y usaba hex sueltos. `.account-theme` ahora alias de los tokens.
- Pruebas: Web 360 historias en navegador (`npm run test:stories`), 31 unitarias (Vitest) y 5 e2e; Mobile 263 pruebas, incluidas todas las historias y la sincronización con `tokens.json`.
- Se corrigieron defectos que las pruebas encontraron: Chip con botón anidado, spinner con `role="status"` dentro de Button y `FormField` pasando `invalid` a un `<input>`.

Decisiones abiertas:
- **Tipografía:** resuelta el 2026-11-28, Geist es la oficial. Ver la sección siguiente.
- Mobile dibuja los íconos con `View` porque no hay `react-native-svg`; los de disciplina son monogramas, no pictogramas. Las historias de Mobile no ejecutan `play` y no se vieron en emulador.
- Web no tiene ningún componente que use los átomos nuevos fuera de Storybook salvo `Button`: el resto de la app sigue con sus estilos y se migrará por pantallas.
- El respaldo de la base local previo a los roles, en el scratchpad, se perdió en una limpieza del directorio. La migración ya estaba verificada.

## Tipografía oficial: Geist (2026-11-28)
- `tokens.json` (v0.3) gana el grupo `font` (`sans`, `mono`). Web lo recibe en `tokens.css`; la hoja de la app y `ui.css` usan `var(--font-geist-sans, Geist)` para que Storybook y la app compartan la misma cadena de respaldo.
- Storybook web carga Geist con archivos locales (`.storybook/fonts`, `preview-head.html`), sin depender de la red. El sitio de documentación y los diagramas también (`docs/design-system/fonts`).
- Mobile: seis TTF en `assets/fonts` enlazados a Android (`android/app/src/main/assets/fonts`) e iOS (`UIAppFonts` y el proyecto Xcode) con `react-native-asset`. `applyGlobalFont()` sustituye `Text` y `TextInput` de `react-native` para elegir el archivo según el peso. Se verificó con una prueba que renderiza ambos. **No se probó en un emulador ni en un dispositivo, y el proyecto iOS no se compiló.**
- Limitación: Geist no tiene un ExtraBold estático, así que en Mobile el peso display usa Bold.

## Organismos genéricos y padding de Storybook (2026-11-28)
- El usuario rechazó los organismos por ser específicos de Runkay. Ahora hay 16 organismos genéricos en Web y Mobile (Navbar, Sidebar, TabBar, Footer, Hero, PageHeader, Form, FilterBar, DataTable, Dialog, Drawer, CollectionView, StatsGrid, Accordion, Wizard, Timeline) con datos neutros en sus historias. Lo específico pasó a `Product/` sin cambiar su lógica. Moléculas nuevas: Card, DropdownMenu, AvatarGroup y un FileUpload genérico que `OrganizerLogoField` compone.
- `Dialog` web no se centraba porque el reset de Tailwind quita el `margin: auto` de `<dialog>`. Corregido y con una historia que lo comprueba.
- Padding: la envoltura del tema en `.storybook/preview.tsx` pone el fondo y 24 px de padding en Docs y en cada historia; `preview-head.html` anula los márgenes propios de Storybook (incluido un borde transparente de 8 px del zoom). Se midieron 1.112 vistas (todas las historias y páginas de Docs a 1000 y 390 px): ninguna con contenido a menos de 24 px del borde. Se corrigieron Tabs, Stepper, Wizard, Pagination, FileUpload y Skeleton en pantallas estrechas.
- Resuelto el 2026-11-28 (sección siguiente).

## Todo el producto compone el catálogo (2026-11-28)
- **Navegación del dashboard (Web y Mobile).** `DashboardShell` usa la plantilla genérica `DashboardLayout`:
  - `AppSidebar` es `Sidebar` con `collapsed="auto"`, que pasa a riel en tablet;
  - `AppTabBar` es `TabBar`;
  - `AppTopBar` es `Navbar` con `IconButton` para volver y `Button` «Nuevo evento»;
  - `AccountMenu` es `DropdownMenu` con `Avatar`;
  - en Web, cerrar sesión va en `SignOutAccountMenu`. `shell.css` quedó solo con ajustes de producto.
- **Cambios en componentes genéricos:**
  - Web: `href` y `linkAs` en `Button`, `IconButton`, `MenuItem`, `DropdownMenu`, `Navbar`, `Sidebar` y `TabBar`, para usar `next/link`. `Navbar.leading`, `DropdownMenu.header`, `Sidebar collapsed="auto"`.
  - Plantillas genéricas `DashboardLayout` y `AuthLayout` (Web y Mobile). `Panel` pasó al catálogo de moléculas.
  - Mobile: `DropdownMenu` en modo `sheet`, y `Avatar`, `Card`, `Dialog`, `Navbar` y `TabBar` con props nuevas. Se eliminó `PickerSheet`; `Dialog` lo reemplaza.
- **Resto del producto.** Hero, panel, tarjetas, listas, usuarios, formularios, acceso, perfil del organizador y portada se rearmaron con átomos, moléculas y organismos del catálogo (ver la tabla de Producto en el inventario). La portada web usa la marca verde.
- **Contrato que cambió en Web:**
  - `DashboardShell` ya no recibe `accountAction`; acepta `account` opcional para Storybook.
  - Las opciones del menú de la cuenta son `menuitem`, y las e2e se actualizaron.
  - `Button` ya no es `'use client'`, para poder recibir `linkAs` desde páginas de servidor.
- **Pendiente menor (Web):** `Hero` sin `eyebrow`, `Grid` sin auto-fit, `Inline` sin `justify` y la falta de un componente fieldset/legend se resuelven hoy con estilos puntuales en producto.

## Organizador en los eventos y página pública (2026-11-28)
- **Backend:**
  - Cada evento lleva `organizer` (`id`, `name`, `city`, `logoUrl`): en `/api/events`, `/upcoming`, `/:id` y en `races` de `/api/dashboard`.
  - `logoUrl` es relativo a la API y versionado.
  - Endpoints públicos nuevos: `GET /api/organizers/{id}` y `GET /api/organizers/{id}/logo`.
  - Arquitectura:
    - puerto `OrganizerDirectory` en `users/domain` y adaptador TypeORM, que calcula el resumen en una sola consulta y la versión del logo con `md5` en SQL;
    - `EventPresenter` en `events`;
    - caso de uso `GetOrganizerPage` en el módulo nuevo `organizers`.
- **Web:**
  - Página pública en `/organizadores/{id}`.
  - `EventCard` muestra «Organiza …».
  - `Link` acepta `linkAs`; `Avatar` acepta `decorative`. Mobile no tiene `decorative`.
- **Mobile:**
  - `EventCard` con el organizador y pantalla `Organizer`.
  - `ListItem.accessibilityLabel`.
  - El logo de las historias usa `placehold.co`: sin red no se ve en Storybook.
- **Resuelto ese mismo día:** el logo pasó al almacenamiento de archivos (sección siguiente).

## Logo del organizador en almacenamiento de archivos (2026-11-28)
- **Almacenamiento:**
  - Puerto `FileStorage` en `src/shared/domain` y adaptador `LocalFileStorage`, que escribe en `RUNKAY_STORAGE_DIR`.
  - Compose monta el volumen `backend_storage` en `/app/storage`; el Dockerfile crea la carpeta con permisos de `nestjs`.
  - Para pasar a S3 basta un adaptador nuevo.
- **Guardado:**
  - Caso de uso `SaveOrganizerProfile`.
  - Clave `organizers/<id>/<sha256-16>.<ext>`; el hash es también la versión de la URL.
  - Escribe el archivo, guarda el perfil y solo después borra el anterior, si el perfil ya no lo usa.
  - Si falla el guardado, borra el archivo nuevo. Si falla la limpieza, el guardado igual responde bien y queda un aviso en el log.
- **Datos existentes:**
  - Migración `AddOrganizerLogoKey1795565000000`, no destructiva: agrega `logoKey`.
  - Al arrancar, `CopyLegacyLogos` copia los base64 al almacenamiento, de a uno, **sin borrarlos**.
  - El endpoint del logo usa el base64 como respaldo si falta el archivo, y deja un aviso en el log.
- **Contrato que cambió:**
  - `GET`/`PUT /api/users/organizers/me/profile` responden `logoUrl` en lugar de `logoDataUrl`.
  - El `PUT` sigue recibiendo `logoDataUrl`.
  - Web y Mobile ya están actualizados. Mobile manda el logo solo si cambió y su Storybook ya no usa imágenes externas.
- **Vaciar el base64 (2026-11-28):** comando `npm run logos:clear-legacy` (`src/scripts`, caso de uso `ClearLegacyLogos`).
  - Simula por defecto, con un contexto mínimo que no sincroniza el esquema ni ejecuta tareas de arranque.
  - `--apply` exige `RUNKAY_STORAGE_DIR` y vacía solo si el archivo ya existía y es idéntico byte a byte. Lo copiado en la misma ejecución se vacía en la siguiente.
  - Informa sin tocar los casos de archivo ausente o distinto, base64 inválido o error, y sale con código 2.
  - **Base local (revisada el 2026-11-28):** 0 perfiles de organizador, así que no hubo nada que vaciar. No tiene aún `logoKey`; se crea al arrancar el backend.
  - **Base del servidor:** pendiente correr el comando dentro del contenedor, primero sin `--apply`.


## El super administrador ve y edita perfiles de organizadores (2026-11-28)
- **Backend:** `GET`/`PUT /api/users/{id}/organizer-profile`, solo para el super administrador.
  - Usa los casos de uso `GetOrganizerProfile` (con `isOrganizer`) y `SaveOrganizerProfile`.
  - Responde 404 si la cuenta no es de organizador.
  - La ruta está separada de `/me/profile` para que `me` no choque con el UUID.
- **Web:** en Usuarios, «Editar perfil» abre `/dashboard/usuarios/{id}/perfil-organizador`, que reusa el formulario con la acción `submitOrganizerProfileAsAdmin`.
- **Mobile:** pantalla `ManagedOrganizerProfile`.

## Auditoría de cambios del perfil (2026-11-28)
- **Tabla `organizer_profile_changes`** (migración `CreateOrganizerProfileChanges1795566000000`):
  - guarda quién editó (`editorId`, y `editorName` y `editorRole` tal como eran);
  - guarda qué campos cambiaron, en `changes` (jsonb), y `changedAt`.
- **Al guardar:**
  - el perfil y el registro van en la misma transacción;
  - bloquea la cuenta del organizador, para que los guardados simultáneos se encadenen;
  - el primer guardado se compara contra los valores iniciales de la cuenta.
- **Quién ve el historial:** el organizador ve el de su perfil, sin el ID interno de otras cuentas; el super administrador ve el de cualquier organizador.

## Paginación del historial del perfil (2026-11-28)
- **Endpoints:** los dos endpoints de historial aceptan `?cursor=&limit=` (20 por defecto, máximo 50) y responden `{ items, nextCursor }`.
- **Cursor:** la columna `sequence` (identity). La migración `AddOrganizerProfileChangeSequence1795567000000` numera por fecha los registros existentes.
- **Web y Mobile:** botón «Ver cambios anteriores», con reintento si falla.

## Turborepo: workspace de npm con un solo lockfile (2026-11-28)
Decisión del usuario: un único `package-lock.json` en la raíz. Se borraron los de cada app, se instala siempre desde la plataforma y Docker construye desde la raíz con `turbo prune`.

- **Raíz:**
  - `package.json`: workspaces `runkay-backend`, `runkay-web` y `runkay-mobile` (paquete `RunkayApp`); `turbo` 2.11.13; `packageManager` npm@10.9.3; scripts `lint`, `typecheck`, `test`, `build` y `verify`.
  - `turbo.json`: `lint`, `typecheck`, `test` y `build`; salidas `dist/**` y `.next/**` sin `.next/cache/**`; `NEXT_PUBLIC_API_URL` en `build`.
  - `.npmrc` con `legacy-peer-deps`, `.nvmrc` 22.20.0 (el Node 22.12 del sistema no sirve para mobile), `.dockerignore`; `.gitignore` agrega `.turbo`.
  - `make install` y `make verify`.
- **Lockfile sembrado con las versiones de antes:**
  - Un `npm install` normal en la raíz habría cambiado 592 versiones transitivas. Por ejemplo, axe-core 4.11.1 → 4.14.1 rompía 29 historias de web por una regla nueva.
  - El lockfile raíz se armó fusionando los tres lockfiles originales: mobile entero en la raíz, y web y backend comparten solo los paquetes idénticos; lo demás queda en `runkay-web/node_modules` y `runkay-backend/node_modules`. Después `npm install --package-lock-only` completó lo que faltaba.
  - Resultado: 0 cambios en dependencias directas y 2 transitivas de desarrollo en web (`@adobe/css-tools` 4.4.4 → 4.5.0 y `react-docgen` 8.0.4 → 8.0.3 de Storybook). Hay una sola copia de React 19.2.3 y de React Native 0.84.1.
- **Backend:** dejó de versionar `node_modules` (36.611 archivos rastreados desde el commit inicial). Se quitó `baseUrl` de `tsconfig.json`, que TypeScript 6 depreca.
- **Web:**
  - script `typecheck`;
  - `.storybook/main.ts` resuelve el framework y los addons con ruta absoluta (`getAbsolutePath`), porque el paquete `storybook` quedó compartido en la raíz y desde ahí no veía `@storybook/nextjs`;
  - Dockerfile con `turbo prune`; el servidor standalone queda en `runkay-web/server.js`.
- **Mobile:**
  - `android/settings.gradle` y `android/app/build.gradle` resuelven `@react-native/gradle-plugin`, `react-native`, `@react-native/codegen` y `cli.js` con `node --print require.resolve(...)`, así funcionan en el workspace y con la app clonada sola;
  - `metro.config.js` vigila la raíz (`watchFolders`);
  - el `Podfile` ya resolvía con `require.resolve`, pero `pod install` no se probó (requiere macOS).
- **Docker:** los tres Dockerfiles construyen desde la raíz (`docker build -f runkay-*/Dockerfile .`) con `turbo prune <paquete> --docker`. En `docker-compose.yml` y `docker-compose.dev.yml` el contexto pasa a ser `.`, y los montajes de desarrollo van a `/app/runkay-*`. No cambiaron puertos, volúmenes ni variables.
- **Comandos:**
  - `npm ci` y `npm run verify` en la raíz;
  - `npx turbo run test --filter=runkay-web`;
  - dependencias nuevas con `npm install <paquete> -w <paquete>`.

## RUC, WhatsApp, redes y aviso de perfil incompleto (2026-11-28)
- **Contrato:**
  - El perfil (propio y admin) agrega `ruc`, `whatsapp`, `instagram`, `facebook`, `tiktok` y `strava` (`string | null`).
  - Solo en la respuesta va `missing: ('description' | 'city' | 'logo' | 'contact')[]`.
  - La página pública `GET /api/organizers/{id}` agrega los seis campos.
  - El historial puede traer esos seis campos.
  - Si el `PUT` omite estos campos, se conservan; `null` o vacío los borra.
- **Backend:**
  - Reglas en `users/domain/organizer-contact.ts`; la normalización va en el `@Transform` del DTO.
  - Los mensajes de 400 están en español, por campo.
  - Migración `AddOrganizerContactFields1795568000000`, que solo agrega columnas.
  - El enum de Swagger del historial sale de `profileFields`.
- **Web:**
  - `contact-rules.ts` replica las reglas y valida con `setCustomValidity`.
  - El formulario tiene el grupo «Redes sociales».
  - La página pública muestra el botón de WhatsApp y las redes.
  - `ProfileCompletionNotice` aparece en el inicio del organizador.
  - `Button` acepta `target` y `rel` cuando es enlace.
- **Mobile:** las mismas reglas en `domain/entities/organizer-contact.ts`, el formulario, la página pública con `wa.me` y `ProfileCompletionNotice` en Inicio, que se refresca al volver a la pantalla.
- **Si cambia una regla,** hay que cambiarla en los tres lados. Como ahora es un workspace, un paquete compartido sería el paso natural.

## Paquete compartido `@runkay/rules` (2026-11-28)
- **Ubicación:** `packages/rules` en la plataforma, no es un submódulo. Los `workspaces` de la raíz suman `packages/*`.
- **Formato:** compila con `tsc` a CommonJS (`dist/`, ignorado en git), así lo leen sin configuración extra NestJS, Next, Vitest, Jest y Metro.
- **Contenido:**
  - RUC, WhatsApp (`normalize*`, `whatsappLink`, `formatWhatsapp`) y redes (`normalizeSocial`, sin la API `URL` para que funcione igual en React Native);
  - `contactErrorMessages`, `contactFieldError` y `normalizeContactField`;
  - perfil incompleto: `missingProfileParts`, `missingPartLabels` y `listMissing`.
- **Mensajes unificados:** la API (DTO) y los formularios usan `contactErrorMessages`. Cambiaron los textos de la API y de mobile.
- **Consumidores:**
  - backend `users/domain/organizer-contact.ts`, que reexporta desde el paquete;
  - web importa `@runkay/rules` directo; se borró `contact-rules.ts`;
  - mobile `domain/entities/organizer-contact.ts` reexporta y suma `checkOrganizerContact`.
  - Las pruebas de reglas pasaron al paquete, sin duplicar: 14 pruebas con 55 aserciones.
- **Herramientas del paquete:** pruebas con `node:test` y lint con el ESLint 8.57.1 y typescript-eslint 8.57.0 que ya estaban en la raíz. Con Vitest o ESLint 9 propios, npm volvía a resolver dependencias transitivas (postcss, eslintrc, source-map-js…) y cambiaba versiones que usa web. Así, el lockfile solo agrega el enlace del paquete, sin ningún cambio de versión.
- **Turborepo:** `lint`, `typecheck`, `test` y `build` de las apps dependen de `^build`, así el paquete se compila primero. Desde el 2026-11-30, `runkay-web#typecheck` también espera el `build` de web. El `tsconfig` de web incluye los tipos que `next build` genera en `.next/types`, y si las dos tareas corren juntas, `tsc` puede leerlos a medio escribir. Un `verify` falló así una vez en web, aunque no se pudo reproducir. Esperar el build también evita que se revisen tipos viejos de un build anterior.
- **Compilación automática:** `postinstall` en la raíz (`scripts/build-shared-packages.mjs`) compila el paquete después de `npm ci`, y se omite si no está el código.
- **Docker:** la etapa `deps` de cada Dockerfile copia y compila `packages/`, así los targets de desarrollo también lo tienen. La imagen del backend copia `packages/` porque `node_modules/@runkay/rules` es un enlace. Next lo incluye solo en `standalone`.
- **Para cambiar una regla:** se edita `packages/rules/src`, con su prueba, y se corre `npm run verify`.

## Nombre de la organización en Usuarios (2026-11-29)
- **Contrato:** en `GET /api/dashboard` (super admin), `users[]` es `DashboardAccountDto`: la cuenta más `organizationName` opcional. Viene en cuentas de organizador cuando el nombre público del perfil difiere del de la cuenta. Sale de `OrganizerDirectory.summaries`, en una sola consulta.
- **Web y Mobile:** `UsersPanel` lo muestra entre el nombre y el correo.
- **Correcciones visuales del mismo día (web):** el ícono de `DisciplineBadge` era invisible (verde sobre verde) y ahora usa el color del texto; la acción de `Alert` va en `.ds-alert-action` y ya no se estira. Las dos tienen historia de Storybook que las vigila.

## Open Graph del perfil del organizador (2026-11-29)
- **Web:**
  - `generateMetadata` de `/organizadores/[id]` usa `organizerMetadata` (`src/presentation/og/`): título, descripción de hasta 160 caracteres, canónica, Open Graph (`website`, `es_PE`) y Twitter `summary_large_image`.
  - La imagen sale de `opengraph-image.tsx` con `next/og`. Next 16 la publica en una ruta con sufijo (`opengraph-image-<hash>`): tómala siempre del `og:image`.
  - Fuentes Geist TTF en `public/fonts/og` (licencia OFL), leídas desde `process.cwd()`, que funciona en desarrollo y en la imagen standalone.
  - El logo se pide por `API_URL` y, si no carga en 3 s, se usan las iniciales.
  - Los colores de la imagen están en `og-theme.ts`, y una prueba los compara con `tokens.json`.
- **Configuración:** nueva variable `RUNKAY_SITE_URL` (Compose por defecto `http://localhost:3000`). En producción debe ser el dominio público, o las vistas previas apuntan a localhost.
- **Pendiente:** la URL usa el ID; una URL legible (slug) mejoraría lo que se comparte.

## Distribución: tarjetas, desgloses y dashboard (2026-11-29)
- **Componentes genéricos:**
  - `Panel` tiene anatomía fija: cabecera con título de 16 px y `action` a la derecha, separada por una línea; `metrics`; contenido; `footer` (`{ label, href }` + `linkAs`). Cambia el tamaño de título de todas las tarjetas, de 24 a 16 px.
  - Nueva molécula `BreakdownList`.
  - `Grid` gana `layout`: `quarters`, `thirds` y `main-aside`.
  - `StatCard` acepta `detail` y un `value` de tipo `ReactNode`.
  - `DataTable` gana `stackOn="mobile"` (filas como bloques por debajo de 640 px, solo CSS).
- **Backend:** `createdAt` en `EventDto` y en `DashboardAccountDto` (Swagger + e2e).
- **Web `/dashboard`:**
  - `DashboardView` (cliente) arma las 4 filas con datos ya cargados.
  - La lógica pura está en `Dashboard/dashboard-metrics.ts`, con pruebas.
  - `PeriodSelect` en el `PageHeader` cambia `?periodo=`.
  - Se quitaron `DashboardHero` y `DashboardOverview` de web; en mobile siguen.
- **Pendiente:**
  - El dashboard de mobile no cambió.
  - `Panel` sin `footer` estira su contenido cuando la fila tiene alturas distintas; las filas usan `stretch` a propósito, para igualar alturas como la referencia.

## Patrón de lista: Eventos y Usuarios (2026-11-29)
- **Componentes genéricos** (cada uno con historias):
  - `FilterBar.actions`: buscador a la izquierda, filtros y acciones a la derecha; se apila por debajo de 768 px.
  - `DataTable`: columnas con `kind: 'actions'` (en móvil van al pie de la tarjeta), y `emptyAction` y `emptyDescription`.
  - `Pagination` con `pageSize` y `onPageSizeChange` (barra con «Filas por página» y el total).
  - `ui/csv.ts`: `toCsv` y `downloadCsv`, con pruebas.
  - `paginate` y `pageCountOf` en `logic.ts`.
- **Producto:**
  - `EventsTable` y `UsersTable`, con filtros probados en `Dashboard/list-filters.ts`.
  - Se quitó el formulario lateral de `/dashboard/eventos`; «Nuevo evento» tiene su página.
  - El alta de organizadores pasó a un `Dialog`; `OrganizerForm` acepta `onCreated`.
  - Se borró `UsersPanel`, sin uso, y el CSS de producto que quedaba (`dashboard-columns`, `dashboard-inline-form`, `app-new-event-*`, `app-topbar-title`).
- **Sin casillas de selección:** como se acordó, no hay acciones masivas.
- **e2e actualizadas:** lista y barra de herramientas, programa en el panel lateral, organizador desde la columna de la tabla, alta de organizador en el diálogo.
  - El paso «Volver a usuarios» tras recargar reintenta el clic hasta navegar, por una carrera de hidratación.

## Patrón de formulario y cierre de la tarea de distribución (2026-11-29)
- **Tarea completa:** la distribución de la referencia (shell, cabecera, dashboard, tarjeta, listas, formularios y listas en tarjetas) quedó replicada en las pantallas web con el catálogo y los tokens, sin copiar componentes, colores ni código. Guía en [patrones.html](design-system/patrones.html#dist-shell).
- **Componentes genéricos nuevos en este paso** (con historias):
  - `Grid layout="fields"` (de a dos → uno por debajo de 768 px), `align="start"` y `GridItem span="full"`.
  - Molécula `FormFooter` (`note` y `actions`; en móvil, «Descartar» arriba y la acción principal al final, a todo el ancho).
  - Asterisco de obligatorio en las etiquetas de `Input` y `SearchSelect` con CSS (`content: "*" / ""`): no cambia el nombre accesible ni lo que buscan las pruebas.
  - `FileUpload` se apila sola cuando su columna mide menos de 420 px (container query).
- **Producto:**
  - **Nuevo evento:** secciones «Datos generales», «Horarios» y «Modalidades», con el pie «* Campos obligatorios.», «Descartar» (vuelve a la lista) y «Publicar evento».
    - Al publicar va a `/dashboard/eventos?publicado=1`. `PublishedNotice` muestra «Evento publicado.» y limpia la dirección con `history.replaceState`; `router.replace` volvía a pedir la página y borraba el aviso.
    - `EventForm` acepta `redirectTo` y `discardHref`; sin ellos, el formulario se limpia y avisa, como en Storybook.
  - **Perfil del organizador**, propio y del admin:
    - a la izquierda, «Identidad», «Contacto», «Redes sociales» y «Presentación»;
    - a la derecha, la tarjeta «Logo», con su altura natural;
    - el pie con «Descartar» (vuelve a lo último guardado) y «Guardar perfil»;
    - el historial debajo, a todo el ancho.
  - Se quitó `.dashboard-detail`; `shell.css` quedó solo con el menú de cuenta.
- **Documentación:**
  - `patrones.html` suma el capítulo «Distribución de pantallas»: siete secciones con esquema SVG, qué va dónde, componentes y props, reglas por ancho y sí/no.
  - Se corrigió la tabla «Panel por rol», que seguía con el shell anterior.
  - `inventario.md` actualizado.
- **Verificación:**
  - `npm run verify` 14/14.
  - Historias 522/522.
  - e2e web 5/5: publicar vuelve al listado con el aviso y la dirección limpia.
  - Sin desborde horizontal a 1440 ni a 390 px en ninguna pantalla.
  - Capturas referencia | Runkay de los siete patrones en el scratchpad de la sesión (`layout/final/`).
- **Pendiente:**
  - Mobile nativo adoptó los patrones después (sección siguiente).
  - Selección por casillas solo cuando exista una acción masiva.
  - Notificaciones solo cuando exista la función.

## Distribución en Mobile (2026-11-29)
- **Lógica compartida:** el cálculo del dashboard (periodos, próximos eventos, desgloses, eventos por mes, perfil completo y actividad reciente) y la búsqueda sin tildes (`matchesQuery`) pasaron a `@runkay/rules` (`dashboard.ts`, `search.ts`, con pruebas `node:test`). Web los reexporta desde `dashboard-metrics.ts` y `event-program.ts`; su prueba de Vitest se movió al paquete. Sin cambios en el lockfile.
- **Componentes genéricos de Mobile (cambio de Design System):** `Grid layout` (`quarters`, `thirds`, `main-aside`, `fields`, por ancho de ventana) y `GridItem span="full"`; `Panel` con `metrics` y `footer`; moléculas nuevas `BreakdownList` y `FormFooter`; `Pagination` con `pageSize`, `total` y `onPageSizeChange` (más `pageRange` y `pageSlice`); `FilterBar actions`; `Sidebar account`; `Navbar leading` y `brandOn`; `Button compact="mobile"`; `DashboardLayout header`; `required` en `Input`, `SearchSelect` y `ScheduleField`.
- **Producto:**
  - shell: `TopBar` sin título; `AppSidebar` con secciones «General», «Organización» y «Administración» y la cuenta al pie (tableta).
  - `PageHeader` en Inicio (con `PeriodSelect`), Eventos, Usuarios, Nuevo evento y los perfiles.
  - `DashboardHome`: las cuatro filas de web.
  - listas `EventsListView` y `UsersListView`: tarjetas, «Ver programa» en `Dialog`, «Nuevo organizador» en `Dialog`, «Limpiar filtros», filas por página y sin CSV.
  - formularios en secciones con `FormFooter`.
- **Componentes eliminados:** `DashboardHero`, `DashboardOverview`, `EventPanel` y `UsersPanel` (y sus historias). Sus pruebas pasaron a `UsersListView`.
- **Verificación:** `npm run verify` 14/14 (rules 24, web 69, backend 40, mobile 509) antes de la instrucción del usuario de no hacer más pruebas en mobile. Después, solo `lint` y `typecheck`. Android compiló e instaló (`BUILD SUCCESSFUL`), pero **no hubo revisión visual**: sin capturas en Android ni en iOS.
- **Pendiente:**
  - revisar en emulador o dispositivo, en teléfono y en tableta;
  - actualizar la referencia de `runkay-web` en la plataforma (la actualiza la sesión principal tras fusionar su rama).

## Shell en un layout de Next y latencia de navegación (2026-11-29)
- **Latencia:**
  - Cada navegación del dashboard tardaba unos 830 ms, aunque el servidor responde en menos de 40 ms.
  - La causa era `dashboard/loading.tsx`: reemplazaba toda la pantalla, incluido el shell, y React lo mantiene visible un tiempo mínimo.
  - Se borró el archivo. Ahora cada navegación tarda entre 90 y 270 ms. No vuelvas a agregar un `loading.tsx` que oculte el shell.
- **Shell en el layout:**
  - `app/(dashboard)/dashboard/layout.tsx` monta `DashboardChrome` (cliente): barra lateral, barra superior y barra inferior. Al navegar no se desmontan.
  - Cada página solo pone su `AppPageHeader` y su contenido.
  - `dashboardRoute(pathname)` deduce de la URL el destino activo, el modo detalle (sin barra inferior), la ruta de volver y si se muestra «Nuevo evento».
  - El usuario se carga una vez por petición con `getCurrentUser` (`cache` de React).
  - `DashboardShell` queda solo para Storybook y pruebas.
- **Hidratación:** `formatPeruTime` normaliza los espacios. Node escribe un espacio de no separación en «p. m.» y Chrome no, y React marcaba el error #418 en las pantallas con hora.
- **Campos autocompletados:** conservan el fondo, el color y las esquinas redondeadas del marco.

## Integración de PROMPT_v2 (2026-11-29)
Las ramas de las cuatro fases se integraron en orden y por avance directo, sin commits de merge, a `main` (backend, mobile y plataforma) y a `master` (web). El orden fue `textos-inclusivos`, `dashboard-pulido`, `portada` (web y plataforma), `plan-rol-athlete` (plataforma) y `rol-athlete`. `npm run verify` y `docker compose config` pasaron sobre el estado integrado. Después se borraron esas ramas, en local y en el remoto. Cada repositorio queda solo con su rama por defecto (y `gh-pages` en la plataforma).

## Editar y cancelar eventos (2026-11-30, ramas `editar-eventos`)
- **Contrato de API nuevo:**
  - `PUT /api/events/{id}` reemplaza los datos con el cuerpo de `POST /api/events`.
  - `POST /api/events/{id}/cancel` pasa el estado a `cancelled`.
  - Los dos responden el evento y aceptan al organizador dueño o al super admin.
  - Errores: 403 si el evento es de otro organizador, 404 si no existe y 409 si está cancelado, ya empezó (solo al editar) o ya terminó.
  - Detalle en FEATURES.md y en Swagger.
- **Regla compartida:** `packages/rules/src/events.ts` tiene `refuseEventChange`, `eventEndsAt` e `isCancelledEvent`, más `eventFormValues`, que llena el formulario de edición en hora de Perú.
  - El backend usa la regla en `EditEvent` y `CancelEvent` (`runkay-backend/src/modules/events/application/`).
  - Web y mobile la usan para mostrar u ocultar las acciones.
- **Decisiones:**
  - Cancelar no borra.
  - El cancelado sigue en la lista del organizador y del super admin, que ya traían todos los estados desde `/dashboard`. Deja de aparecer para los deportistas y en las listas públicas, que ya filtraban `published`.
  - `dashboardStats` y los gráficos y repartos del inicio ignoran los cancelados.
  - Editar conserva la descripción si no viene en el cuerpo, porque los formularios no tienen ese campo.
  - Al editar, las modalidades reciben IDs nuevos: nada guarda referencias a ellas.
  - Editar y cancelar escriben con `updateWhileStatus` (`UPDATE … WHERE id AND status`), así una edición no pisa una cancelación simultánea ni al revés. Esa consulta no se probó contra PostgreSQL: lo cubre el e2e pendiente.
- **Web:**
  - Menú «Más acciones» (`DropdownMenu`) en cada fila de `EventsTable`, con «Editar» y «Cancelar evento».
  - Confirmación con `Dialog` y aviso en la lista.
  - Página `app/(dashboard)/dashboard/eventos/[id]/editar`, que reusa `EventForm` con `eventId` y `values`. Si ya no se puede editar, muestra el motivo.
  - Acciones de servidor `saveEventChanges` y `cancelEventAction`.
  - `PublishedNotice` acepta `param` y `message`.
- **Mobile:**
  - Botones «Editar» y «Cancelar evento» al pie de `EventCard`, con confirmación en `Dialog`.
  - Pantalla `EditEventScreen` (ruta `EditEvent` del stack).
  - `EventForm` con `event` y `onSaved`, que antes era `onCreated`.
  - El aviso de la lista sale del navegador: «Evento publicado.» o «Cambios guardados.».
- **Verificado:**
  - `npm run verify` 14 de 14.
  - Pruebas nuevas: `@runkay/rules` 35 (reglas de cambio, estadísticas sin cancelados y valores del formulario), backend 68 (casos de uso `EditEvent` y `CancelEvent`), web 78 (ida y vuelta evento → formulario → programa).
  - Mobile: sin pruebas nuevas, por pedido del dueño.
- **Verificado el 2026-12-02:** `test/events.e2e-spec.ts` prueba las dos rutas contra PostgreSQL, incluida una edición y una cancelación enviadas a la vez (la cancelación siempre queda). `test:stories` de web pasa y las pantallas de web se revisaron a 1440 y 390 px. Mobile sigue sin revisión en pantalla.

## Cuentas: contraseña y acceso de organizadores (2026-12-02, ramas `cuentas`)
- **Contrato de API nuevo** (detalle en FEATURES.md y Swagger):
  - `PUT /api/auth/password` con `{ currentPassword, newPassword }`: 204, y cierra las demás sesiones. La sesión que hace el cambio sigue.
  - `POST /api/users/{id}/deactivate` y `/activate` (super admin, solo organizadores): responden la cuenta, con `deactivatedAt` si está desactivada.
  - `POST /api/auth/login` responde 403 a una cuenta desactivada, solo si la contraseña es correcta.
  - Las cuentas (`/auth/me`, `/users`, `/dashboard`) traen `deactivatedAt` solo cuando la cuenta está desactivada.
- **Base:** columna `users."deactivatedAt"` (`timestamptz`, nula). La migración `AddUserDeactivatedAt1795570000000` solo la agrega; con `DB_SYNC=true` la crea la sincronización.
- **Efectos de desactivar:**
  - `currentUser` rechaza las sesiones de la cuenta aunque sigan en la tabla.
  - `findPublished`, `findPublishedById` y `findUpcoming` excluyen los eventos de organizadores desactivados, y por eso las listas públicas, el panel del deportista y sus indicadores.
  - `publicProfile` y `logo` devuelven nada, y la página y el logo responden 404.
  - El super admin sigue viendo todos los eventos (`findAll`).
- **Decisiones:**
  - Desactivar y reactivar cierran las sesiones. Reactivar también, para que no reviva una sesión creada durante la desactivación.
  - Repetir «desactivar» conserva la primera fecha.
  - El cambio de contraseña bloquea la fila del usuario (`FOR UPDATE`) mientras compara y guarda: dos cambios simultáneos no parten de la misma contraseña actual.
  - Un 400 de contraseña actual incorrecta no es 401, para que los clientes no cierren la sesión.
- **Regla compartida:** `packages/rules/src/password.ts` (`passwordProblem`, `PASSWORD_MIN_LENGTH`, `PASSWORD_MAX_BYTES`). Mide en caracteres y en bytes UTF-8, como la API. El backend la usa en el cambio de contraseña y sus constantes en el registro; web y mobile, en el formulario.
- **`ApiError.detail`** (web y mobile): el mensaje de la API cuando es texto. El formulario de contraseña lo muestra en los 400.
- **Web:**
  - Página `/dashboard/cuenta` («Mi cuenta», ruta `account` sin entrada en la barra lateral), enlazada desde «Cambiar contraseña» en `AccountMenu` para todos los roles.
  - `PasswordForm` envía con `onSubmit` + `startTransition`, como `EventForm`, para que React no vacíe los campos cuando hay un error.
  - `UsersTable`: columna Estado (`Badge`), «Desactivar cuenta» con confirmación y «Reactivar cuenta» en el `DropdownMenu` de cada organizador, y estado en el CSV.
- **Mobile:**
  - `ChangePasswordScreen` (ruta `ChangePassword`) con `PasswordForm`, abierta desde `AccountMenu`.
  - `UsersListView`: estado y botones «Desactivar» o «Reactivar» al pie de cada organizador, con confirmación para desactivar.
  - Historias nuevas: `Product/PasswordForm` y `UsersListView/WithDeactivatedOrganizer`. No hay pruebas nuevas, por pedido del dueño.
- **Verificado:**
  - Backend: 75 unitarias y 6 e2e contra PostgreSQL (`accounts`, `events` y `roles`).
  - `@runkay/rules`: 37 pruebas.
  - Web: Vitest 79, `test:stories` 549 y e2e 6 de 6 con `account-access.spec.ts`.
  - Mobile: lint, tipos y 531 pruebas.
  - Pantallas de web revisadas a 1440 y 390 px: Usuarios, el diálogo de desactivar, Mi cuenta, Mis eventos, editar evento y el diálogo de cancelar.
  - `/code-review` sin errores graves. Sus 9 observaciones menores se corrigieron, salvo una: el filtro de organizador activo ya usa un hash anti join en PostgreSQL (lo confirmó `EXPLAIN`).
- **Sin verificar:** las pantallas de mobile en el emulador (el dueño pidió no levantarlo todavía).

## Limpieza del 2026-11-30
- **Ramas:** se borraron las ramas integradas de PROMPT_v2 y `quitar-runner`, en local y en el remoto. Cada repositorio queda con su rama por defecto, y la plataforma con `gh-pages`.
- **Sin compatibilidad con `runner`:** web y mobile ya no pasan las respuestas por `withCurrentRoles`, y la función salió de `@runkay/rules`. Ninguna app guarda el rol: web guarda solo el token en una cookie, mobile el id y el token en el llavero, y las dos lo piden a `/auth/me`. El backend conserva la migración y el paso previo a la sincronización.
- **`@runkay/rules` con `node16`:** `module` y `moduleResolution` pasaron de `CommonJS`/`node` a `node16`. TypeScript 6 (el de VS Code) marca `node` como obsoleto. La salida sigue siendo CommonJS porque el `package.json` no declara `"type"`.
- **Carrera en `verify`:** `runkay-web#typecheck` espera el `build` de web (detalle en la sección de Turborepo).
- **Cuenta de push:** los clones de Runkay de esta máquina suben con la cuenta `cliffdaniel`. Cada repositorio tiene un credential helper en su `.git/config` local que entrega el token de esa cuenta aunque `gh` tenga otra activa. Es configuración local: un clon nuevo no la trae.

## Renombre técnico `runner` → `athlete`, Fase 4 de PROMPT_v2 (2026-11-29, ramas `rol-athlete`)
- **Plan aprobado e implementado:** ver [PLAN_ROL_DEPORTISTA.md](PLAN_ROL_DEPORTISTA.md).
  - `UserRole.ATHLETE = 'athlete'` en backend; tipo `UserRole` en web y mobile.
  - Migración `RenameRunnerRoleToAthlete1795569000000`, con `ALTER TYPE … RENAME VALUE` idempotente y su `down`.
  - Antes de iniciar TypeORM, `appDatabaseConfig` corre el mismo SQL cuando `DB_SYNC=true`.
- **Compatibilidad (quitada el 2026-11-30):** web y mobile pasaban cada respuesta por `withCurrentRoles` (`@runkay/rules`), que traducía `runner` a `athlete`. Se quitó en el paso 3 del plan, en la rama `quitar-runner`. Desde entonces un backend sin la migración del rol ya no es compatible con las apps.
- **Orden de publicación:** primero web y mobile (aceptan los dos valores), después backend, y al final la referencia en la plataforma.
- **Verificado con una base desechable:**
  - el backend anterior creó una cuenta `runner` y su sesión;
  - el backend nuevo arrancó con `DB_SYNC=true`, la cuenta pasó a `athlete`, la sesión siguió válida y `/dashboard/stats` respondió 200;
  - un segundo arranque y un registro nuevo dieron `athlete`;
  - `down` y `up` funcionan y se pueden repetir;
  - los e2e del backend pasaron 3 de 3.
- **e2e de web:** las variables pasan a `RUNKAY_ATHLETE_*`. `tests/field-validation.spec.ts` usaba los textos de registro anteriores a la Fase 1 y ya está corregido.
- **Riesgo clave:** con `DB_SYNC=true` las migraciones no corren, y la sincronización de TypeORM no puede convertir las filas `runner`, así que el backend no arrancaría. Por eso el plan propone un paso idempotente previo a la sincronización (`ALTER TYPE … RENAME VALUE`).

## Portada de una página, Fase 3 de PROMPT_v2 (2026-11-29, rama `portada` en web y en la plataforma)
- **Componentes:** `LandingView` y `DisciplineMosaic` en `src/presentation/components/Landing/`. Los textos están en `landing-content.ts` y describen solo funciones que existen. Una prueba (`landing-metadata.test.ts`) y la historia `Product/LandingView` fallan si aparecen Arequipa, Strava, Garmin, «Grupos activos» o «Próximamente».
- **Decisiones del dueño:**
  - No hay sección «Próximamente».
  - Se publica «Nadie paga por aparecer primero».
  - Las cuentas de organizador se piden al equipo; el botón de correo aparece solo con `RUNKAY_CONTACT_EMAIL`, que está en `docker-compose.yml` y `.env.example`, vacía por defecto.
- **SEO y vista previa:** `landingMetadata()` y `app/(landing)/opengraph-image.tsx`, que reutiliza `OrganizerShareImage` sin organizador. El sitio declara `lang="es-PE"`.
- **Pendientes:**
  - Términos y política de privacidad, necesarios por la Ley 29733: el dueño no ha entregado los textos.
  - La foto multideporte.
  - Revisar la portada en pantalla: no se levantó un servidor, por pedido del dueño; la cubren las historias con axe a 1440, tableta y 390 px.

## Pulido del dashboard, Fase 2 de PROMPT_v2 (2026-11-29, ramas `dashboard-pulido`)
- **Contrato nuevo de API:** `GET /api/dashboard/stats?period=` (ver FEATURES.md). Web lo pide en `app/(dashboard)/dashboard/page.tsx` y Mobile en `useDashboardStats`. Si falla, los dos usan los conteos locales de `dashboardStats` (`@runkay/rules`) sin variación.
- **Reglas nuevas en `@runkay/rules`:** `dashboardStats`, `periodWindows`, `trend`, `timeAgo` y `daysUntil`. Los textos de tiempo relativo son propios porque Hermes no garantiza `Intl.RelativeTimeFormat`.
- **Design System:**
  - Seis tokens de serie `chart-green`, `chart-blue`, `chart-amber`, `chart-violet`, `chart-rose` y `chart-teal`, aprobados por el dueño. Todos tienen contraste de 3:1 o más sobre `surface` y `surface-subtle`.
  - Moléculas nuevas `BarChart` y `DonutChart`.
  - `StatCard` agrega `trend` y su ícono va en un recuadro; en Web reemplaza a `delta` y `tone`.
  - `BreakdownList` escala la barra contra el mayor.
  - `Timeline` agrega `dateTime` y `fullTime` en Web y `accessibilityLabel` en Mobile.
- **Mobile:**
  - Se agregó `react-native-svg@15.16.1`, aprobada por el dueño. **En iOS hay que correr `cd ios && bundle exec pod install`** después de bajar los cambios (no se puede hacer desde Linux).
  - No se revisó en el emulador, por pedido del dueño.
- **Composición del inicio:** se quitó el panel «Por estado», los números repetidos en las cabeceras de los paneles y la insignia de disciplina de «Próximos eventos». El indicador «Disciplinas» se reemplazó por los indicadores por rol.
- **Datos de prueba:** `npm run seed:demo` (backend) y [DEV_USERS.md](DEV_USERS.md).
  - Docker Compose define `NODE_ENV=production`, así que dentro del contenedor el script se corre con `-e NODE_ENV=development`, y antes hay que reconstruir la imagen.
  - No se corrió contra una base real; está cubierto con dobles en memoria.
- **Sin verificar en pantalla:** el dueño pidió no levantar servidores, emulador ni navegador. Lo visual está cubierto por las historias de Web (pruebas de interacción y axe) y por el render de todas las historias en Mobile.

## Textos inclusivos, Fase 1 de PROMPT_v2 (2026-11-29, ramas `textos-inclusivos`)
- **Rol `runner`:** la interfaz lo muestra como «Deportista» en web y mobile, en el `RoleBadge` y en `dashboardRoles`. El identificador `runner`, el contrato de la API y la base de datos no cambian; el renombre técnico es la Fase 4, que por ahora es solo un plan.
- **Registro:** dice «Crear cuenta». El enlace para cambiar de modo dice «Crear una cuenta» en web y «Regístrate» en mobile. Ya no aparecen «Crear cuenta de runner» ni «Registrarme como runner».
- **Perfil del organizador** (aviso, panel de contacto y cabecera): «los runners» pasa a «los deportistas».
- **Frase del login y del inicio en mobile:** dice «Todos los eventos deportivos del Perú, en un solo lugar.» Ya no muestra «Arequipa, Perú». Es una de las tres opciones propuestas al dueño; hasta que confirme, es provisional.
- **Backend:** el resumen de Swagger del registro y la descripción de la API usan un lenguaje neutral, y el README habla de «athlete account (role `runner`)».
- **Pendientes que no entran en esta fase:**
  - La foto `running-arequipa.webp` (acceso en web; `running-arequipa.jpg` en mobile) sigue igual. Hace falta que el dueño entregue una imagen multideporte, porque no se descargan imágenes de internet.
  - La portada (`app/(landing)/page.tsx`) todavía menciona running, natación y ciclismo y Arequipa. Se rehace en la Fase 3.
  - Los ejemplos de los formularios (por ejemplo «Ej. Arequipa») y los fixtures con nombres propios («Club Misti Runners») se mantienen: son datos de ejemplo, no textos globales.

## Definición de producto en el repo (2026-11-29, rama `multiplataforma-v2`)
- **Documentos:** se agregaron a `docs/producto/` los dos documentos de producto del dueño, `01_Vision_del_producto_v0.1.pdf` y `02_Actores_y_roles_v0.1.pdf`. Son borradores para discusión, sin aprobar.
- **Por qué:** dan el contexto de producto que faltaba en el repo:
  - ecosistema deportivo nacional para todo deporte y deportista;
  - un solo tipo de cuenta, la persona como deportista y roles que se suman por ámbito;
  - catálogo de actores, roles y escenarios;
  - decisiones pendientes `DEC-01` a `DEC-10`.
- **AGENTS.md:** apunta a esa carpeta con dos reglas: no limitar textos globales a un deporte, tipo de deportista o ciudad, y no construir funciones no aprobadas (el MVP no está decidido).
- **Intención del dueño, que no está en los PDFs:** una plataforma centralizada, justa y pareja, que promueva el deporte y la inclusión. Úsala como criterio de diseño y de redacción.

## Pruebas ejecutadas

Ver tabla en [PROJECT_STATUS.md](PROJECT_STATUS.md). Todo lo ejecutado pasa. Falta la verificación visual.

## Pendiente, por orden
1. **Del dueño:** textos de términos y política de privacidad (Ley 29733), una foto multideporte para la portada (hoy usa `running-arequipa.webp`) y el valor de `RUNKAY_CONTACT_EMAIL`.
2. **Revisión en pantalla de mobile:** web se revisó el 2026-12-02; mobile no, porque el dueño pidió no levantar el emulador todavía. Antes de publicar una versión móvil, revisar en Android e iOS (editar y cancelar eventos, Mi cuenta y Usuarios incluidos). Android compila e instala (`BUILD SUCCESSFUL`), pero sin revisión visual.
3. **iOS:** correr `cd ios && bundle exec pod install` en una Mac por `react-native-svg`.
4. **Catálogo:** confirmar que `docs/design-system/` coincide con los controles implementados.
5. **Carrera de `.next/types`:** la corrección es preventiva; si `verify` vuelve a fallar en el typecheck de web, guardar el error.
