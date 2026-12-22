# Beta setup checklist for the owner

**For:** the owner (Daniel). **Written:** December 17, 2026, block A of [INSTRUCTIONS.md](../../.agents/tasks/archive/beta-launch/INSTRUCTIONS.md).

The agent does not create accounts or accept terms. You create each account below and put the values in a local file `.env.beta` at the root of `runkay-platform`. Git ignores that file: never commit it, never paste it in a chat or a PR. A template with every key is in [env-beta.example](env-beta.example): copy it to `.env.beta` and fill it in.

Prices are list prices as we understand them in December 2026. They change: check each provider's pricing page before you pay.

| #   | Service                                                      | Plan                                                        | Monthly cost for the beta                                  | Blocks        |
| --- | ------------------------------------------------------------ | ----------------------------------------------------------- | ---------------------------------------------------------- | ------------- |
| 1   | Vercel (web)                                                 | Hobby                                                       | US$ 0                                                      | B, I          |
| 2   | Render (API)                                                 | Web service, Standard during the photo import, then Starter | US$ 25, then US$ 7                                         | B, C, D, I    |
| 3   | Neon (database)                                              | Free                                                        | US$ 0                                                      | B, C, D, F, I |
| 4   | Cloudflare R2 (files and photos)                             | Pay as you go, 10 GB free                                   | about US$ 1 for 4 events                                   | D, I          |
| 5   | Gmail (email)                                                | A new Gmail account with an app password                    | US$ 0                                                      | I             |
| 6   | Meta WhatsApp Cloud API                                      | Test number                                                 | US$ 0                                                      | G, I          |
| 7   | AWS Rekognition (bibs; selfie only if decision B1 allows it) | Pay per image, with new-account credits                     | about US$ 1 per 1000 photos, capped at 5000 images a month | D             |
| 8   | Your files                                                   | —                                                           | —                                                          | C, D, F       |

## 1. Vercel (web)

- **Create:** a Vercel account (sign in with GitHub) and an empty project named `runkay-beta`. You do **not** need to connect the Git repository: the web is deployed from this computer with the Vercel CLI, because the submodules are private and so that nothing deploys on its own.
- **Project settings:** Framework Next.js, Root Directory `runkay-web`, Node.js 22.x.
- **Plan:** Hobby (free). Vercel's terms allow Hobby only for non-commercial use: fine for a private demo. Move to Pro (US$ 20 per member per month) before any public or paid use.
- **Domain:** the project gets `runkay-beta.vercel.app` (or the closest free name). Write it down: it is `RUNKAY_SITE_URL`. The beta runs at `https://runkay-beta.vercel.app`; never use the beta's previous domain in `.env.beta` or Vercel.
- **Hand over in `.env.beta`:** `VERCEL_TOKEN` (Account settings → Tokens, scope: your account, expiry 30 days), `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID` (Project → Settings → General), and `BETA_WEB_URL`.

## 2. Render (API)

- **Create:** a Render account and a **Web Service** from the GitHub repository `jdanielarenasv/runkay-platform`, with the blueprint [render.yaml](../../render.yaml) (New → Blueprint). Give Render's GitHub app access to the four repositories (`runkay-platform`, `runkay-backend`, `runkay-web`, `runkay-mobile`): the platform clones its submodules.
- **Auto deploy is off** in the blueprint: the API only changes when the agent (or you) calls the deploy hook after the smoke test.
- **Plan:** the photo worker, the bib reader and the Yape OCR need memory. Use **Standard (2 GB, about US$ 25/month)** while the photos are imported and processed, then **Starter (512 MB, about US$ 7/month)** is enough for the demo. Free instances sleep after 15 minutes and have 512 MB: the first visit of a demo would wait about a minute, so they are not recommended.
- **Hand over in `.env.beta`:** `BETA_API_URL` (`https://<service>.onrender.com`), `RENDER_DEPLOY_HOOK_URL` (Service → Settings → Deploy Hook; it is a secret) and `RENDER_API_KEY` (Account settings → API keys), so the agent can read the deploy status.

## 3. Neon (database)

- **Create:** a Neon project in the region closest to Render's (for example AWS `us-east-1` if Render is in Virginia, or `sa-east-1`), PostgreSQL **16**, and a database named `beta`. Do not use the default `neondb` for anything else.
- **Plan:** Free (0.5 GB of storage per project). The beta data without photos is a few MB.
- **Backups:** Neon's free plan keeps a short restore window only. Run `RUNKAY_BACKUP_DATABASE_URL=<url> scripts/backup.sh` once a day during the beta, as in [docs/operations/deployment.md](deployment.md#backups-and-recovery); the agent runs it before each promotion.
- **Hand over in `.env.beta`:** `BETA_DATABASE_URL`, the **pooled** connection string with `?sslmode=require`. The agent copies it to Render's `DATABASE_URL`.

## 4. Cloudflare R2 (files and photos)

