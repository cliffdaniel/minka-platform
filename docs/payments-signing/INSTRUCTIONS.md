# Yape payments, document signing, WhatsApp codes and commission-free photos: instructions for autonomous execution

**Author:** the product owner (Daniel), December 17, 2026.
**For:** the Claude Code agent in VS Code, opened at the root of `minka-platform`.
**Run with:** `/payments-signing`.

This document **is the owner's approval** for everything it lists. The decisions come from the December 17 chat and are summarized in section 1. If something is neither here nor in the code, do not invent it: log it as pending in the work log.

**Language rule (owner's decision, December 17):** everything in the repository is written in **English**. That covers branch names, code (identifiers, comments, enum values, file names), commits, PR titles and descriptions, migrations, Swagger descriptions, and documents and commands for agents. The only exception is **text that end users see in the app** (screens, emails, error messages shown to users, legal texts), which stays in **Spanish** because the users are in Peru. Quoted UI strings below are that user-facing copy.

---

## 0. How to work

1. **Read first.** Before touching code, read:
   - `AGENTS.md`, `CONTRIBUTING.md`, `docs/HANDOFF.md`, `FEATURES.md`;
   - `docs/despliegue.md` and `docs/legal/`;
   - this document.

   Check the work log at the end: if some blocks are already closed, continue from the first one missing.
2. **Branches.** Work on the `feat/payments-signing` branch in the platform and in every submodule that changes. Check `git status` in all of them and keep changes made by others. Work straight through without asking for approval between blocks. Ask only before an irreversible and doubtful decision.
3. **Authorization.** On December 17 the owner authorized in writing **commit, push, pull request and merge** into `main`/`master` for this work. Conditions:
   - Before the first merge, create and push the tag `pre-payments-signing` in every repo you will merge.
   - Merge with a merge commit, no squash: submodules first, then the platform with the updated references.
   - Merge **block by block** (A, B, C…), each one only when verification is green. If a block is not green, leave it on its branch and log it.
   - Never `push --force`, `reset --hard` or `clean`.
   - **The demo on Saturday, December 19 must not break.** Before every merge, start `npm run demo` and walk through `docs/demo-deportista/GUION_DEMO.md`. Between Friday the 18th at 20:00 and Sunday the 20th (Lima time), do not merge anything into `main`; keep working on the branch.
4. **Repo rules.** All the rules in `AGENTS.md` still apply:
   - non-destructive, registered migrations;
   - shared rules in `@minka/rules` with tests;
   - Design System components and tokens, with stories and inventory;
   - Swagger and `FEATURES.md` up to date;
   - secrets only via environment variables, documented in `docs/despliegue.md`, `.env.example` and `docker-compose.yml`.
5. **No payment gateways.** Do not use Culqi, Niubiz, Izipay, Mercado Pago or any other gateway: the owner ruled them out. Minka **never receives or holds money**. Payments go straight from the athlete to the organizer or the photographer.
6. **Do not sign up for or configure accounts** with Meta, AWS or any provider. Leave the adapters ready and write the owner's steps in `docs/despliegue.md`.
7. **Personal data:**
   - Payment screenshots, signed documents and the text read from screenshots are private.
   - They never go to the logs, neither whole nor in part. Mask phone numbers (`+51 9•• ••• 123`).
   - The repo is public: **never commit real Yape screenshots** or real documents. For tests, generate synthetic images and PDFs inside the tests.
   - If the owner leaves real screenshots in `pagos-dev/` (already in `.gitignore`), use them only locally to tune the reader.
8. **Verification before every merge:**
   - `npm run verify`;
   - backend e2e against a throwaway database;
   - `npm run db:check`;
   - `npm run test:stories` in web;
   - a browser check at **390 px and 1440 px**, with screenshots in `docs/payments-signing/screenshots/` (outside Git);
   - `/code-review` of what changed.
9. **Closing a block.** When a block is done, update `FEATURES.md`, `docs/HANDOFF.md`, `docs/PROJECT_STATUS.md` and the work log at the end.

## 1. Owner's decisions (December 17)

| Topic | Decision |
| --- | --- |
| Photo commission | **0 %**. Minka charges photographers nothing for now. |
| Registration and photo payments | **Direct Yape** to the organizer or photographer, with a **QR code**. |
| Screenshot check | An automatic reader (free OCR on Minka's server) checks the screenshot and labels it **match** or **review**. |
| Payment confirmation | **The organizer (or photographer) always confirms.** They compare the screenshot's security code with the notification in their own Yape. A payment is never confirmed automatically. |
| Phone sign-in code | **Meta WhatsApp Cloud API** with an authentication template. **Minka pays the cost**: about PEN 0.10 per code, Meta's rate for Peru since October 1, 2026. No SMS. |
| Document signing | **Minka's own electronic signature**, free and paperless. The organizer uploads a PDF. The athlete (or guardian) reads it, signs with a finger or by typing their name, and confirms with a code. Minka seals the PDF with a signature page and an evidence log. The user-facing name is **«firma electrónica»**, never «firma digital». It needs a lawyer's review before production. |
| Selfie search | **Amazon Rekognition** (already built). **Minka pays the cost**: about US$0.001 per analyzed photo and per search. It needs a monthly cap so spending cannot run away. |

---

## A. Commission-free photos (small, first)

- In `@minka/rules` (`photo-orders.ts`), set `DEFAULT_PHOTO_COMMISSION_PERCENT = 0`. Keep `MINKA_PHOTO_COMMISSION_PERCENT` so it can change later. Update the tests.
- Review every text that mentions the commission: web, emails, the photographer's panel and `docs/legal/terminos-compra-fotos.md`. With 0 %, the user-facing copy is: «Minka no cobra comisión: recibes el 100 % de cada venta». The earnings ledger keeps recording the commission (0) in case it changes.
- Existing orders keep their stored percentage. Do not rewrite data.

## B. WhatsApp code via Meta

Today the `OneTimeCodeSender` port has the `log` and `webhook` adapters, in `minka-backend/src/modules/auth/infrastructure/one-time-code-senders.ts`.

### B1. `meta` adapter
- Add `MINKA_PHONE_CODE_SENDER=meta`, which sends through Meta's **WhatsApp Cloud API**:
  - `POST https://graph.facebook.com/<version>/<PHONE_NUMBER_ID>/messages` with `Authorization: Bearer <token>`;
  - a `template` message in the **authentication** category, with the code as the body parameter and in the "Copy code" button;
  - follow Meta's official documentation as of implementation time, and link it in the code.
- Variables (all required unless a default is given):
  - `MINKA_META_WA_TOKEN` (system user token);
  - `MINKA_META_WA_PHONE_NUMBER_ID`;
  - `MINKA_META_WA_TEMPLATE` (approved template name);
  - `MINKA_META_WA_TEMPLATE_LANG` (default `es`);
  - `MINKA_META_GRAPH_VERSION`: pin a current version and document how to bump it.
- If anything is missing:
  - warn without printing values and fall back to `log`, as today;
  - in production with no channels, the phone button shows «Pronto podrás entrar con tu celular».
- With `meta`, the only channel is `whatsapp`. The web already builds its options from `channels`: check that with a single channel the SMS/WhatsApp choice does not appear.
- When Meta returns an error:
  - the user sees the existing `send_failed` message;
  - the log carries only Meta's error code, never the phone number, the code or the token.

### B2. Spending cap
Minka pays for every code.
- Add `MINKA_PHONE_CODE_DAILY_LIMIT`, default **300** codes per day across all of Minka, with its rule and test in `@minka/rules`.
- When the cap is reached:
  - `start` returns a clear error. User-facing copy: «Por hoy no podemos enviar más códigos; entra con tu correo o con Google».
  - The web shows it on the phone number step.
  - Notify the super admin once per day, by email and in the bell.
- In the super admin metrics, show the codes sent this month and the estimated cost (`MINKA_PHONE_CODE_COST_PEN`, default `0.10`), labeled as an estimate.

### B3. Tests and docs
- Adapter tests with a fake `HttpClient`:
  - correct body and headers;
  - Meta error response;
  - timeout;
  - the token never appears in any error message.
- A test for the daily cap.
- In `docs/despliegue.md`, add the section «WhatsApp con Meta (pasos del dueño)», written in English like everything new. The steps:
  1. Create and verify the business in Meta Business.
  2. Register a phone number for Minka.
  3. Create the Spanish authentication template, with suggested text and a "Copy code" button, and wait for approval.
  4. Create a system user with the `whatsapp_business_messaging` permission and generate the token.
  5. Add a payment method in Meta.
  6. Fill in the variables.

## C. Yape with QR and screenshot reading

Today the registration payment works like this:
- The athlete sees the organizer's Yape number and account holder.
- They upload a screenshot.
- The organizer confirms or rejects it in `OrderReviewPanel`.
- The order lives in `registration_orders`, with `proofKey`, `operationNumber`, `reviewedAt` and so on.

Improve it as follows.

### C1. Yape QR in the profile
- **Organizers** (`OrganizerProfileForm`) and **photographers** (photographer profile) can upload their **Yape QR image**. Help text: «En tu Yape: Menú → Mi QR → Descargar».
- Accept PNG or JPG up to 2 MB.
- Re-encode it with `sharp`, with no EXIF, and store it in file storage.
- Check that it contains a readable QR code, using an open-source library with a permissive license (for example `jsqr`). If there is none, reject it with a clear message.
- Add a non-destructive migration with the QR key on each profile.
- The QR is **shown only to someone with a pending payment to that organizer or photographer**, never on public pages.

### C2. Payment step
- Show:
  - the exact amount, large;
  - the QR;
  - the number and account holder, with a «Copiar» button;
  - three short steps: scan or pay the number, pay **exactly** S/ X, upload the screenshot.
- On mobile: «Si pagas desde este mismo celular, descarga el QR o yapea al número».
- With no QR uploaded, it stays as today: number and holder.
- The operation number becomes **optional** for the athlete; the reader fills it in.

### C3. Automatic screenshot reading (backend)
- **`PaymentProofReader` port**, with two adapters:
  - `tesseract`: `tesseract.js`, Apache 2.0, with the Spanish language data **installed from npm and no downloads at runtime**;
  - `none`: does not read, leaves "review manually".
- `MINKA_PAYMENT_PROOF_READER` defaults to `tesseract`, also in production (it costs nothing). If it fails to load, fall back to `none` and warn at startup.
- Reading runs **in the background**, on the existing queue or worker, and never blocks the upload.
- **What it extracts** from the screenshot, when present:
  - amount;
  - date and time;
  - recipient name (Yape shows it truncated);
  - operation number;
  - **security code** (3 digits).
- **Parser tests:**
  - The text parser is a pure function with tests.
  - Cover several screenshot variants: the «¡Yapeaste!» screen, light and dark themes, cropped and zoomed.
  - Generate the images **inside the tests**, with `sharp` from SVG with similar text. Never commit real screenshots.
- **Result:** `match`, `review` or `unreadable`, with reasons. The reason codes and their Spanish user-facing messages live in `@minka/rules`, so the API and the web say the same thing. The reasons:
  - the amount differs from the order total;
  - the recipient does not match the Yape holder in the profile (compare ignoring accents, case and truncation);
  - the date is before the order was created, or more than 72 hours after;
  - **the operation number was already used** on another order to the same recipient;
  - **the same image was already uploaded** on another order (SHA-256 of the original image);
  - no security code was found.
- **Migration:** non-destructive, with explicit columns on `registration_orders`:
  - read amount, read date, read recipient;
  - security code and image hash;
  - result and reasons;
  - read timestamp.

  Fill `operationNumber` if the athlete did not type it.
- Add an index that makes the duplicate-operation and duplicate-image lookups efficient.
- **Never store the full OCR text**, only the extracted fields.

### C4. Organizer review
In `OrderReviewPanel` and the order view:
- A label: **Coincide** (green), **Revisar** (amber, with the reasons) or **No se pudo leer**.
- The **security code, large**, with the copy: «Compáralo con la notificación de tu Yape. Si es el mismo, el pago es real».
- The read amount, time and operation number. The screenshot opens on tap.
- Confirm and reject work as today, **one order at a time**, with no "confirm all". A `review` order needs one extra tap: «Ya lo comprobé en mi Yape».
- In the organizer metrics, show how many orders match, how many need review and how many have duplicate screenshots.

### C5. Tests
- Unit tests for the parser and the result.
- e2e: upload a screenshot, it gets read, the order gets a result, then confirm it.
- Duplicate operation and duplicate image.
- When the reader fails, the order stays in manual review.
- The QR is visible only with a pending payment.

## D. Paperless document signing

New backend module (`documents`, or inside `events`; decide by the architecture), plus web screens.

### D1. The organizer uploads documents to the event
In event management, add a section titled «Documentos para firmar».
- **The PDF:**
  - up to 10 MB;
  - check the real file type and count pages with `pdf-lib` (MIT);
  - store the **SHA-256 of the original** on upload.
- **Title and signers:** the organizer gives it a title, for example «Deslinde de responsabilidad» or «Autorización del apoderado». Then they choose **who signs**:
  - each adult participant;
  - the guardian of each minor;
  - or both.
- **Versions:** a document with signatures **cannot be edited**. Uploading a change creates a **new version**.
  - Earlier signatures stay tied to their version.
  - The organizer decides whether the new version requires signing again.
- **Status and download:** they see, per document, who has signed and who is pending. They can download each signed PDF and, if simple, all of them as a ZIP.

### D2. The athlete signs
- **Where:** in the registration wizard, a «Firma los documentos» step after choosing participants and before payment. Also from «Mis inscripciones» if it was left pending.
- **Pending signatures:** a registration with pending signatures is marked «Falta firmar». The organizer sees it in the list, and kit check-in warns about it.
- **Reading:**
  - The PDF is shown in the page and is comfortable on mobile (`pdfjs-dist`, Apache 2.0, with the worker served by Minka).
  - Before signing, they check «Leí el documento completo».
- **Signature:**
  - drawn with a finger or mouse (canvas), or typed as their full name;
  - their name and ID document are shown as stored in their profile;
  - for a minor, the copy reads «Firmo como apoderado de <minor's name>».
- **Confirmation code:**
  - 6 digits, with the same rules as the phone code (10 minutes, 5 attempts);
  - sent **by email** (free), or by WhatsApp only if the account has no email (use `OneTimeCodeSender` and respect the B2 cap);
  - codes are stored as hashes.

### D3. Sealing and evidence
- **Signature page.** With `pdf-lib`, Minka appends a «Hoja de firmas» page to the PDF with:
  - document title and version, event and organizer;
  - signer's name and ID document, and the represented minor's when that applies;
  - the signature image;
  - Lima date and time;
  - IP address and a short device description;
  - the masked code channel;
  - the original's hash;
  - a **verification code** and the address `/verificar/<code>`.
- **Hash.** Compute the hash of the final PDF.
- **Evidence log.** Append-only, like `legal_acceptances`. It records:
  - who signed and on whose behalf;
  - which version;
  - the hashes;
  - date, IP, device and channel.
- **Public page `/verificar/<code>`.** It says whether the document is valid. It shows the title, event, date and hash, plus the signer's initials. Nothing else.
- **Access to signed PDFs.** Only the signer, the guardian, the event organizer and the super admin. Always private, with expiring download links.
- **Signer's copy.** The signer gets a copy by email (attachment or expiring link) and has it in «Mis inscripciones».

### D4. Legal texts
- User-facing copy always says **«firma electrónica»**.
- Add a section about signed documents to the drafts in `docs/legal/`. Add it to the in-app version too if appropriate, and bump `LEGAL_VERSION` if so. The section covers:
  - what the data is used for;
  - how long it is kept (propose a period and flag it for the lawyer);
  - that the signature is an electronic signature under Ley 27269 and its regulation.
- Mark everything «Pendiente de revisión legal».

### D5. Tests
- Unit tests: the signature page, hashes and versions.
- e2e tests:
  - an adult signs;
  - a guardian signs for a minor;
  - wrong codes until lockout;
  - a document with signatures cannot be replaced without a new version;
  - PDF access by role;
  - `/verificar` valid and invalid.
- A browser walkthrough of the whole signing step at 390 px.

## E. Photos paid with direct Yape to the photographer

Today photo payments use `PaymentPort` with `none` and `simulated`, in `minka-backend/src/modules/photos/infrastructure/payments.ts`.
- Add a **`yape-direct`** adapter. It is the production adapter when the photographer has Yape in their profile. The flow:
  1. The order stays pending.
  2. The buyer sees the photographer's QR and number (C1 and C2) and uploads a screenshot.
  3. The automatic reader checks it (C3).
  4. **The photographer confirms or rejects** in their panel, with the same review view (C4).
  5. On confirmation, the order is paid, downloads unlock, and the earnings ledger records it with 0 commission.
- Reuse the components and the reader from C; do not copy them.
- A photographer without Yape cannot sell. Their album shows «Pronto podrás comprar estas fotos».
- `simulated` stays outside production only.
- e2e tests for the full flow and for rejection.

## F. Selfie search with a spending cap

Rekognition search already exists, and Minka pays for it, so:
- Add `MINKA_FACE_MONTHLY_IMAGE_LIMIT`, default **5000** images (analyzed photos plus searches) per calendar month, with its rule and test.
- At the cap:
  - albums keep publishing and bib search keeps working;
  - selfie search shows «La búsqueda por selfie no está disponible por ahora; busca por tu número de dorsal»;
  - new photos are queued for analysis next month and are not lost.
- In the super admin metrics, show the images this month and the estimated cost (`MINKA_FACE_COST_USD`, default `0.001` per image), labeled as an estimate.
- Notify the super admin once per month at 80 % and at 100 % of the cap.
- In `docs/despliegue.md`, add a section «Amazon Rekognition (owner steps)»:
  - create the AWS account;
  - activate the Free Tier credits for new accounts;
  - choose a region that offers Rekognition;
  - create a least-privilege user (Rekognition and the bucket only);
  - set an **AWS budget alert**;
  - fill in the variables.

  The existing variables and consent stay as they are.

## G. Out of scope
- Payment gateways, and automatic charging without the organizer's confirmation.
- Signing up for or configuring Meta, AWS or other provider accounts.
- SMS.
- Digital signature with the electronic ID card (DNIe) or certificates.
- The mobile app: only make sure it still builds and passes its tests if an API contract changes.
- Renaming the product or the Minka brand.

## H. Owner's pending items (copy them into the final log entry)
- Meta: verified business, phone number, approved template, token and payment method.
- AWS: account, credits, region, budget alert.
- Lawyer: electronically signed documents, retention periods, use of payment screenshots, and selfie search.
- Real screenshots in `pagos-dev/` (local only) to tune the reader, if needed.

## I. Agent work log

When closing each block, record:
- date and time;
- what was merged, with its PR and merge;
- verification;
- screenshots;
- assumptions and pending items.
