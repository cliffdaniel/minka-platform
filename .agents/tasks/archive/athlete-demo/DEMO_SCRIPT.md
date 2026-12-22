# Athlete demo script (Saturday, December 19, 2026)

Target length: 10 minutes. It is shown on a phone (and repeated quickly on the PC). The accounts and the startup steps are below; the password is not written here: `npm run demo` prints it.

## Before you start

### Start the demo

From the root of `runkay-platform`, with Docker and the Node from `.nvmrc` (`npm ci` already done):

```sh
npm run demo            # usa la base runkay_demo (la crea si falta) y siembra los datos
npm run demo -- --reset # recrea la base y los archivos de la demo: empezar de cero antes de presentar
```

The command starts PostgreSQL (`docker compose up -d postgres`), builds the backend, runs the migrations and the seed, starts the backend (port 4000) and the web (port 3000) listening on `0.0.0.0`, and at the end prints the addresses, the accounts and the password. `Ctrl+C` stops the backend and the web; PostgreSQL keeps running and its volume is not touched. The logs (and the demo e-mails, which are not sent) go to `.demo/backend.log` and `.demo/web.log`.

Without `--reset`, running it again updates profiles and events but keeps what was done in the rehearsal (for example, Carlos's family registration). Before presenting, use `--reset`.

The web runs with `next dev` because the compiled version marks the session cookie as `Secure`, and a phone that opens `http://<IP>` does not store it. The first visit to each page takes a few seconds to compile: the command warms up the pages in the script, but it is best to walk through them once before presenting.

### Open it from the phone

1. The phone and the computer on the **same Wi-Fi network** (without «client isolation», which guest networks often have).
2. The command prints the address for the phone, for example `http://192.168.1.20:3000`. If you have to find the IP by hand:
    - **Linux:** `hostname -I` (the first one of the form `192.168…` or `10…`).
    - **macOS:** `ipconfig getifaddr en0` (Wi-Fi).
    - **Windows:** `ipconfig` → «Adaptador de LAN inalámbrica Wi-Fi» → «Dirección IPv4».
    - If the detected one is not the right one (VPN, several networks): `RUNKAY_DEMO_HOST=192.168.1.20 npm run demo`.
3. The firewall must let ports 3000 (web) and 4000 (API) through: Windows and macOS ask the first time whether to let Node accept connections (answer «Permitir» on private networks); on Linux with `ufw`: `sudo ufw allow 3000,4000/tcp`.
4. If the phone does not load it, first try `http://<IP>:4000/api/health` in its browser: if it does not respond, it is the network or the firewall.

No hosting and no tunnels: showing it outside the local network would need a tunnel (see the log), which is not set up.

### Demo accounts

They all use the **same password**, which the command prints at the end (it is generated once and kept in `.demo/secrets.json`, outside Git; or fixed with `RUNKAY_SEED_PASSWORD`). The data is fictitious.

| Account               | E-mail                         | What it has                                                                                                                                                                                                                                                                                                                                                                |
| --------------------- | ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Athlete               | `lucia.quispe@runkay.test`     | Lucía Quispe, 29, Arequipa, running and swimming. Complete profile with health data (consent in force) and a public passport. Registered and confirmed in the Trail Misti Vertical (bib 08), with a pending payment in the 5K of Corre en Familia, and in the Media Maratón del Sur (past, bib 215, kit delivered). She has two saved events.                              |
| Guardian              | `carlos.mendoza@runkay.test`   | Carlos Mendoza, 42, Lima, cycling. In charge of **Mateo (9)**, **Valeria (15, penicillin allergy with consent)** and **Diego, who has already turned 18** (no account of his own yet). History: Media Maratón del Sur (10K, kit delivered) and Rodada Familiar Costa Verde with Valeria. He is **not** registered in Corre en Familia: the family registers live (step 4). |
| Transfers a spot      | `jorge.deportista@runkay.test` | Jorge Huamán, Cusco. Registered and confirmed in the Caminata Ecológica Sacsayhuamán (free), which allows transferring the spot (step 13).                                                                                                                                                                                                                                 |
| Half-complete profile | `rosa.huaman@runkay.test`      | Rosa Huamán, 52, Cusco, walks and trail. No document, phone or emergency contact, and has not gone through the wizard.                                                                                                                                                                                                                                                     |
| Organizer             | `organizador.demo@runkay.test` | Martín Rojas, «Corre Perú Eventos», with Yape. Organizes the six demo events.                                                                                                                                                                                                                                                                                              |
| Photographer          | `fotografo.demo@runkay.test`   | «Estudio Sur Fotografía», with a published album from the Media Maratón del Sur (demo images, no people) and a paid purchase by Lucía.                                                                                                                                                                                                                                     |
| Super administrator   | `admin@runkay.test`            | Password from `RUNKAY_ADMIN_PASSWORD` (from `.env.runkay-demo` if it exists; otherwise generated in `.demo/secrets.json`). The command prints it.                                                                                                                                                                                                                          |

Events of the demo organizer (dates relative to the day the seed runs):

- **Corre en Familia Lima** (4 days after the demo): 10K (from age 18), 5K (from 14) and **Carrera infantil** (ages 6 to 12, categories «6 a 9 años» and «10 a 12 años»), with a price. Registrations of other people: confirmed with a bib, screenshot under review, payment rejected with a reason, and payment pending.
- **Caminata Ecológica Sacsayhuamán** (free, Cusco): one confirmed (Jorge) and one canceled. It allows transferring the spot until the start.
- **Trail Misti Vertical** (Arequipa): 4 spots with **only one spot free**.
- **Media Maratón del Sur** (past, with official 21K and 10K results and a photo album).
- **Travesía a Nado Mollendo** (past, 1500 m swim with official results): Lucía's first participation.
- **Rodada Familiar Costa Verde** (past, no timing; Valeria has already logged her time, Carlos logs his live).

## Walkthrough

1. **Discover.** Home page → «Eventos» → filter «cerca de mí» and «para mis hijos». Save an event with the star on its card and see it in «Guardados».
2. **Sign up.** Create a new account and go through the 3-step wizard (you, your sports, emergency contact).
3. **Add the children.** «Personas a mi cargo» → add a minor with the guardian's declaration.
4. **Register the family.** Sign in as Carlos → event with a children's race → «Inscribirme» → check «Yo», Mateo and Valeria → each one sees only the categories for their age → prefilled data → guardian's authorization → total.
5. **Pay with Yape.** In «Mis inscripciones», see the exact amount, the organizer's Yape (with «Copiar») and the three steps, and upload the screenshot (the operation number is optional: it is read from the screenshot): the order becomes «Pago en revisión».
6. **The organizer confirms.** Sign in as the organizer → event → Inscritos → «Órdenes y pagos por Yape»: it shows what was read from the screenshot («Coincide», «Revisar» with the reasons, or «No se pudo leer») and, if it was read, the security code. «Ver captura» → check «Ya lo comprobé en mi Yape» when the reading did not give «Coincide» → «Confirmar pago» (or «Rechazar» with a reason).
7. **My registrations.** Go back as Carlos → see the three confirmed, the QR for the kit (and its code below it) and «Agregar al calendario». «Cancelar inscripción» opens the confirmation with the event's refund policy; in the rehearsal, «Volver» (canceling frees the spot and cannot be undone). The bell in the top bar shows «Pago confirmado» and, a few seconds later, «Corre en Familia Lima es en N días» (the same reminder goes out by e-mail to Carlos: it can be seen in `.demo/backend.log`); «Marcar todo como leído».
8. **Kit pickup and bibs.** As the organizer: event → Inscritos → «Kits y dorsales». Scan with the camera the QR that Carlos sees in «Mis inscripciones» (or type the code shown below it) → card with name, category, size and bib → «Entregado a» (empty if the same person picks it up) → «Marcar kit entregado». Then «Numerar dorsales» for the children's race starting at 500; or «Descargar inscritos (CSV)», type Valeria's bib (for example 314) in the «Dorsal» column and upload it in «Cargar dorsales desde un CSV». Carlos sees Mateo's and Valeria's bibs in «Mis inscripciones». For Lucía, a past event with a bib shows «Buscar mis fotos».
9. **After the event.** As Lucía, in «Mis inscripciones», the Media Maratón del Sur shows «Tiempo oficial 1:45:10 · puesto 3» with the «Oficial» badge → «Ver resultados»: the public page by category, with those who are not on Runkay shown by initials. As Carlos, the Rodada Familiar Costa Verde (no timing) → «Registrar mi tiempo» next to his Ruta 40K → time (for example `2:05:40`) and Strava link → it stays «No oficial». «Ver resultados» shows the community ranking separately, with the warning that it is not an official position, and Valeria (15) by initials. The organizer uploads and corrects the official ones in Inscritos → «Resultados» (CSV by category, «Por vincular» and hiding a false time).
10. **Passport.** As Lucía, «Pasaporte»: achievements («Primera media maratón» and «Mejor marca personal» earned; «Tres disciplinas» with its progress), best times with their source, history (Travesía a Nado Mollendo and Media Maratón del Sur) and the two photos she bought, where her bib appears (demo images). The green notice shows that it is public by her choice: open the `/deportistas/…` link in another tab, without a session, and see that there is no bib, photos or contact data. As Carlos, «Pasaporte» → «Pasaporte de Valeria»: the ride with her «No oficial» time and the notice that only her guardians can see it.
11. **Privacy.** As the organizer, in Inscritos, «Emergencia» next to Valeria: the health data only appears there (every lookup is logged); it is not in the list or in the CSV.
12. **Another adult and turning 18.** As Carlos, in «Corre en Familia Lima» → «Inscribirme» → «Otra persona (adulta)»: a friend's name, document, date of birth, phone and e-mail (if the date gives under 18, it offers to add her as a minor in his care). Fill in her sex and emergency contact in «Datos», choose 10K and confirm: the notice says we sent her a link. The e-mail with the `/reclamar?token=…` link is in `.demo/backend.log` (search for «te inscribió en Runkay»). Open it in another private window → «Crear mi cuenta» with that e-mail → «Tener mi perfil en mi cuenta»: in her «Mis inscripciones» she sees the registration («Te inscribió Carlos Mendoza») without the payment. Carlos now sees only her name, the category and the status, with «Tiene su cuenta». In «Mi perfil», Diego appears with «Ya cumplió 18» → «Ver ficha» → «Su propia cuenta» → his e-mail → «Enviar invitación».

13. **Transfer the spot.** As Jorge, «Inscripciones» → Caminata Ecológica Sacsayhuamán → «Ceder mi cupo»: the dialog explains that the other person accepts it from their account, with their profile complete, and that the payment does not change. Type `lucia.quispe@runkay.test` → «Enviar el enlace»: the card says who it was offered to and until when, with «Anular el ofrecimiento». The `/ceder-cupo?token=…` link is in `.demo/backend.log` (search for «te cede su cupo»). As Lucía, open it → accept the terms → «Aceptar el cupo»: in her «Mis inscripciones» the walk appears («Te cedieron este cupo») with her own QR. Jorge now sees it as «Cupo cedido», without the kit code.

## Automated test of the script

`runkay-web/tests/demo-deportista.spec.ts` walks through steps 1 to 12 on a 390×844 phone and saves the screenshots at 390 and 1440 px in `.agents/tasks/archive/athlete-demo/screenshots/`. With the demo freshly started (`npm run demo -- --reset`, because it registers Carlos's family), from `runkay-web`:

```sh
RUNKAY_DEMO=1 RUNKAY_WEB_URL=http://127.0.0.1:3000 npx playwright test demo-deportista
```

Afterwards, run `npm run demo -- --reset` again to leave the database ready to present.

## If something fails live

- Restart with `npm run demo` (it seeds the data again; `npm run demo -- --reset` leaves the database as freshly seeded).
- Keep the screenshots in `.agents/tasks/archive/athlete-demo/screenshots/` as a backup.
