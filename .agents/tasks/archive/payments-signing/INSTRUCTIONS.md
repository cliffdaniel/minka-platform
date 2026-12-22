# Yape payments, document signing, WhatsApp code and photos without commission: instructions to run autonomously

**Author:** the product owner (Daniel), December 17, 2026.
**For:** the Claude Code agent in VS Code, opened at the root of `runkay-platform`.
**Launched with:** `/cobros-firmas`.

This document **is the owner's approval** for everything it lists. The decisions came out of the December 17 chat and are summarized in section 1. If something is not here or in the code, do not invent it: note it in the log as pending.

---

## 0. How to work

1. Read `AGENTS.md`, `CONTRIBUTING.md`, `docs/handoff.md`, `FEATURES.md`, `docs/operations/deployment.md`, `docs/legal/` and this document before touching code. Check the log at the end: if there are closed blocks already, continue from the first one that is missing.
2. Work on the branch `feat/cobros-firmas` in the platform and in every submodule that changes. Check `git status` in all of them and keep other people's changes. Work straight through, without asking for an OK between blocks. Ask only for an irreversible and doubtful decision.
3. **Authorization:** the owner authorized in writing, on December 17, **commit, push, pull request and merge** into `main`/`master` for this work («deja todo en el repo para que visual studio ejecute todo esto», in answer to the question of whether the agent builds it and takes it to `main`). Conditions:
    - Before the first merge, create and push the tag `pre-cobros-firmas` in every repo you will integrate.
    - Integrate with a merge commit (no squash): submodules first, then the platform with the updated references.
    - Integrate **block by block** (A, B, C…), each one only with green verification. If a block does not end up green, leave it on its branch and note it in the log.
    - Never `push --force`, `reset --hard` or `clean`.
    - **The Saturday December 19 demo cannot be broken.** Before each merge, bring up `npm run demo` and walk through the script in `.agents/tasks/archive/athlete-demo/DEMO_SCRIPT.md`. Between Friday the 18th at 20:00 and Sunday the 20th (Lima time) do not integrate anything into `main`: keep working on the branch.
4. All the rules of `AGENTS.md` still apply:
    - non-destructive, registered migrations;
    - shared rules in `@runkay/rules` with their tests;
    - Design System components and tokens, with a story and inventory;
    - texts in Spanish;
    - Swagger and `FEATURES.md` up to date;
    - secrets only through environment variables, documented in `docs/operations/deployment.md`, `.env.example` and `docker-compose.yml`.
5. **No payment gateways** (Culqi, Niubiz, Izipay, Mercado Pago or others): the owner ruled them out. Runkay **does not receive or hold money**: the payment goes directly from the athlete to the organizer or the photographer.
6. **Do not sign up for or configure accounts** with Meta, AWS or any provider. Leave the adapters ready and the steps for the owner in `docs/operations/deployment.md`.
7. **Personal data:**
    - Payment screenshots, signed documents and the text read from the screenshots are private.
    - They never go to the logs, neither whole nor in part. Mask numbers (`+51 9•• ••• 123`).
    - The repo is public: **do not commit real Yape screenshots** or real documents. For tests, generate synthetic images and PDFs inside the tests. If the owner leaves real screenshots in `pagos-dev/` (add it to `.gitignore`), use them only locally to calibrate the reading.
8. **Verification before each merge:**
    - `npm run verify`;
    - backend e2e against a throwaway database;
    - `npm run db:check`;
    - `npm run test:stories` in web;
    - a review in the browser at **390 px and 1440 px**, with screenshots in `.agents/tasks/archive/payments-signing/screenshots/` (outside Git);
    - `/code-review` of what changed.
9. When closing each block, update `FEATURES.md`, `docs/handoff.md`, `docs/project-status.md` and the log at the end.

## 1. Owner decisions (December 17)

