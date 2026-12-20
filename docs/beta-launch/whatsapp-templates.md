# WhatsApp notice templates (Meta)

These are the six **utility** templates Runkay sends as WhatsApp notices (beta-launch block G). On 2026-12-18 the agent submitted them, with the sign-in code template `minka_codigo` (authentication, «Copiar código», 10 minutes), through the Graph API to the beta's WhatsApp account. To submit them again by hand, follow the steps below.

## Rename to Runkay (2026-12-20)

The product is now called **Runkay** (formerly Minka), so the bodies below say «Runkay», including the closing line «Gracias, el equipo de Runkay.».

- **Meta must approve the new texts again.** The six templates approved on 2026-12-18 still say «Minka». Edit each one in WhatsApp Manager (same name, same category, same variables and examples) and paste the new body; Meta reviews an edited template again. Meta limits how often an approved template can be edited, so edit each one once, with the final text.
- **The code keeps the approved names** (`minka_registration_received`, `minka_payment_confirmed`, `minka_payment_rejected`, `minka_documents_pending`, `minka_event_reminder`, `minka_photos_ready` and `minka_codigo`). Names are internal and changing them would mean new templates and a code change. Until Meta approves the edited bodies, people keep receiving the approved «Minka» text.
- `minka_codigo` is an **authentication** template: Meta writes its body («<código> es tu código de verificación…»), so it has no product name to change.

## Internal rename: `runkay_*` copies (2026-12-20)

The internal rename removes «minka» from names too, but an approved template cannot be renamed. So:

- **Create seven new templates** with the same category, language, body, variables and examples as below, named `runkay_registration_received`, `runkay_payment_confirmed`, `runkay_payment_rejected`, `runkay_documents_pending`, `runkay_event_reminder`, `runkay_photos_ready` (utility) and `runkay_codigo` (authentication, «Copiar código», 10 minutes, like `minka_codigo`). Use the «Runkay» bodies of this file.
  - **Submitted on 2026-12-20** through the Graph API, copied from the approved `minka_*` templates with «Minka» replaced by «Runkay». Meta's automatic check rejected `runkay_payment_confirmed` as `INCORRECT_CATEGORY` twice, so it was resubmitted with this body, same variables in the same order: «Hola {{1}}, {{2}} confirmó tu pago de inscripción para {{3}}. Detalle de tu inscripción: {{4}}» plus the fixed closing line. The other six use the bodies below unchanged.
- **The code reads the names from configuration:** the six notices use `RUNKAY_WHATSAPP_NOTICE_TEMPLATE_PREFIX` (`<prefix>_<kind>`, default `minka`) and the sign-in code uses `RUNKAY_META_WA_TEMPLATE` (the beta has `minka_codigo`). Once Meta approves all seven, set `RUNKAY_WHATSAPP_NOTICE_TEMPLATE_PREFIX=runkay` and `RUNKAY_META_WA_TEMPLATE=runkay_codigo` on the API: no code change.
- **Keep the `minka_*` templates** until then (they are what the beta sends today); delete them in WhatsApp Manager only after the switch, if at all.
- The headings below keep the `minka_*` names that are approved and in use; for each copy replace `minka_` with `runkay_`.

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

- **Name:** `minka_registration_received`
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

- **Name:** `minka_payment_confirmed`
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

- **Name:** `minka_payment_rejected`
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

- **Name:** `minka_documents_pending`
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

- **Name:** `minka_event_reminder`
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

- **Name:** `minka_photos_ready`
- **When:** an album of an event you ran is published. **To:** adults only, by their own confirmed registration. Never about minors.
- **Body:**

  > Hola {{1}}, ya están las fotos de {{2}}. Búscalas con tu número de dorsal en Runkay: {{3}}
  >
  > Gracias, el equipo de Runkay.

- **Examples:**
  1. `Lucía`
  2. `Evento de demostración`
  3. `https://beta.example.com/eventos/evento-de-demostracion/fotos`
