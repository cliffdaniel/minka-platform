# What depends on the owner

One checklist for everything only the owner can do, across all the authorized work (beta-launch, cobros-firmas, rediseño-acceso, demo-deportista, legal and deploy). The agent updates it after every step. Statuses: **todo**, **in progress**, **done**.

Ordered by what blocks the **Saturday, December 19 demo** first. The local demo (`npm run demo` with `docs/demo-deportista/GUION_DEMO.md`) needs nothing from this list; only the **online beta** does. The last promotion is due **Friday, December 18 at 18:00 Lima**.

Values go only in the local `.env.beta`, which Git ignores. Paste each value there yourself (or tell the agent in chat), then say «listo». The agent tests each value right away and never prints it.

## Blocks the online demo on Saturday

| # | What | Why it blocks | Steps | Time | Cost | Status |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Neon database | No beta without a database | Done by the agent with your Neon connector: project `minka-beta` (AWS us-east-1, PostgreSQL 16, database `beta`). Migrations are applied and the schema matches. | — | US$ 0 (Free) | **done** |
| 2 | Generated secrets | API and web refuse to start without them | Done by the agent: beta access code, demo password, `MINKA_PROXY_KEY`, `MINKA_DOWNLOAD_SECRET`, `MINKA_ADMIN_PASSWORD`, all in `.env.beta`. Share the access code only with demo guests. | — | — | **done** |
| 3 | Cloudflare R2 (files and photos) | Render's disk is wiped on every deploy: no logos, Yape QR, payment proofs or photos online without a bucket | Done 2026-12-17: R2 activated by the owner; the agent created bucket `minka-beta` (Automatic, Standard) and a user API token limited to it (Object Read & Write, no expiry); the owner copied the keys into `.env.beta`. Tested: put, get, list and delete. | — | Free up to 10 GB/month, then US$ 0.015 per GB-month | done |
| 4 | Gmail for email | Sign-up confirmations, payment notices and signing codes by email | Done 2026-12-17: the owner's own Gmail with an app password («minka»); `MINKA_MAIL_FROM="Minka beta <…>"`. Tested: SMTP login and a test email accepted. Before opening the beta wider, move to a Minka-owned address. | — | US$ 0 (about 500 recipients a day) | done |
| 5 | Demo emails, phones and test Yape | The demo accounts (block F) need an inbox and a WhatsApp number each, and the demo event needs your test Yape | Gmail aliases of the beta address work (`minka.beta.demo+atleta@gmail.com`). Fill `BETA_ADMIN_EMAIL`, `BETA_PTS_ORGANIZER_EMAIL`, `BETA_PTS_PHOTOGRAPHER_EMAIL`, `BETA_DEMO_ORGANIZER_EMAIL`, `BETA_DEMO_ATHLETE_EMAIL`, `BETA_DEMO_PARENT_RUNNER_EMAIL`, `BETA_DEMO_PARENT_EMAIL`; the three `BETA_DEMO_*_PHONE` (numbers you verify in Meta, item 8); `BETA_DEMO_YAPE_NUMBER` and `BETA_DEMO_YAPE_HOLDER` (your own Yape, **never** Perú Trail Series'). Optional: your Yape QR image as `imports/peru-trail-series/demo-yape-qr.png`. | 5 min | — | todo |
| 6 | API server | The API runs there | Done 2026-12-18: Render refused the cards, so the API runs on **Vultr** (`vc2-1c-1gb`, New Jersey, Ubuntu 24.04, Docker + Caddy with HTTPS at `https://45-77-103-241.sslip.io`). The owner created the account, linked the card and copied the API key; the agent created the server, firewall (SSH only from the owner's IP, 80/443 open) and deploys with `scripts/beta/deploy-api.sh`. Migrations applied on Neon; `/api/health` OK. If SSH is refused, the owner's IP changed: the agent updates the firewall rule with the API key. | — | US$ 5/month (billed hourly) | done |
| 7 | Vercel (web) | The web runs there | Done by the agent with your signed-in Vercel CLI: project `minka-beta` (Hobby), Root Directory `minka-web`, Next.js, Node 22.x. It deploys from this computer once the API URL exists. | — | US$ 0 (Hobby, non-commercial only; Pro is US$ 20 a month before any public or paid use) | **done** |
| 8 | Meta WhatsApp test number | Sign-in by phone code and WhatsApp notices (block G) | 2026-12-18, done by the agent with the owner: app «Minka beta» (id 1784800005920318) in the new business portfolio «Minka», test number +1 555 657 7974 registered, system user `minka-beta` (Admin) with a never-expiring token in `.env.beta`, the owner's phone verified as recipient, test message delivered. The 7 templates (`minka_codigo` and the six in `whatsapp-templates.md`) were submitted through the API: **waiting for Meta's approval**. Remaining for the owner: verify the other demo phones as recipients (API Setup → Destinatario) if they differ from yours. | 45 min | US$ 0 for the test number | in progress |
| 9 | AWS Rekognition (bib reading) | Without it bibs are typed by hand; the imported photos have no bib search | 1. https://portal.aws.amazon.com/billing/signup with a Minka email; turn on MFA for root. 2. IAM → **Users** → **Create user** `minka-beta-rekognition` → attach an inline policy with only `rekognition:DetectText` on `*` and the collection actions on `arn:aws:rekognition:us-east-1:<account>:collection/minka-album-*` (exact JSON in `docs/despliegue.md`, «Amazon Rekognition (pasos del dueño)»). 3. The user → **Security credentials** → **Create access key** (*Application running outside AWS*) → `REKOGNITION_ACCESS_KEY_ID`, `REKOGNITION_SECRET_ACCESS_KEY`. 4. Billing → **Budgets** → monthly budget US$ 10 with emails at 80 % and 100 %. | 20 min | About US$ 1 per 1000 photos (new-account credits may cover it); capped at 5000 images a month | todo |
| 10 | Perú Trail Series photos | Galleries are empty and bib search has nothing to find | Put the originals (from Perú Trail Series or ProFocus only, never downloaded from social networks or websites) in `imports/peru-trail-series/photos/<event>/`: `calango-infernal-2026`, `asia-trail-2026`, `paracas-trail-2026`, `pachacamac-trail-2026`. JPEG, PNG or WebP, up to 25 MB each. See `imports/peru-trail-series/README.md`. | Depends on the transfer | R2 and Rekognition above | todo |
| 11 | Rekognition cap vs. photo count | Four events of about 2000 photos are about 8000 images: the 5000 cap reads bibs only for the first 5000 | Decide in chat: raise `MINKA_FACE_MONTHLY_IMAGE_LIMIT` (for example 10000, about US$ 10) or keep 5000 and finish next month. | 1 min | See item 9 | todo |

## Decisions with a default (the agent uses the default until you answer in chat)

| # | Decision | Default | Status |
| --- | --- | --- | --- |
| B1 | Selfie search on Perú Trail Series events (they include a 2K kids race) | Blocked | todo |
| B2 | Rekognition reads bibs on imported photos (about US$ 0.001 per photo, under the cap) | On | todo |
| B3 | Import real results (real runners' names) | No | todo |
| B4 | Use a real upcoming event with Perú Trail Series' real Yape for the registration demo | No: fictional «Evento de demostración» with your test Yape | todo |
| B5 | Name the photographer (for example ProFocus) | Generic «Fotografía oficial Perú Trail Series» | todo |
| B6 | Sell imported photos | No: view and search only | todo |
| — | Optional: Perú Trail Series logo (`imports/peru-trail-series/logo.png`), only if they hand it over | No logo | todo |
| — | Optional: Google sign-in in the beta (`GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, callback `<beta URL>/auth/google/callback`) | Button hidden | todo |

## After the demo (does not block Saturday)

| # | What | Source | Status |
| --- | --- | --- | --- |
| 12 | Meta in production: business verification, own number, `minka_codigo` authentication template, payment method (about S/ 0.10 per code) | `docs/despliegue.md`, «WhatsApp con Meta (pasos del dueño)» | todo |
| 13 | Lawyer review: e-signed documents, retention, payment screenshots, selfie search and minors, photo purchase terms, terms and privacy («POR COMPLETAR»), Libro de Reclamaciones | `docs/legal/`, `docs/cobros-firmas/INSTRUCCIONES.md` H | todo |
| 14 | Company data: legal name, RUC, address, privacy email; register the personal-data bank with the national authority | `docs/legal/README.md` | todo |
| 15 | Production: domain, hosting, managed PostgreSQL with backups, storage retention, email provider with SPF/DKIM/DMARC, monitoring | `docs/despliegue.md`, «Pendientes que dependen del dueño» | todo |
| 16 | Open product decisions: photo payouts, phone-only accounts adding an email, codes for privileged roles, clubs (DEC-03), who approves results (DEC-05) | `docs/HANDOFF.md`, `docs/demo-deportista/` | todo |
| 17 | Delete the Vultr API key and server when the beta ends (Vultr bills by the hour until the server is destroyed) | https://my.vultr.com | todo |
| 18 | Renew `MINKA_SUBMODULES_TOKEN` when it expires | `docs/despliegue.md` | done (2026-12-07) |
| 19 | Try the kit scanner on your own phone (Android Chrome and an iPhone): «Entrega de kits» → «Escanear QR con la cámara» on a kit QR. It was checked headless with a fake camera only | `docs/kits-circuits-mobile/INSTRUCTIONS.md` G | todo |
| 20 | Optional: set `BETA_DEMO_STAFF_EMAIL` in `.env.beta` if the demo volunteer should use another inbox (default: your organizer email with `+staff`), then re-run `scripts/beta/seed-beta-demo.sh --apply` | `docs/beta-launch/env-beta.example` | todo |
| 21 | Lawyer: adult-only selfie search on events with a kids race. To discard minors' faces the provider first detects every face and estimates its age, children included: detecting a minor's face, even only to discard it, is processing of sensitive (biometric) data. Confirm the legal basis, how families are told, and the 21-year margin | `docs/legal/busqueda-por-selfie.md`, `docs/kits-circuits-mobile/INSTRUCTIONS.md` C | todo |
| 22 | Check the «Perú Trail Series 2025-2026» circuit after the import (`/circuitos/{id}`): its stages read «Fecha 2, 3 y 4 · Final» because the season's first stage is not in Minka. Set up its standings groups and mapping in «Circuitos» when you decide to load real results (B3) | `docs/kits-circuits-mobile/INSTRUCTIONS.md` B | todo |
| 23 | iOS check of the mobile app on macOS with Xcode (block D, every step was checked on the Android emulator only): build `minka-mobile` (`cd ios && pod install`, then `npm run ios`), sign in as the demo athlete and walk «Perfil» (data, sports, health, persons in care, adding a minor, «Abrir una invitación») and each later step listed in the work log | `minka-mobile/README.md`, `docs/kits-circuits-mobile/INSTRUCTIONS.md` G | todo |
| 24 | Decide whether the mobile app may use the online beta: the beta API only answers the web server, and the safe option (an app session token exchanged for the beta access code) is described in HANDOFF, «Beta gate and the mobile app». Until then the app is tested against a local API | `docs/HANDOFF.md` | todo |