| Topic                                | Decision                                                                                                                                                                                                                                                                                                                                                                                          |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Photo commission                     | **0 %**. Runkay does not charge the photographer for now.                                                                                                                                                                                                                                                                                                                                         |
| Payment for registrations and photos | **Direct Yape** to the organizer or the photographer, with a **QR**. What this table describes is done in block C.                                                                                                                                                                                                                                                                                |
| Reading the screenshot               | An automatic reading (free OCR on Runkay's server) checks the screenshot and says **«Coincide»** or **«Revisar»**.                                                                                                                                                                                                                                                                                |
| Payment confirmation                 | **The organizer (or photographer) always confirms.** They do it by comparing the security code on the screenshot with the notification in their Yape. A payment is never confirmed on its own.                                                                                                                                                                                                    |
| Code by phone                        | **Meta, WhatsApp Cloud API**, with an authentication template. **Runkay bears the cost** (≈ S/ 0.10 per code, Meta's rate for Peru since October 1, 2026). There is no SMS.                                                                                                                                                                                                                       |
| Document signing                     | **Runkay's own electronic signature**, free and with no printing. The organizer uploads the PDF and the athlete (or their guardian) reads it, signs with a finger or with their name, and confirms with a code. Runkay seals the PDF with a signature sheet and an evidence record. It is called **«firma electrónica»**, never «firma digital». It requires a lawyer's review before production. |
| Selfie search                        | **Amazon Rekognition** (already built). **Runkay pays the cost** (≈ US$ 0.001 per analyzed photo and per search). It must have a monthly limit so the spending does not spike.                                                                                                                                                                                                                    |

---

## A. Photos without commission (small, first)

- In `@runkay/rules` (`photo-orders.ts`): `DEFAULT_PHOTO_COMMISSION_PERCENT = 0`. The variable `RUNKAY_PHOTO_COMMISSION_PERCENT` still exists so it can be changed in the future. Update the tests.
- Review every text that mentions the commission in the web, e-mails, the photographer dashboard and `docs/legal/photo-purchase-terms.md`. With 0 %, say **«Runkay no cobra comisión: recibes el 100 % de cada venta»**. The earnings ledger keeps recording the commission (0) in case it changes.
- Orders already created keep their stored percentage: do not rewrite data.

## B. WhatsApp code with Meta

Today the `OneTimeCodeSender` port has the `log` and `webhook` adapters (`runkay-backend/src/modules/auth/infrastructure/one-time-code-senders.ts`).

### B1. `meta` adapter

- Add `RUNKAY_PHONE_CODE_SENDER=meta`, which sends through Meta's **WhatsApp Cloud API**:
    - `POST https://graph.facebook.com/<versión>/<PHONE_NUMBER_ID>/messages`, with `Authorization: Bearer <token>`.
    - A message of type `template` and **authentication** category, with the code as a body parameter and as the «Copiar código» button parameter. Use the format from Meta's official documentation, consulted at implementation time, and leave the link in the code.
- Variables, all required except those with a default value:
    - `RUNKAY_META_WA_TOKEN`: system user token.
    - `RUNKAY_META_WA_PHONE_NUMBER_ID`
    - `RUNKAY_META_WA_TEMPLATE`: name of the approved template.
    - `RUNKAY_META_WA_TEMPLATE_LANG`: `es` by default.
    - `RUNKAY_META_GRAPH_VERSION`: pin a current version at implementation time and document how to bump it.
- Validation and failures:
    - If anything is missing, warn without showing values and fall back to `log`, as today. In production, with no channels, the Celular button says «Pronto podrás entrar con tu celular».
    - With `meta`, the only channel is `whatsapp`. The web already builds the options from `channels`: check that with a single channel the SMS/WhatsApp choice does not appear.
    - Meta errors: the user sees the existing `send_failed` message. The log carries only Meta's error code, never the number, the code or the token.

### B2. Spending cap

Runkay pays for every code. Add `RUNKAY_PHONE_CODE_DAILY_LIMIT` (**300** codes per day by default, in total, for all of Runkay), with its rule and its test in `@runkay/rules`.

- When the cap is reached, `start` answers with a clear error in Spanish («Por hoy no podemos enviar más códigos; entra con tu correo o con Google») and the web shows it in the number step.
- Notify the super admin once a day, with an e-mail and a bell notice.
- Show in the super admin's metrics the codes sent in the month and the estimated cost. Use `RUNKAY_PHONE_CODE_COST_PEN`, `0.10` by default, and say it is an estimate.

### B3. Tests and documentation

- Adapter tests with a fake `HttpClient`:
    - correct body and headers;
    - Meta error response;
    - timeout;
    - the token does not appear in any error message.
- Daily cap test.
- In `docs/operations/deployment.md`, section **«WhatsApp con Meta (pasos del dueño)»**:
    1. Create and verify the company in Meta Business.
    2. Register a phone number for Runkay.
    3. Create the authentication template in Spanish (suggested text, «Copiar código» button) and wait for its approval.
    4. Create a system user with the `whatsapp_business_messaging` permission and generate the token.
    5. Add a payment method in Meta.
    6. Fill in the variables.

## C. Yape with QR and screenshot reading

Today, at registration, the athlete sees the organizer's Yape number and holder, uploads the screenshot, and the organizer confirms or rejects in `OrderReviewPanel`. The order is in `registration_orders`, with `proofKey`, `operationNumber`, `reviewedAt` and the other columns. Improve it as follows.

### C1. Yape QR in the profile

- The **organizer** (`OrganizerProfileForm`) and the **photographer** (photographer profile) can upload the **image of their Yape QR**, with the help text: «En tu Yape: Menú → Mi QR → Descargar».
- The image is uploaded like this:
    - PNG or JPG up to 2 MB;
    - re-encoded with `sharp`, with no EXIF data;
    - stored in file storage;
    - checked to contain a readable QR with an open-source library under a permissive license (for example, `jsqr`). If there is no QR, it is rejected with a clear message.
- Non-destructive migration: QR key on each profile.
- The QR is **shown only to whoever has a pending payment with that organizer or photographer**, never on public pages.

### C2. Payment step

- Exact amount in large type, the QR, the number and the holder with a «Copiar» button, and three short steps:
    1. Scan or yape the number.
    2. Pay **exactly** S/ X.
    3. Upload the screenshot.
- On a phone: «Si pagas desde este mismo celular, descarga el QR o yapea al número».
- With no QR uploaded, it stays as today: number and holder.
- The operation number becomes **optional** for the athlete. The reading fills it in.

### C3. Automatic screenshot reading (backend)

- **`PaymentProofReader` port** with two adapters:
    - `tesseract`: `tesseract.js`, Apache 2.0 license, with the Spanish language data **installed from npm and no downloads at runtime**;
    - `none`: does not read and leaves «Revisar a mano».
- Variable `RUNKAY_PAYMENT_PROOF_READER`: `tesseract` by default, in production too (it has no cost). If it does not load, use `none` and warn at startup.
- The reading runs **in the background**, in the existing queue or worker, and does not block the upload.
- From the screenshot, extract, if they appear: amount, date and time, recipient name (Yape shows it truncated), operation number and **security code** (3 digits).
- The text parser is a pure function with tests. Use several screenshot variants: the «¡Yapeaste!» screen, light and dark theme, cropped and zoomed. Generate the images **inside the tests** with `sharp` from SVGs with similar texts. Never use real screenshots in the repo.
- **Result** (`coincide`, `revisar` or `ilegible`) with its reasons. The reasons and their texts go in `@runkay/rules`, so the API and the web say the same thing:
    - the amount is not equal to the order total;
    - the recipient does not match the Yape holder in the profile (comparison tolerant of accents, capitalization and truncation);
    - the date is earlier than the order's creation or more than 72 hours later;
    - **the operation number was already used** in another order of the same recipient;
    - **the same image was already uploaded** in another order (SHA-256 hash of the original image);
    - the security code was not found.
- Non-destructive migration with explicit columns in `registration_orders`:
    - read amount, read date, read recipient, security code, image hash;
    - result and reasons;
    - reading date.

    Fill in `operationNumber` if the athlete did not type it.

- An index that makes the search for repeated operations and images efficient.
- The full text read is **not stored**: only the fields.

### C4. Organizer review

In `OrderReviewPanel` and in the order view:

- A **Coincide** (green), **Revisar** (amber, with the reasons) or **No se pudo leer** label.
- The **security code in large type**, with the text: «Compáralo con la notificación de tu Yape. Si es el mismo, el pago es real».
- Amount, time and operation number as read. The screenshot opens on tap.
- Confirm and reject work as today, **one by one**: there is no «confirm all». An order marked «Revisar» asks for one more tap («Ya lo comprobé en mi Yape»).
- In the organizer's metrics: how many orders match, how many are left to review and how many have repeated screenshots.

### C5. Tests

- Unit tests of the parser and of the result.
- e2e: upload screenshot → reading → order with result → confirm.
- Repeated operation and repeated image.
- The reading fails and the order stays in manual review.
- The QR is visible only with a pending payment.

## D. Document signing without printing

A new module in the backend (`documents` or inside `events`; decide according to the architecture) and screens in the web.

### D1. The organizer uploads documents to the event

In event management, section **«Documentos para firmar»**:

- Upload a **PDF** of up to 10 MB. Check the file's real type and count the pages with `pdf-lib` (MIT).
- Give it a title (for example, «Deslinde de responsabilidad» or «Autorización del apoderado») and choose **who signs**:
    - each adult participant;
    - the guardian of each minor;
    - or both.
- On upload, store the **SHA-256 hash of the original**.
- A document with signatures **is not edited**: uploading a change creates a **new version**. Earlier signatures stay tied to their version, and the organizer decides whether the new version asks for signing again.
- See the list per document: signed or pending, per participant. Download each signed PDF and, if it is simple to do, all of them in a ZIP.

### D2. The athlete signs

- **Where:** in the registration wizard, after choosing the participants and before payment, a **«Firma los documentos»** step. Also from «Mis inscripciones» if it was left pending.
- A registration with pending signatures is marked **«Falta firmar»**. The organizer sees it in the list, and the kit check-in warns about it.
- **Reading:** the PDF is shown inside the page, comfortable on a phone (`pdfjs-dist`, Apache 2.0, with the worker served by Runkay). Before signing, they tick «Leí el documento completo».
- **Signature:**
    - with a finger or the mouse (canvas), or by typing their full name;
    - their name and document are shown as they are in their profile;
    - for a minor: «Firmo como apoderado de <nombre del menor>».
- **Confirmation with a code:**
    - a 6-digit code, with the same rules as the phone code (10 minutes, 5 attempts);
    - it is sent **by e-mail** (free), or by WhatsApp only if the account has no e-mail (use `OneTimeCodeSender` and respect the cap from B2);
    - codes are stored as hashes.

### D3. Sealing and evidence

- With `pdf-lib`, Runkay adds at the end of the PDF a **«Hoja de firmas»** with:
    - title and version of the document, event and organizer;
    - name and document of the signer (and of the represented minor, if applicable);
    - the signature image;
    - Lima date and time;
    - IP and summarized device;
    - code channel, masked;
    - hash of the original;
    - a **verification code** and the address `/verificar/<código>`.
- The hash of the final PDF is calculated.
- **Append-only evidence record** (like `legal_acceptances`): who, on behalf of whom, which version, hashes, date, IP, device and channel.
- **Public page `/verificar/<código>`:** says whether the document is valid and shows title, event, date and hash, plus the initials of the signer. Nothing else.
- **Access** to the signed PDFs: the signer, the guardian, the event organizer and the super admin. Always private, with download links that expire.
- **Copies:** the signer receives their copy by e-mail, as an attachment or as a link with an expiry, and has it in «Mis inscripciones».

### D4. Legal texts

- Always use **«firma electrónica»**.
- Add to the drafts in `docs/legal/` (and to the version in force in the app if it applies, raising `LEGAL_VERSION`) a section on signed documents:
    - what the data is used for;
    - how long it is kept (propose a period and flag it for the lawyer);
    - that the signature is an electronic signature in the sense of Law 27269 and its regulation.
- Mark everything **«Pendiente de revisión legal»**.

### D5. Tests

- Unit tests: signature sheet, hashes and versions.
- e2e:
    - an adult signs;
    - a guardian signs for a minor;
    - a wrong code until lockout;
    - a document with signatures cannot be replaced without creating a version;
    - access to the PDFs by role;
    - valid and invalid `/verificar`.
- Test the whole signing step in the browser at 390 px.

## E. Photos paid with Yape directly to the photographer

Today photo payment has `PaymentPort` with `none` and `simulated` (`runkay-backend/src/modules/photos/infrastructure/payments.ts`).

- A **`yape-direct`** adapter, the production one when the photographer has Yape in their profile. Flow:
    1. the order stays pending;
    2. the buyer sees the photographer's QR and number (C1 and C2) and uploads their screenshot;
    3. the automatic reading checks the screenshot (C3);
    4. **the photographer confirms or rejects** in their dashboard, with the same review view (C4);
    5. on confirming, the order is paid, the download is enabled and it is recorded in the earnings ledger with commission 0.
- Reuse the components and the reader from C; do not copy them.
- A photographer without Yape cannot sell: their album shows «Pronto podrás comprar estas fotos».
- The `simulated` adapter stays outside production only.
- e2e tests of the full flow and of rejection.

## F. Selfie search with a spending cap

The Rekognition search already exists. Runkay pays for it, so:

- Add `RUNKAY_FACE_MONTHLY_IMAGE_LIMIT`, **5000** images by default (analyzed photos plus searches) per calendar month, with its rule and its test.
- When the cap is reached:
    - albums are still published and the search by bib keeps working;
    - the selfie search says «La búsqueda por selfie no está disponible por ahora; busca por tu número de dorsal»;
    - new photos are queued to be analyzed the following month, without being lost.
- In the super admin's metrics: images of the month and estimated cost. Use `RUNKAY_FACE_COST_USD`, `0.001` per image by default, and say it is an estimate.
- When approaching the cap (80 % and 100 %), notify the super admin only once per month.
- In `docs/operations/deployment.md`, section **«Amazon Rekognition (pasos del dueño)»**:
    - create the AWS account;
    - activate the free-tier credits for new accounts;
    - choose a region that has Rekognition;
    - create a user with minimal permissions (only Rekognition and the bucket);
    - set up an **AWS budget alert**;
    - fill in the variables.

    The variables and the consent already exist: do not change them.

## G. Out of scope

- Payment gateways and automatic charging without the organizer's confirmation.
- Signing up for or configuring accounts with Meta, AWS or other providers.
- SMS.
- Digital signature with the electronic national ID or certificates.
- The mobile app: only make sure it still compiles and passes its tests if an API contract changes.
- Changing the Runkay name or brand.

## H. Owner's pending items (for the final log)

- Meta: verified company, number, approved template, token and payment method.
- AWS: account, credits, region, budget alert.
- Lawyer: electronically signed documents, retention periods, use of screenshots and the selfie search.
- Real screenshots in `pagos-dev/` (local only) to calibrate the reading, if needed.

## I. Agent log

Note when closing each block: date and time, what was integrated, PR and merge, verification, screenshots, assumptions and pending items.

### Block A: photos without commission (2026-12-17, 07:40 Lima time)

- **Integrated:** [runkay-backend#19](https://github.com/jdanielarenasv/runkay-backend/pull/19) (merge `1596fb96`), [runkay-web#28](https://github.com/jdanielarenasv/runkay-web/pull/28) (merge `ce78d2b`) and [runkay-platform#33](https://github.com/jdanielarenasv/runkay-platform/pull/33) with `@runkay/rules` and the references. Tag `pre-cobros-firmas` in the platform (`95368eb`), backend (`3e11a8d3`) and web (`1d622e1`).
- **What changed:** `DEFAULT_PHOTO_COMMISSION_PERCENT = 0`; `photoCommissionNotice`; `commissionPercent` (current) in the photographer dashboard and in their earnings ledger, which show «Runkay no cobra comisión: recibes el 100 % de cada venta.». Orders keep their percentage; `.env.example` and `docs/operations/deployment.md` say 0 %.
- **Texts reviewed:** photographer dashboard, «Ganancias», orders and the super admin's metrics (they still show the recorded commission, 0 from now on), e-mails (none names it) and `docs/legal/photo-purchase-terms.md` (does not name it: no changes).
- **Verification:** `npm run verify` 14/14 (rules 185, backend 368, web 260, mobile 574), stories 855/855, e2e 68/68 on a throwaway database, `db:check` with no differences, demo script 11/11 after `npm run demo -- --reset`, `/code-review` with no important findings. Screenshots `a-panel-fotografo` and `a-ganancias` at 390 and 1440 px in `.agents/tasks/archive/payments-signing/screenshots/`.
- **Assumptions:** the web does not know the commission variable: the API returns the current one. The super admin's ledger does not show the phrase «recibes el 100 %» (it speaks to the photographer).
- **Seen in passing:** there was a `next dev` (port 3100) and its API (4100) from a previous session, pointing to the demo database with PostgreSQL turned off; they prevented bringing up the demo (Next does not allow two development servers in the same folder). They were stopped.

### Block B: WhatsApp code with Meta and spending cap (2026-12-17, 08:10 Lima time)

- **Integrated:** [runkay-backend#20](https://github.com/jdanielarenasv/runkay-backend/pull/20) (merge `af2a3052`), [runkay-web#29](https://github.com/jdanielarenasv/runkay-web/pull/29) (merge `17f1dc5`) and [runkay-platform#34](https://github.com/jdanielarenasv/runkay-platform/pull/34) with `@runkay/rules` and the references.
- **What changed:** `meta` adapter (WhatsApp Cloud API, Graph `v27.0`, authentication template with the code in the body and in the «Copiar código» button; format taken from Meta's official documentation on December 17, with the links in `meta-one-time-code-sender.ts`). Cap `RUNKAY_PHONE_CODE_DAILY_LIMIT` (300) with an atomic reservation in `provider_usage` (new, non-destructive migration); on reaching it, 429 «Por hoy no podemos enviar más códigos; entra con tu correo o con Google» and one notice per day to each super admin (e-mail and bell). `GET /api/metrics/phone-codes` and the «Servicios que paga Runkay» panel on the super admin's Inicio, with the estimated cost (`RUNKAY_PHONE_CODE_COST_PEN`, 0.10). New rules in `@runkay/rules` (`usage-limits.ts`) with their tests. Owner's steps in `docs/operations/deployment.md`, «WhatsApp con Meta (pasos del dueño)».
- **Verification:** `npm run verify` 14/14 (rules 191, backend 378, web 260, mobile 574), stories 860/860, e2e 69/69 on a throwaway database, `db:check` with no differences, demo script 11/11 after `npm run demo -- --reset`. Screenshots `b-costos-admin` (and its detail) and `b-login` at 390 and 1440 px in `.agents/tasks/archive/payments-signing/screenshots/`. `/code-review`: one finding in the block, fixed (the free `log` adapter counted toward the cap and the cost; now it does not count). The other findings belonged to block C's screenshot reader, still unpublished, and are fixed in that block.
- **Assumptions:** the cap counts every send that costs money (`meta` and `webhook`), not only WhatsApp; the `log` adapter does not count. The notice on reaching the cap links to Inicio. The cost is an estimate with the configured rate, not Meta's invoice.
- **Owner's pending items:** everything about Meta (verified company, number, approved template, token, payment method and variables). Meanwhile, production still has no phone channel («Pronto podrás entrar con tu celular»).

### Block C: Yape with QR and screenshot reading (2026-12-17, 09:20 Lima time)

- **Integrated:** [runkay-backend#21](https://github.com/jdanielarenasv/runkay-backend/pull/21) (merge `2df5fb44`), [runkay-web#30](https://github.com/jdanielarenasv/runkay-web/pull/30) (merge `6a70750`) and [runkay-platform#35](https://github.com/jdanielarenasv/runkay-platform/pull/35) (merge `825fe5a`) with `@runkay/rules`, the lockfile, the documentation and the references.
- **What changed:** Yape QR in the organizer's and the photographer's profile (PNG or JPG up to 2 MB, re-encoded with `sharp` without EXIF, stored only if `jsqr` finds a QR). Only whoever has a pending payment with that organizer sees it. Payment step with the exact amount, the QR with «Descargar QR», the number with «Copiar», the holder and the three steps. Background screenshot reading with tesseract.js (`RUNKAY_PAYMENT_PROOF_READER`, `tesseract` by default or `none`), with no providers or downloads. Result Coincide, Revisar (with reasons) or No se pudo leer, with rules in `@runkay/rules`. The organizer's review shows the security code in large type and asks for «Ya lo comprobé en mi Yape» if it does not match. Screenshot metrics. Migration `AddYapePayments1795591000000`, only adds. The text read is neither stored nor sent to the logs.
- **Verification:** `npm run verify` 14/14 (rules 212, backend 408, web 261, mobile 574), stories 868/868, e2e 72/72 on a throwaway database, `db:check` with no differences. The backend's Docker image was built and read a synthetic screenshot inside the production container. Demo script 11/11 after `npm run demo -- --reset`, before and after the last adjustments. `/code-review`: two findings, fixed with their tests. A screenshot that failed (for example, with storage down) stopped the reading of all the following ones. With `RUNKAY_PAYMENT_PROOF_WORKER_INTERVAL_MS=0`, screenshots stayed «Leyendo la captura…» forever; now the interval is not turned off outside the tests, and `none` exists to avoid reading. In the browser a hydration mismatch appeared (the time read was formatted with `Intl`, which puts different spaces in Node and in Chrome); it was fixed with a custom format and its test.
- **Screenshots** (in `.agents/tasks/archive/payments-signing/screenshots/`, at 390 and 1440 px, with detail): `c-pago-yape` (payment step with QR), `c-perfil-qr` (QR in the profile), `c-revision` (reading «Coincide» with the security code), `c-revision-ilegible` (could not be read, with «Ya lo comprobé en mi Yape»), `c-metricas` and `c-lucia-enviada`. All with a synthetic QR and screenshot.
- **Assumptions:** the QR is not interpreted (Yape reads it when scanning): it is enough that there is a readable code. The recipient is compared with the profile's holder, tolerating cut-off names such as «Corre Peru Eve*». Rejected orders are not read until they upload another screenshot. «Coincide» confirms nothing: the organizer always confirms, one at a time. Mobile does not show the QR or the reading (out of scope), but accepts the new fields.
- **Seen in passing:** entities' `createdAt` is `timestamp without time zone`. With Node in Lima time it is read shifted by 5 hours; in production (UTC) it does not happen. The reading avoids it with `AT TIME ZONE current_setting('TimeZone')`. Noted in case another calculation compares those dates locally.
- **Owner's pending items:** if calibration with real screenshots is needed, leave them in `pagos-dev/` (local only, outside Git). The lawyer's review of the use of screenshots.

### Block D: electronic document signing (2026-12-17, 10:25 Lima time)

- **Integrated:** [runkay-backend#22](https://github.com/jdanielarenasv/runkay-backend/pull/22) (merge `3f2cdeb9`), [runkay-web#31](https://github.com/jdanielarenasv/runkay-web/pull/31) (merge `9e1833a`) and [runkay-platform#36](https://github.com/jdanielarenasv/runkay-platform/pull/36) (merge `34dc1ec`) with `@runkay/rules`, the lockfile, the documentation and the references.
- **What changed:** the organizer uploads documents to sign at `/dashboard/eventos/{id}/documentos` (PDF up to 10 MB, checked and with pages counted with pdf-lib, SHA-256 fingerprint). They choose who signs: each adult, the guardian of each minor or both. A document without signatures is corrected or removed; with signatures, it only accepts new versions, which may ask for signing again. They see the status of each registrant, download each signed one and all of them in a ZIP (built while it is being sent). The athlete signs in «Firma los documentos» (`/dashboard/inscripciones/firmar`): reached from the registration wizard, before paying, or from «Mis inscripciones». They see the PDF in the page with pdf.js (worker served by the web), tick «Leí el documento completo» and choose on whose behalf they sign («Firmo como apoderado de…»). They sign with a finger or by typing their name and confirm with a 6-digit code by e-mail (WhatsApp only without e-mail, with block B's daily cap). The «Hoja de firmas» carries the evidence; the `document_signatures` table only appends rows. `/verificar/<código>` shows only the initials. «Falta firmar» appears in registrants, «Mis inscripciones» and kit pickup (it warns, does not block). Migration `CreateEventDocuments1795592000000` (only creates). Legal draft in `docs/legal/signed-documents.md`, pending review.
- **Verification:** `npm run verify` 14/14 (rules 217, backend 438, web 261, mobile 574), stories 883/883, e2e 74/74 on a throwaway database, `db:check` with no differences. Browser test at 390 px of the whole signing step (`runkay-web/tests/firma-documentos.spec.ts`, on the demo): the organizer uploads a synthetic PDF, Lucía reads it, signs with a finger and confirms with the code from her e-mail, and the verification shows «L. Q. M.». Then, `npm run demo -- --reset` and script 11/11. `/code-review`: five important findings, all fixed and with their tests:
    - A transferred registration showed the new participant the previous one's signature.
    - The public verification counted all visitors as the web server's IP; now the web forwards each visitor's IP and, if the API does not answer, asks to retry in a minute.
    - The ZIP loaded all the PDFs in memory; now it streams, with a 422 if it would exceed 4 GB.
    - Signing spent the code before checking the original and could leave half-done signatures; now the original is checked first, everything is sealed before saving, and the evidence is saved together only if the version did not change.
    - Signing for only one party closed the form for the other people.

    In the browser review, the PDF stretched when moving to desktop; now each page is drawn with a maximum width and does not stretch.

- **Screenshots** (in `.agents/tasks/archive/payments-signing/screenshots/`): at 390 and 1440 px, `d-organizador` (documents with signed and pending), `d-inscritos` and `d-kits` («Falta firmar»), `d-mis-inscripciones` (signed documents), `d-firmar` (the signing step) and `d-verificar` (valid) and `d-verificar-invalido`. At 390 only, of the whole step: `d-organizador-documentos`, `d-firma-documento`, `d-firma-lista` and `d-firmado`. All with a synthetic PDF.
- **Assumptions:**
    - The signing step goes after creating the order and before paying, but the API does not block payment: the kit pickup warns if a signature is missing.
    - The signature is tied to the registration and to the participant's profile.
    - An adult registered by someone else signs from their own account; whoever registered them cannot sign for them.
    - One active guardian per minor is enough.
    - `LEGAL_VERSION` was not raised: the texts in force did not change, and raising it would force the demo accounts to accept again.
    - The drawn signature is sent at 600 × 200 (up to 60 KB) because of the 100 KB limit of the JSON body.
    - The e-mail copy is a 7-day link, never the attached PDF.
    - The verification allows 30 queries per minute per IP.
    - The demo seed has no documents, so the script does not change; the signing test adds one and then the demo is reset.
- **Owner's pending items:** that the lawyer reviews `docs/legal/signed-documents.md`: the evidence under Law 27269 and the Civil Code, and the retention period (today nothing is deleted; proposal: 2 or 10 years after the event).

### Block E: photos by Yape directly to the photographer (2026-12-17, 11:40 Lima time)

- **Integrated:** [runkay-backend#23](https://github.com/jdanielarenasv/runkay-backend/pull/23) (merge `2678092d`), [runkay-web#32](https://github.com/jdanielarenasv/runkay-web/pull/32) (merge `9a4e9cc`) and [runkay-platform#37](https://github.com/jdanielarenasv/runkay-platform/pull/37) (merge `67b4485`) with `@runkay/rules`, the documentation and the references.
- **What changed:** `yape-direct` adapter, which in production is the only one: a photographer with a Yape number or QR sells their photos without commission and without Runkay touching the money. The buyer sees at `/pedidos/{id}` the exact amount, the photographer's QR and number, and uploads the screenshot with the same components as the registrations. The API reads it with the same reader from C3, moved to `shared/` and now with two queues, registrations and photos. The photographer confirms or rejects with a reason in «Pedidos» (`/dashboard/pedidos-fotos`), with the same review from C4 (`PaymentProofReview`, extracted from `OrderReviewPanel`). On confirming, the order is paid, downloads are enabled and the ledger records the sale with commission 0. A photographer without Yape does not sell: their album says «Pronto podrás comprar estas fotos». `simulated` stays only outside production, for photographers without Yape, so the demo stays the same. Migration `AddPhotoYapePayments1795593000000`, which only adds.
- **Verification:** `npm run verify` 14/14 (rules 220, backend 442, web 261, mobile 574), stories 892/892, e2e 76/76 on a throwaway database, `db:check` with no differences. Browser test of the whole flow on the demo (`runkay-web/tests/fotos-yape.spec.ts`); then, `npm run demo -- --reset` and script 11/11. `/code-review`: two important findings, fixed with their tests:
    - The Yape-direct sale added to the balance to pay out and the photographer could be paid twice. Now it is `paidDirect`, which counts as a sale and is not paid out.
    - If the photographer removed their Yape, the buyer could no longer upload the screenshot. Now they can still upload it.

    In the browser review, the album that is not for sale still showed prices; it no longer does. The new e2e test failed with the machine under load because Jest cuts off at 5 s; now it has 60 s.

- **Screenshots** (in `.agents/tasks/archive/payments-signing/screenshots/`, at 390 and 1440 px), of the whole flow on the demo:
    - `e-comprador-paga-con-yape`: the amount, the number and the upload;
    - `e-comprador-captura-enviada`;
    - `e-fotografo-pedidos`: the review with «Ya lo comprobé en mi Yape»;
    - `e-comprador-fotos-listas`;
    - `e-fotografo-ganancias`: «Cobrado por Yape», with balance to pay out at 0;
    - `e-album-sin-yape`: the notice «Pronto podrás comprar estas fotos», taken from Storybook because the demo runs with simulated payments.
- **Assumptions:**
    - A photographer «has Yape» if they registered the number or the QR.
    - The commission for direct Yape is always 0, even if `RUNKAY_PHOTO_COMMISSION_PERCENT` says otherwise: Runkay does not charge for what does not pass through it.
    - The sale counts in the photographer's net, but it is `paidDirect` and does not add to the balance to pay out.
    - The photographer gets no e-mail or bell notice when a screenshot arrives: they see it in «Pedidos».
    - The super admin cannot mark a Yape order as paid.
    - The repeated operation is searched among the same photographer's orders. The same image is searched in registrations and in photos.
    - If the photographer removes their Yape after the order, the buyer can still upload the screenshot of what they already paid.
- **Owner's pending items:** nothing new. The lawyer's review of the use of screenshots (block C) also covers those of photos.

### Block F: spending cap for the selfie search (2026-12-17, 11:54 Lima time)

- **Integrated:** [runkay-backend#24](https://github.com/jdanielarenasv/runkay-backend/pull/24) (merge `a3c822a1`), [runkay-web#33](https://github.com/jdanielarenasv/runkay-web/pull/33) (merge `2cb4f10`) and [runkay-platform#38](https://github.com/jdanielarenasv/runkay-platform/pull/38) with `@runkay/rules`, the documentation, the variables and the references.
- **What changed:** `RUNKAY_FACE_MONTHLY_IMAGE_LIMIT` (5000 per Lima month) and `RUNKAY_FACE_COST_USD` (US$ 0.001), with their rule and tests in `usage-limits.ts`. `FaceImageQuota` counts each image in `provider_usage` (service `face_image`) before calling Rekognition, with the same atomic reservation as the WhatsApp code. Photo analysis takes only those that fit and reserves exactly those; if the reservation fails, it returns them to the queue without spending attempts. The search reserves one image and returns it if it does not reach the service. At the cap:
    - albums are still published and the search by bib does not change;
    - the gallery stops offering the selfie and the API answers «La búsqueda por selfie no está disponible por ahora; busca por tu número de dorsal»;
    - new photos stay queued and are analyzed the following month;
    - the photographer sees their selfie «En pausa» in the album, with the reason.

    Each super admin receives an e-mail and a bell notice at 80 % and at 100 %, once per month each. On Inicio they see the images of the month with the cap and the estimated cost, marked as an estimate (`GET /api/metrics/face-images`, `ProviderCostsPanel`). No migration: the table already existed. In `docs/operations/deployment.md`, the «Amazon Rekognition (pasos del dueño)» section with the account, the credits, the region, the user with minimal permissions (IAM policy included), the budget alert and the variables. The Rekognition variables and the consent did not change.

- **Verification:** `npm run verify` 14/14 (rules 225, backend 446, web 261, mobile 574), stories 894/894, e2e 77/77 on a throwaway database, `db:check` with no differences and `docker compose config --quiet`. Then, `npm run demo -- --reset` and script 11/11. `/code-review` found several findings, all fixed and covered by tests:
    - The reservation was made before taking the photos and could trigger extra notices. Now it reserves what it took.
    - Two simultaneous reservations could skip a threshold. Now the reservation returns the total.
    - A reservation was lost if something failed afterward. Now it is returned.
    - The photographer still saw «Activa». Now they see «En pausa».
    - The gallery queried the cap even if no album had the selfie. Now only if one has it turned on.
    - The e2e test could not be repeated. Now it can.
    - The rate could come out with an exponent. Now it is written with its decimals.
- **Screenshots** (in `.agents/tasks/archive/payments-signing/screenshots/`, at 390 and 1440 px):
    - `f-panel-costos` (and its `-detalle`): the super admin's Inicio on the demo, with the codes, the selfie images, the cap and the estimated cost;
    - `f-panel-costos-tope`: the card on reaching the cap;
    - `f-fotografo-selfie-en-pausa`: the photographer's album with the selfie «En pausa» and the reason;
    - `f-selfie-no-disponible`: what someone searching sees at the cap.

    The last three were taken from Storybook, because on the demo the cap is not reached.

- **Assumptions:**
    - Analyzed photos and searches share a single counter, as point F says.
    - The month is the Lima calendar month. The cap is for all of Runkay, not per album or per photographer.
    - In the demo and in development the `filename` adapter also counts, so the cap can be tested without AWS.
    - A photo the service could not analyze does not count. A search that finds no one does count, because Rekognition charges for it anyway.
    - At the cap, the notice when searching is the same as when the selfie is not configured.
- **Owner's pending items:** the AWS account, the credits, the region and the budget alert, following [the new deployment section](../../../../docs/operations/deployment.md#amazon-rekognition-owner-steps). The lawyer's review of the selfie search (biometric data and international transfer) is still pending from before.