- **Create:** a Cloudflare account, enable R2 (it asks for a card even on the free tier), a **private** bucket `runkay-beta` (no public access, no custom domain), and an **R2 API token** with _Object Read & Write_ on that bucket only.
- **Size:** each photo keeps its original (about 7 MB) plus preview and thumbnail (about 0.25 MB). For 4 events of about 2000 photos each that is about **58 GB**: about US$ 0.75 a month above the 10 GB free tier (US$ 0.015 per GB-month). R2 charges nothing for downloads.
- **Hand over in `.env.beta`:** `S3_ENDPOINT` (`https://<account id>.r2.cloudflarestorage.com`), `S3_BUCKET` (the bucket's name, e.g. `runkay-beta`), `S3_REGION=auto`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`. `S3_FORCE_PATH_STYLE=true`.

## 5. Email: a dedicated Gmail account

- **Why Gmail:** without our own domain, providers such as Resend only deliver to the account owner. A Gmail account sends to anyone.
- **Create:** a new Gmail account only for the beta (any free name, `<name>@gmail.com`). Turn on 2-Step Verification, then create an **app password** (Google Account → Security → App passwords).
- **Limit:** a regular Gmail account sends to about **500 recipients a day**; past that Google blocks sending for up to 24 hours. The demo sends a few dozen.
- **Hand over in `.env.beta`:** `SMTP_HOST=smtp.gmail.com`, `SMTP_PORT=465`, `SMTP_SECURE=true`, `SMTP_USER` (the address), `SMTP_PASSWORD` (the 16-letter app password), `RUNKAY_MAIL_FROM="Runkay beta <the address>"`.
- **Later:** with our own domain, switch to Resend ([docs/operations/deployment.md](deployment.md#email-smtp)): it is only these six variables.

## 6. Meta WhatsApp Cloud API (test number)

- **Create:** a Meta developer account, an app of type _Business_ with the **WhatsApp** product. Meta gives a **test phone number** for free.
- **Recipients:** add and verify up to **5 recipient numbers** (yours and the demo phones) in WhatsApp → API Setup.
- **Templates:** submit the templates in [whatsapp-templates.md](whatsapp-templates.md) (category _Utility_, language Spanish) and the sign-in code template (category _Authentication_, see [docs/operations/deployment.md](deployment.md#whatsapp-with-meta-owner-steps)). Wait until each one is _Approved_.
- **Token:** the temporary token from API Setup lasts 24 hours. For the demo create a **system user** token without expiry (Business settings → System users) with `whatsapp_business_messaging`.
- **Cost:** the test number is free for its verified recipients. The verified business and our own number come later (see `/cobros-firmas`).
- **Hand over in `.env.beta`:** `RUNKAY_META_WA_TOKEN`, `RUNKAY_META_WA_PHONE_NUMBER_ID`, `RUNKAY_META_WA_TEMPLATE` (the sign-in code template name), and the verified recipient numbers in `BETA_WHATSAPP_TEST_NUMBERS` (comma separated, `+51…`).

## 7. AWS Rekognition (bibs; selfie only after decision B1)

- **Create:** follow [Amazon Rekognition (owner steps)](deployment.md#amazon-rekognition-owner-steps): an AWS account with MFA, the new-account credits, a least-privilege IAM user, and a **budget alert** (for example US$ 10 a month, emails at 80 % and 100 %).
- **Bibs (decision B2, on by default):** `DetectText` costs about US$ 0.001 per photo, paid by Runkay, under the monthly cap `RUNKAY_FACE_MONTHLY_IMAGE_LIMIT` (5000).
- **Selfie (decision B1, blocked by default):** the Perú Trail Series events include a 2K kids race, so the selfie stays off until you decide.
- **Hand over in `.env.beta`:** `REKOGNITION_REGION`, `REKOGNITION_ACCESS_KEY_ID`, `REKOGNITION_SECRET_ACCESS_KEY`.

## 8. Your files and the demo identities

Put these on this computer; none of them goes to Git.

- **Photos:** `imports/peru-trail-series/photos/<event-slug>/` (layout in [imports/peru-trail-series/README.md](../../imports/peru-trail-series/README.md)). Only originals that Perú Trail Series or ProFocus gave you, never downloaded from social networks.
- **Logo (optional):** `imports/peru-trail-series/logo.png`, only if Perú Trail Series gave it to you.
- **Event images (optional):** `imports/peru-trail-series/events/<event-slug>.jpg`.
- **Your test Yape:** `BETA_DEMO_YAPE_NUMBER`, `BETA_DEMO_YAPE_HOLDER` and, optionally, a QR image at `imports/peru-trail-series/demo-yape-qr.png`. **Never** Perú Trail Series' real Yape.
- **Demo emails:** `BETA_PTS_ORGANIZER_EMAIL` (default: yours) and one address per demo account (`BETA_DEMO_*_EMAIL`). Gmail aliases work: `you+atleta@gmail.com`.
- **Demo phones:** one of the verified WhatsApp numbers per demo account that should receive notices (`BETA_DEMO_*_PHONE`).

## 9. Secrets the agent generates

The agent generates these with `openssl rand -hex 32` when it sets up Render and Vercel, and shows them only to you: `RUNKAY_PROXY_KEY`, `RUNKAY_DOWNLOAD_SECRET`, `RUNKAY_ADMIN_PASSWORD`. You choose `RUNKAY_BETA_ACCESS_CODE` (the code you share with demo guests; at least 8 characters) and put it in `.env.beta`.

## What happens with each missing value

| Missing                | What the agent does                                                                              |
| ---------------------- | ------------------------------------------------------------------------------------------------ |
| Vercel, Render or Neon | Builds and tests everything locally; no beta URL and no promotion                                |
| R2                     | The API cannot keep photos on Render's disk across deploys: no photo import online               |
| Gmail                  | Email stays in the log locally; the smoke test step for email stays open                         |
| Meta                   | Sign-in by phone shows «Pronto podrás entrar con tu celular»; notices are tested with fakes only |
| Rekognition            | Bibs are not read automatically: the photographer types them                                     |
| Photos                 | The galleries stay empty; the README explains the layout                                         |
