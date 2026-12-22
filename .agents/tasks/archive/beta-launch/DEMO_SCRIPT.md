# Beta demo script

About 15 minutes, on a phone (390 px wide) and repeated quickly on a laptop. Headings are in English; clicks and on-screen texts are in Spanish, as the app shows them. Every person in the demo accounts is fictional. Only the Perú Trail Series organizer and its four 2026 events are real.

## Before you start

- **Beta URL:** `https://runkay.com` (`BETA_WEB_URL` in `.env.beta`). Public since 2026-12-22: no code, with the beta banner on every page. If the gate is ever turned back on (`RUNKAY_BETA_GATE` removed on Vercel), the first visit asks for the **«Código de acceso»** (`RUNKAY_BETA_ACCESS_CODE`), each browser keeps it for 30 days, and it is shared only with demo guests.
- **Accounts:** the emails are the `BETA_*_EMAIL` values in `.env.beta`; the password of every demo account is `BETA_DEMO_PASSWORD`. The super administrator signs in with `BETA_ADMIN_EMAIL` and `RUNKAY_ADMIN_PASSWORD`. Nothing here repeats them.
- **First sign-in of each account:** the app asks to accept the terms and privacy policy. Accept them on screen: the seed never accepts them for anyone.
- **Do the registrations once.** A person cannot register twice in the same distance. Rehearse on the local demo (`npm run demo`), or rehearse on the beta with the 5K and present with the 10K.
- **Phones and email:** the demo accounts use your Gmail aliases and your verified WhatsApp numbers, so codes and notices arrive on your own devices.
- **WhatsApp notices:** they are off by default. Before the demo, sign in as each athlete and turn on «Recibir avisos por WhatsApp» in «Mi perfil» → «Tus datos», next to the phone. They arrive only after Meta approves the templates in [whatsapp-templates.md](../../../../docs/operations/whatsapp-templates.md), only to the verified test numbers, and within a minute of the action.

| Profile                                              | Account (from `.env.beta`)      | What it has                                                                            |
| ---------------------------------------------------- | ------------------------------- | -------------------------------------------------------------------------------------- |
| Organizer «Perú Trail Series»                        | `BETA_PTS_ORGANIZER_EMAIL`      | Its four 2026 events (past), profile, photos per event                                 |
| Photographer                                         | `BETA_PTS_PHOTOGRAPHER_EMAIL`   | «Fotos oficiales» albums of the imported events, earnings at 0 %                       |
| Organizer «Organizador de demostración»              | `BETA_DEMO_ORGANIZER_EMAIL`     | «Evento de demostración» (upcoming, 2K Kids, 5K, 10K), your test Yape, the demo waiver |
| Adult athlete «Lucía Paredes Ríos»                   | `BETA_DEMO_ATHLETE_EMAIL`       | A complete profile                                                                     |
| Athlete who is also a parent «Martín Salazar Torres» | `BETA_DEMO_PARENT_RUNNER_EMAIL` | His profile and two minors: Mateo (9) and Valeria (12)                                 |
| Parent who does not run «Rosa Chávez Medina»         | `BETA_DEMO_PARENT_EMAIL`        | A minimal profile and two minors: Diego (7) and Camila (11)                            |
| Super administrator                                  | `BETA_ADMIN_EMAIL`              | Platform metrics, WhatsApp and Rekognition use and cost                                |

## 1. Discover (1 minute, signed out, phone)

1. Open the beta URL, type the code, and tap **«Entrar»**. The banner reads «Versión beta de demostración. Los datos pueden cambiar.».
2. **«Eventos»** → the four Perú Trail Series 2026 events, marked as already held. Open **Pachacamac Trail 2026**: the place, the distances, the age limits and «Sobre el evento».
3. **«Fotos»** on the event → «Fotos de Fotografía oficial Perú Trail Series». Each photo has the watermark «Perú Trail Series · Foto: …». Search by bib: type a bib number and the photos with it appear. Selfie search says why it is blocked: the event includes a kids race.

## 2. Adult athlete registers, pays and signs (3 minutes, phone)

