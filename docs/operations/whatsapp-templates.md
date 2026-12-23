# WhatsApp notice templates (Meta)

These are the six **utility** templates Runkay sends as WhatsApp notices (beta-launch block G). On 2026-12-18 the agent submitted them, with the sign-in code template (authentication, «Copiar código», 10 minutes), through the Graph API to the beta's WhatsApp account. To submit them again by hand, follow the steps below. A seventh, **marketing** template for the new event alerts (section 7, 2026-12-22) waits for the owner to submit it.

## Rename to Runkay (2026-12-20)

The product is now called **Runkay**, so the bodies below say «Runkay», including the closing line «Gracias, el equipo de Runkay.».

- **Meta must approve new templates.** The templates approved on 2026-12-18 carry the product's previous name in their names and bodies, and an approved template cannot be renamed. So the beta moves to new `runkay_*` templates (next section).
- `runkay_codigo` is an **authentication** template: Meta writes its body («<código> es tu código de verificación…»), so it has no product name.

## Template names: `runkay_*` (2026-12-20)

- **Seven templates** with the category, language, body, variables and examples below: `runkay_registration_received`, `runkay_payment_confirmed`, `runkay_payment_rejected`, `runkay_documents_pending`, `runkay_event_reminder`, `runkay_photos_ready` (utility) and `runkay_codigo` (authentication, «Copiar código», 10 minutes).
    - **Submitted on 2026-12-20** through the Graph API, copied from the approved templates with the product name replaced by «Runkay». Meta's automatic check rejected `runkay_payment_confirmed` as `INCORRECT_CATEGORY` twice, so it was resubmitted with this body, same variables in the same order: «Hola {{1}}, {{2}} confirmó tu pago de inscripción para {{3}}. Detalle de tu inscripción: {{4}}» plus the fixed closing line. The other six use the bodies below unchanged.
- **The code reads the names from configuration:** the six notices use `RUNKAY_WHATSAPP_NOTICE_TEMPLATE_PREFIX` (`<prefix>_<kind>`, default `runkay`) and the sign-in code uses `RUNKAY_META_WA_TEMPLATE` (default `runkay_codigo`). Until Meta approves the `runkay_*` templates, the owner's local `.env.beta` sets `RUNKAY_WHATSAPP_NOTICE_TEMPLATE_PREFIX` and `RUNKAY_META_WA_TEMPLATE` to the names of the templates Meta already approved, and `scripts/beta/api-env.py` passes both to the server. Once Meta approves, remove both lines from `.env.beta` and redeploy the API: no code change.
- **Keep the templates Meta already approved** until then (they are what the beta sends today); delete them in WhatsApp Manager only after the switch, if at all.

How to submit each one:

