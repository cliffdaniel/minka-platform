# What depends on the owner

One checklist for everything only the owner can do, across all the authorized work (beta-launch, cobros-firmas, rediseño-acceso, demo-deportista, legal and deploy). The agent updates it after every step. Statuses: **todo**, **in progress**, **done**.

Ordered by what blocks the **Saturday, December 19 demo** first. The local demo (`npm run demo` with `docs/demo-deportista/GUION_DEMO.md`) needs nothing from this list; only the **online beta** does. The last promotion is due **Friday, December 18 at 18:00 Lima**.

Values go only in the local `.env.beta`, which Git ignores. Paste each value there yourself (or tell the agent in chat), then say «listo». The agent tests each value right away and never prints it.

## Blocks the online demo on Saturday

| # | What | Why it blocks | Steps | Time | Cost | Status |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Neon database | No beta without a database | Done by the agent with your Neon connector: project `minka-beta` (AWS us-east-1, PostgreSQL 16, database `beta`). Migrations are applied and the schema matches. | — | US$ 0 (Free) | **done** |
| 2 | Generated secrets | API and web refuse to start without them | Done by the agent: beta access code, demo password, `MINKA_PROXY_KEY`, `MINKA_DOWNLOAD_SECRET`, `MINKA_ADMIN_PASSWORD`, all in `.env.beta`. Share the access code only with demo guests. | — | — | **done** |
| 3 | Cloudflare R2 (files and photos) | Render's disk is wiped on every deploy: no logos, Yape QR, payment proofs or photos online without a bucket | 1. Sign up at https://dash.cloudflare.com/sign-up. 2. Left menu **R2 Object Storage** → **Purchase R2 / Enable** (it asks for a card even on the free tier). 3. **Create bucket** → name `minka-beta`, location *Automatic*, leave public access **off**. 4. R2 → **Manage R2 API Tokens** (or *API* → *Manage API tokens*) → **Create API token** → permission **Object Read & Write**, *Apply to specific buckets only* → `minka-beta` → **Create**. 5. Copy into `.env.beta`: `S3_ACCESS_KEY_ID` (Access Key ID), `S3_SECRET_ACCESS_KEY` (Secret Access Key) and `S3_ENDPOINT` (the *S3 API* URL shown there, `https://<account id>.r2.cloudflarestorage.com`). | 10 min | 10 GB free, then US$ 0.015 per GB a month (about US$ 1 a month for four events) | todo |
| 4 | Gmail for email | Sign-up confirmations, payment notices and signing codes by email | 1. Create a new Gmail account only for the beta (for example `minka.beta.demo@gmail.com`). 2. https://myaccount.google.com/signinoptions/two-step-verification → turn on 2-Step Verification. 3. https://myaccount.google.com/apppasswords → name «Minka beta» → **Create** → copy the 16 letters. 4. In `.env.beta`: `SMTP_USER` = the address, `SMTP_PASSWORD` = the 16 letters (no spaces), `MINKA_MAIL_FROM="Minka beta <the address>"`. | 15 min | US$ 0 (about 500 recipients a day) | todo |
| 5 | Demo emails, phones and test Yape | The demo accounts (block F) need an inbox and a WhatsApp number each, and the demo event needs your test Yape | Gmail aliases of the beta address work (`minka.beta.demo+atleta@gmail.com`). Fill `BETA_ADMIN_EMAIL`, `BETA_PTS_ORGANIZER_EMAIL`, `BETA_PTS_PHOTOGRAPHER_EMAIL`, `BETA_DEMO_ORGANIZER_EMAIL`, `BETA_DEMO_ATHLETE_EMAIL`, `BETA_DEMO_PARENT_RUNNER_EMAIL`, `BETA_DEMO_PARENT_EMAIL`; the three `BETA_DEMO_*_PHONE` (numbers you verify in Meta, item 8); `BETA_DEMO_YAPE_NUMBER` and `BETA_DEMO_YAPE_HOLDER` (your own Yape, **never** Perú Trail Series'). Optional: your Yape QR image as `imports/peru-trail-series/demo-yape-qr.png`. | 5 min | — | todo |
| 6 | Render (API) | The API runs there | 1. Sign up at https://dashboard.render.com/register **with GitHub** (account `cliffdaniel`). 2. When asked, give Render's GitHub app access to `minka-platform`, `minka-backend`, `minka-web` and `minka-mobile` (it clones the private submodules). 3. Tell the agent: it creates the service from `render.yaml` (Blueprint) with the Render API key, region Virginia, next to the database. 4. Account settings → **API Keys** → **Create API Key** → `RENDER_API_KEY` in `.env.beta`. | 10 min | **Standard US$ 25 a month** while photos are imported, then Starter US$ 7. The agent asks before choosing the paid plan. | todo |
| 7 | Vercel (web) | The web runs there | Done by the agent with your signed-in Vercel CLI: project `minka-beta` (Hobby), Root Directory `minka-web`, Next.js, Node 22.x. It deploys from this computer once the API URL exists. | — | US$ 0 (Hobby, non-commercial only; Pro is US$ 20 a month before any public or paid use) | **done** |
| 8 | Meta WhatsApp test number | Sign-in by phone code and WhatsApp notices (block G) | 1. https://developers.facebook.com → **My Apps** → **Create app** → type *Business* → add the **WhatsApp** product. 2. WhatsApp → **API Setup**: note the **Phone number ID** of the test number (`MINKA_META_WA_PHONE_NUMBER_ID`). 3. In **To**, add and verify up to 5 numbers (yours and the demo phones) → `BETA_WHATSAPP_TEST_NUMBERS` (comma separated, `+51…`). 4. Business settings (https://business.facebook.com/settings) → **System users** → add one (Admin) → **Assign assets**: the app and the WhatsApp account → **Generate token** without expiry with `whatsapp_business_messaging` and `whatsapp_business_management` → `MINKA_META_WA_TOKEN`. 5. Templates: the agent writes them in `docs/beta-launch/whatsapp-templates.md` (block G); you submit them in WhatsApp Manager and wait for *Approved*. | 30 min plus Meta's review | US$ 0 for the test number and its verified recipients | todo |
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
| 17 | Render back to Starter (US$ 7) once the photos are imported | OWNER_SETUP 2 | todo |
| 18 | Renew `MINKA_SUBMODULES_TOKEN` when it expires | `docs/despliegue.md` | done (2026-12-07) |