1. **«Entrar»** as Lucía. Accept the terms if asked.
2. **«Eventos»** → **Evento de demostración** → **«Inscribirme»**.
3. Wizard: **«Quiénes»** (only «Yo · Lucía Paredes Ríos») → **«Datos»** (already filled from her profile) → **«Modalidad»**: 10K → **«Condiciones»** → **«Resumen»** → **«Confirmar inscripción»**.
4. **«Pago por Yape»**: the number and the QR are your test Yape. Pay S/ 60 from your own phone (or skip the real payment), then upload the screenshot with the operation number.
5. Status: «En revisión». Leave it there for the organizer (section 5).

## 3. Athlete who is also a parent (3 minutes, laptop)

1. **«Entrar»** as Martín. In **«Mi perfil»** the two minors appear under the people in his care.
2. **Evento de demostración** → **«Inscribirme»** → **«Quiénes»**: tick «Yo · Martín Salazar Torres», «Mateo Salazar Vega» and «Valeria Salazar Vega».
3. **«Modalidad»**: 10K for him, 2K Kids for both children (the category comes from their age). **«Condiciones»** asks for the guardian authorization. **«Resumen»** shows one order for three people, S/ 100.
4. Pay with Yape and upload the screenshot.

## 4. Parent who does not run (2 minutes, phone)

1. **«Entrar»** as Rosa. Her profile has only what a guardian needs.
2. **Evento de demostración** → **«Inscribirme»** → **«Quiénes»**: **nobody is preselected**. Tick only «Diego Huamán Chávez» and «Camila Huamán Chávez», never herself.
3. Both go in 2K Kids. Accept the guardian authorization, confirm, and pay S/ 40 with Yape.

## 5. Organizer reviews payments and kits, with the volunteer (3 minutes, laptop and phone)

1. **«Entrar»** as «Organizador de demostración».
2. **«Eventos»** → **Evento de demostración** → **«Inscritos»** → **«Órdenes y pagos por Yape»**: three orders, each with **«Ver captura»**. Confirm each one. A rejection asks for a reason, which reaches the athlete by email and in the bell.
3. **«Documentos»**: «Deslinde de responsabilidad (demostración)», with who signed and who is missing.
4. **«Kits»**: scan or type a participant's kit code. It shows the person and whether signatures are pending.
5. **«Staff del evento»** (in the event's page): the «Voluntaria de demostración» already has access. Sign in as her on the phone (the staff email in `.env.beta`, same demo password): **«Entrega de kits»** → the event → **«Escanear QR con la cámara»** on Lucía's kit QR → **«Marcar kit entregado»**, then **«Deshacer»** within 5 minutes. Back as the organizer, «Kits y dorsales» shows who delivered each kit and the delivery log CSV.
6. Event metrics: registered, confirmed and confirmed income.

## 6. Signing and kit QR (2 minutes, phone)

1. As Lucía: **«Mis inscripciones»** → confirmed, with the kit QR. **«Firmar»** → the waiver → «Firmas como» Lucía → type the name → the code arrives by email → sign. «Documentos firmados» shows the copy and its verification code.
2. As Martín: one signature covers him as participant and his two children as guardian. Three kit QRs, one per person.
3. As Rosa: she signs only as guardian of Diego and Camila. Two kit QRs.
4. **«Pasaporte»** of a minor: the event appears once results exist.

## 7. Photographer (1 minute, laptop)

1. **«Entrar»** as the Perú Trail Series photographer → **«Mis álbumes»** → an album: photo counts, the watermark text («Texto de la marca de agua»), **«Etiquetar dorsales»** and **«Confirmar sugerencias con confianza alta»**.
2. **«Ganancias»**: no sales (decision B6) and 0 % commission.

## 8. Super administrator (1 minute, laptop)

1. **«Entrar»** with `BETA_ADMIN_EMAIL`.
2. **«Inicio»**: platform metrics, WhatsApp notices and codes sent, Rekognition images used this month against the cap, and the estimated cost.

## If something fails

- **«Código de acceso» rejected:** check the code in `.env.beta` (it is case sensitive). Changing it signs every browser out.
- **No email:** check the Gmail account's «Enviados». Gmail sends about 500 a day.
- **No WhatsApp:** the number must be one of the verified test numbers in Meta, and the template must be _Approved_.
- **Event date passed:** the seed never moves the event. Change its date in **«Editar»** as the demo organizer.