1. Open [WhatsApp Manager → Message templates](https://business.facebook.com/wa/manage/message-templates/) and choose the WhatsApp Business account of the product (created as Runkay; its display name can be changed to Runkay in WhatsApp Manager, which Meta also reviews).
2. Click **Create template**, pick **Utility**, and copy the **name** below exactly. The API sends it by name.
3. **Language:** Spanish (`es`).
4. Paste the **body**. Each `{{n}}` is a variable: add the **example** shown for it, which Meta requires.
5. Leave the header, footer and buttons empty, then **Submit**. Approval usually takes minutes to a few hours.

Every body ends with the fixed line «Gracias, el equipo de Runkay.»: Meta refuses a template that starts or ends with a variable.

Rules the texts follow, so Meta keeps them as utility (not marketing):

- they only talk about something the person did or is taking part in;
- no offers, discounts or invitations to other events;
- no data about minors: the photos notice goes only to adults, about their own registration.

The variables must keep this order. The backend fills them in this order, and a template whose variables differ from it is rejected by Meta when sent.

## 1. Registration received, how to pay

- **Name:** `runkay_registration_received`
- **When:** an order with a price is created and the organizer has a Yape. **To:** the account that paid.
- **Body:**

    > Hola {{1}}, recibimos tu inscripción a {{2}}. Para confirmarla, paga S/ {{3}} con Yape y sube la captura en Runkay: {{4}}
    >
    > Gracias, el equipo de Runkay.

- **Examples:**
    1. `Lucía`
    2. `Evento de demostración`
    3. `60.00`
    4. `https://beta.example.com/mis-inscripciones`

## 2. Payment confirmed, kit QR ready

- **Name:** `runkay_payment_confirmed`
- **When:** the organizer confirms the payment. **To:** the account that paid.
- **Body:**

    > Hola {{1}}, {{2}} confirmó tu pago para {{3}}. Tu QR para recoger el kit ya está en Runkay: {{4}}
    >
    > Gracias, el equipo de Runkay.

- **Examples:**
    1. `Lucía`
    2. `Organizador de demostración`
    3. `Evento de demostración`
    4. `https://beta.example.com/mis-inscripciones`

## 3. Payment rejected, with reason

- **Name:** `runkay_payment_rejected`
- **When:** the organizer rejects the payment. **To:** the account that paid.
- **Body:**

    > Hola {{1}}, {{2}} no pudo confirmar tu pago para {{3}}. Motivo: {{4}}. Puedes subir una nueva captura en Runkay: {{5}}
    >
    > Gracias, el equipo de Runkay.

- **Examples:**
    1. `Lucía`
    2. `Organizador de demostración`
    3. `Evento de demostración`
    4. `el monto no coincide`
    5. `https://beta.example.com/mis-inscripciones`

## 4. Documents pending

- **Name:** `runkay_documents_pending`
- **When:** 3 days before the event, if signatures are missing on a paid or in-review order. **To:** whoever has to sign (the adult participant with an account, or the guardian of a minor).
- **Body:**

    > Hola {{1}}, faltan firmas en los documentos de {{2}}, que es el {{3}}. Fírmalos en Runkay antes del evento: {{4}}
    >
    > Gracias, el equipo de Runkay.

- **Examples:**
    1. `Martín`
    2. `Evento de demostración`
    3. `domingo 17 de enero`
    4. `https://beta.example.com/mis-inscripciones`

## 5. Event reminder with kit pickup

- **Name:** `runkay_event_reminder`
- **When:** the day before the event (not on the same day: the text says «mañana»). **To:** the account that paid, and the accounts that claimed or received a spot.
- **Body:**

    > Hola {{1}}, mañana es {{2}}. Entrega de kits: {{3}}. Lleva tu QR desde Runkay: {{4}}
    >
    > Gracias, el equipo de Runkay.

- **Examples:**
    1. `Lucía`
    2. `Evento de demostración`
    3. `sábado de 9:00 a 18:00 en el punto de partida`
    4. `https://beta.example.com/mis-inscripciones`

When the organizer did not write kit pickup details, `{{3}}` reads «revisa los detalles en la página del evento».

## 6. Your photos are ready

- **Name:** `runkay_photos_ready`
- **When:** an album of an event you ran is published. **To:** adults only, by their own confirmed registration. Never about minors.
- **Body:**

    > Hola {{1}}, ya están las fotos de {{2}}. Búscalas con tu número de dorsal en Runkay: {{3}}
    >
    > Gracias, el equipo de Runkay.

- **Examples:**
    1. `Lucía`
    2. `Evento de demostración`
    3. `https://beta.example.com/eventos/evento-de-demostracion/fotos`

## 7. New event alert (Marketing, web redesign lane I, 2026-12-22)

- **Name:** `runkay_new_event` (with the same prefix rule: `<RUNKAY_WHATSAPP_NOTICE_TEMPLATE_PREFIX>_new_event`).
- **Category:** **Marketing**, not utility: it tells the person about an event they are not part of yet, which Meta does not accept as utility (see the rules above). Meta charges marketing conversations at a higher rate than utility ones.
- **When:** an organizer or a super administrator publishes an event that has not started (created published, or a draft published). Importing events with a script does not alert anyone. **To:** active adult athlete accounts that turned on «Avisos de nuevos eventos» in «Mi cuenta» with the alerts consent (`EVENT_ALERT_CONSENT_VERSION`, separate from the notices' consent), follow the event's discipline, and chose its region or none (all of Peru), with a phone on their profile. Once per account and event: publishing again sends nothing.
- **Sent only while `RUNKAY_EVENT_ALERTS_WHATSAPP=on`** (off by default). While it is off, the same accounts get the alert in the bell only, and alerts already queued are skipped. Alerts go after the other notices and use at most half of the daily cap (`RUNKAY_WHATSAPP_NOTICE_DAILY_LIMIT`); the rest wait for the next Lima day.
- **Body:**

    > Hola {{1}}, se publicó {{2}}: el {{3}} en {{4}}. Mira los detalles en Runkay: {{5}}
    >
    > Puedes desactivar estos avisos en tu cuenta de Runkay. Gracias, el equipo de Runkay.

- **Examples:**
    1. `Lucía`
    2. `Trail Valle Sagrado`
    3. `sábado 9 de enero`
    4. `Pisac, Cusco`
    5. `https://runkay.com/eventos/3f1c2a9e-0000-4000-8000-000000000000`

`{{4}}` is the event's place and city; «por confirmar» when the event has neither.

## 8. We found photos of you (2026-12-23)

- **Name:** `runkay_photos_matched` (with the same prefix rule). **Category:** utility. **Not submitted to Meta yet:** until it is approved, keep `matchNotices` off outside development.
- **When:** the photographer turns on «Avisar por WhatsApp a los deportistas» in a public album and presses «Enviar avisos». With it on, publishing the album does not send `runkay_photos_ready`. **To:** adults only, by their own confirmed registration, whose bib is confirmed in a photo and who accepted the notices. Once per account and event, and once more at most if there are new photos.
- **Body:**

    > Hola {{1}}, encontramos {{2}} en {{3}}. Míralas aquí: {{4}}
    >
    > Gracias, el equipo de Runkay.

- **Examples:**
    1. `Lucía`
    2. `3 fotos tuyas`
    3. `Evento de demostración`
    4. `https://beta.example.com/dashboard/pedidos-fotos`
