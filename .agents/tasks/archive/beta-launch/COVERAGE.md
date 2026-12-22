# Beta coverage (beta-launch block H)

This report covers every profile and feature from section 1 of [INSTRUCTIONS.md](INSTRUCTIONS.md), as it stands in the code on `main` after blocks A–G. The owner uses it to decide the next run. It reports what exists; it does not build anything.

**Legend:**
- **Works:** built and covered by an automated test or a screenshot.
- **Partial:** built, but it depends on something missing or is limited on purpose.
- **Missing:** not built.

**Evidence:**
- Backend e2e tests are in `runkay-backend/test/`.
- Screenshots are in `.agents/tasks/archive/beta-launch/screenshots/`. That folder is outside Git and holds the 390 px and 1440 px captures taken by `scripts/beta/screenshots.mjs`.

**The beta is web only.** See [Gaps already known](#gaps-already-known) for the mobile app.

## Profiles

| Profile | State | Evidence | Gap |
| --- | --- | --- | --- |
| **Organizer** «Perú Trail Series» (real, block C) | Works | `beta-organizer.e2e-spec.ts`; screenshot `c-organizer` | Its four 2026 events are past, so registration is shown on the demo event (B4). |
| **Demo organizer** «Organizador de demostración» (block F) | Works | `beta-demo.e2e-spec.ts` (sees the three orders, confirms payments, metrics per event) | — |
| **Photographer** «Fotografía oficial Perú Trail Series» (block D) | Works | `photos.e2e-spec.ts`, `beta-demo.e2e-spec.ts`; screenshots `d-*`, `e-album-settings` | Earnings stay at 0 %: imported photos are not for sale (B6). |
| **Adult athlete** (Lucía) | Works | `beta-demo.e2e-spec.ts`: registers for the 10K, Yape proof, confirmed, signs, kit QR | Selfie search works on events with a kids race once the album turns on «Búsqueda por selfie solo para adultos» (2026-12-19). |
| **Athlete who is also a parent** (Martín + 2 minors) | Works | `beta-demo.e2e-spec.ts`: one order for three (S/ 100), three kits, signs for himself and as guardian | Adult-only selfie search; his children's faces are never indexed. |
| **Parent who does not run** (Rosa + 2 minors) | Works | `beta-demo.e2e-spec.ts`: registers only the minors, signs twice as guardian; screenshot `f-parent-registration` (nobody selected by default) | — |
| **Super admin** | Works | `metrics.e2e-spec.ts`, `beta-demo.e2e-spec.ts`; WhatsApp notices usage in `whatsapp-notices.e2e-spec.ts` | The account needs `BETA_ADMIN_EMAIL` and `RUNKAY_ADMIN_PASSWORD` in Render (OWNER_TODO). |

## Features

| Feature | State | Evidence | Gap |
| --- | --- | --- | --- |
| **Photo search by bib** | Partial | `photos.e2e-spec.ts`, `photo-orders.e2e-spec.ts`; import in block D | The code works, but **no photos are loaded yet**: `imports/peru-trail-series/photos/` is empty (OWNER_TODO item 10). |
| **Circuits and standings** (ESC-05, ESC-07) | Works (2026-12-19) | `circuits.e2e-spec.ts`, `circuit-standings.spec.ts`, `beta-demo.e2e-spec.ts` | «Perú Trail Series 2025-2026» is published with its three 2026 stages and no results (real results are not imported, B3), so its standings say «Aún no hay resultados oficiales cargados». The fictional «Circuito de demostración» has numbers. |
| **Photo search by selfie** | Partial | `face-search.e2e-spec.ts`, `adult-selfie.spec.ts` | On events with a kids race the album can turn on «Búsqueda por selfie solo para adultos» (kits-circuits-mobile block C): only faces estimated 21+ are indexed and the selfie must be an adult's. Still needs Rekognition keys (OWNER_TODO item 9) and the lawyer's review (item 21). |
| **Bibs read on photos** | Partial | `photos.e2e-spec.ts`; «Confirmar sugerencias con confianza alta» (block D) | It needs Rekognition keys and the cap decision (OWNER_TODO items 9 and 11). Without them, bibs are typed by hand. |
| **Bibs for registrations** | Works | `kits.e2e-spec.ts` | — |
| **Kit pickup with QR** | Works | `kits.e2e-spec.ts`, `beta-demo.e2e-spec.ts` | The organizer, a super admin or the event's staff can mark kits, scanning the QR with the phone camera in the browser. «Deshacer» for 5 minutes. |
| **Kit pickup staff** (ROL-12, ESC-09) | Works (2026-12-19) | `event-staff.e2e-spec.ts`, `beta-demo.e2e-spec.ts` (the demo volunteer delivers Lucía's kit) | Staff searches by name or bib and never gets the whole list, documents, phones or payments. Access ends 2 days after the event by default. |
| **WhatsApp notices** (six kinds, block G) | Partial | `whatsapp-notices.e2e-spec.ts`: opt-in on and off, daily cap, idempotency, retries, no token or phone in logs, minors excluded | Nothing is sent until the owner sets the Meta values (OWNER_TODO item 8) and Meta approves the six templates in [whatsapp-templates.md](../../../../docs/operations/whatsapp-templates.md). Until then the notices stay queued or are skipped. |
| **Sign-in code by WhatsApp** | Partial | `phone-sign-in.e2e-spec.ts` | It needs the Meta test number. Until then, sign-in is by email. |
| **Sign-in with Google** | Partial | `oauth.e2e-spec.ts` | Optional: it needs the owner's Google client. Without it the button is hidden. |
| **Email** (registration, payment, reminders, signing code) | Partial | `registrations.e2e-spec.ts`, `password-reset.e2e-spec.ts` | It needs the Gmail app password (OWNER_TODO item 4). |
| **Yape: QR and payment step** | Works | `payment-proofs.e2e-spec.ts`, `beta-demo.e2e-spec.ts` | The demo uses the owner's test Yape. Perú Trail Series' real Yape is never used. |
| **Yape: reading the screenshot** | Works | `payment-proofs.e2e-spec.ts` (tesseract reader: matches, review, could not read) | — |
| **Yape: organizer confirmation** | Works | `payment-proofs.e2e-spec.ts`, `beta-demo.e2e-spec.ts` | — |
| **Document signing** | Works | `document-signing.e2e-spec.ts`, `beta-demo.e2e-spec.ts` (participant, guardian, both) | The demo waiver is fictional. The legal texts still need the lawyer's review (OWNER_TODO). |
| **Results** | Partial | `results.e2e-spec.ts`, `brands.e2e-spec.ts`, `timon/source.spec.ts` | Perú Trail Series events show no results (B3). Timón's three past races with published results can be imported from timon.pe (events-brands block D, OWNER_TODO #31); everyone shows with initials until they have a Runkay account. |
| **Brands, sponsors, featured real events and podiums** (events-brands A–E; brand subdomains G, off) | Works (2026-12-20) | `brands.e2e-spec.ts`, `sponsors.e2e-spec.ts`, `podiums.e2e-spec.ts`, `featured-events/*.spec.ts`; screenshots in `screenshots/events-brands/` | Imported events are shown with «Ver en la web oficial» (no registration in Runkay). Not imported on the beta yet (OWNER_TODO #26, #31). |
| **Athlete passport** | Works | `athlete-registrations.e2e-spec.ts` | Empty for the demo accounts until an event of theirs has results. |
| **Transfers and claims of spots** | Works | `registration-transfers.e2e-spec.ts`, `profile-claims.e2e-spec.ts` | — |
| **Private beta gate, banner, `robots.txt`** | Works | `beta-gate.e2e-spec.ts`; screenshot `gate` | — |
| **Watermark with the credit** | Works | `photos.e2e-spec.ts`; screenshots `e-gallery`, `e-album-settings` | — |

## Gaps already known

| Gap | Actor or scenario | What it means for the demo |
| --- | --- | --- |
| **Clubs** | ACT-08 | A club can be written in the profile, but there is no club account, roster or club registration. |
| **Timers** | ACT-07 | There is no account for the timing company. Results are uploaded by the organizer (CSV) or declared by the athlete. |
| **The mobile app caught up (except the beta gate)** | — | Since 2026-12-19 (kits-circuits-mobile block D, steps 1–7) the app has, besides sign-in, events and organizer screens: the athlete profile and persons in care, the five-step registration, Yape payment with the screenshot, «Mis inscripciones», document signing, the kit QR and the kit pickup scanner, photos with bib and selfie search (buying photos stays on web, store rules), the notifications bell and the WhatsApp opt-in. Checked on the Android emulator; iOS is unchecked (OWNER_TODO #23). It still **cannot reach the beta API** (the beta gate; proposal in HANDOFF, OWNER_TODO #24), has no deep links (invitations are pasted) and no push notifications. The demo still runs in the phone's browser at 390 px. |
| **Photos for sale** | B6 | Imported photos are shown, not sold, until the owner decides. |
| **Real upcoming Perú Trail Series event** | B4 | Registration is shown on the fictional demo event until the owner approves using a real one. |

## What the owner decides next

The open decisions are B1–B6 in section L of [INSTRUCTIONS.md](INSTRUCTIONS.md), and the post-demo items in [OWNER_TODO.md](../../../../docs/operations/owner-todo.md).

The gaps above are candidates for the next run. In the order the demo would feel them most:
1. ~~staff for kits~~ (done on 2026-12-19, kits-circuits-mobile block A);
2. ~~selfie search for adults on events with a kids race~~ (done on 2026-12-19, block C);
3. ~~the mobile app~~ (done on 2026-12-19, block D; beta access pending the owner's decision);
4. ~~circuits~~ (done on 2026-12-19, block B);
5. clubs;
6. timers.
