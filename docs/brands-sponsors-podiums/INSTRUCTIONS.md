# Brands with their own space, sponsors per event, and featured podiums: instructions for autonomous execution

**Author:** the product owner (Daniel), December 19, 2026.
**For:** the Claude Code agent in VS Code.
**Run with:** `/brands-sponsors-podiums`.

**Why.** The owner wants organizers like Timón Eventos Running (timon.pe) to move their events onto Minka. Today their own websites give them three things Minka lacks:
- their own brand space;
- a sponsors page;
- podiums.

This document is the owner's approval for building those three. If something is neither here nor in the code, do not invent it: log it as pending.

**Language.** Everything in the repository is in English. Only text that end users see stays in Spanish.

## 0. How to work

- **Read first:** `AGENTS.md`, `CONTRIBUTING.md`, `docs/HANDOFF.md`, `FEATURES.md`, `docs/design-system/` and `docs/producto/` (ACT-04 Organizer, ACT-10 Sponsor or brand, DEC-07 public data).
- **Branches:** one per block, in each repo that changes: `feat/brands`, `feat/event-sponsors`, `feat/featured-podiums`.
- **Authorization: commit, push and pull requests only.**
  - Do not merge into `main` unless the owner authorizes it in chat; if he does, record his words in the work log.
  - Never `push --force`, `reset --hard` or `clean`.
- **Rules:** all rules in `AGENTS.md` apply, in particular the Design System (no colors, fonts or components outside it), migrations, `@minka/rules`, Swagger and `FEATURES.md`.
- **Verification before each PR:** `npm run verify`, backend e2e, `db:check`, `test:stories`, and screenshots at 390 px and 1440 px.
- **Tell the owner in chat right away whenever something needs him.**

## A. Organizer vs. brand

**Concepts** (owner's question, December 19: «una cosa es ser organizador y otra marca?»). They are different things:
- **Organizer:** the account and the company that runs events. It owns the legal name, RUC, payment data (Yape), staff, registrations and money. Registrations and payments always belong to the organizer.
- **Brand:** the public identity people recognize: name, logo, cover image, description, social links and its own address. One organizer can have **several brands**. For example, one company runs «Perú Trail Series» and also a separate kids' race brand. Events and circuits are shown under a brand.
- **Sponsor:** a company that supports an event (block B). It is not a Minka account.

### A1. Model
- **Brands** belong to one organizer. A brand has:
  - name and a unique slug (`timon`);
  - logo, cover image, short description;
  - website and social links (rules from `@minka/rules`);
  - an **accent** chosen from a short list of Design System tokens (no free colors, see decision D1);
  - status (active or hidden).
- **Events and circuits** get an optional brand of the same organizer.
- **Backfill.** A non-destructive migration creates one brand per existing organizer, with its name, slug and logo, and links that organizer's events and circuits to it. Nothing visible breaks.
- **Organizer panel.** A new section «Mis marcas» lets the organizer:
  - create, edit or hide a brand;
  - choose the brand of each event and circuit.
- **Limit:** 5 brands per organizer, with the rule and its test in `@minka/rules`.

### A2. The brand's own space
- **Path address, always available:** `/marcas/{slug}`. It shows:
  - the brand header (logo, cover, accent, description, links);
  - its upcoming events, then its past ones;
  - its circuits;
  - its latest featured podiums (block C);
  - its sponsors across events (block B);
  - a «Organizado por <organizer>» link.
- **Subdomain address:** `{slug}.<root domain>`, through the web middleware, when `MINKA_BRAND_ROOT_DOMAIN` is set.
  - This needs the real domain and a wildcard DNS record. `*.vercel.app` does not allow it, and **the domain waits for the brand name decision**.
  - Build and test it with a local host mapping. Document the DNS and Vercel steps in `docs/despliegue.md` and add them to `OWNER_TODO.md`.
  - Without the variable, everything works with paths.
- **Event pages** under a brand show the brand header in compact form. The share preview (Open Graph) uses the brand logo.
- **Custom domains** (for example timon.pe pointing to its Minka space) are **out of scope**. Write a short note in HANDOFF.md on how it could work later.

### A3. Tests
- Backfill: every organizer has one brand and nothing changes visibly.
- An organizer cannot use another organizer's brand.
- Slug uniqueness and reserved slugs (`www`, `api`, `admin`, `app`, `beta` and others).
- Subdomain routing with the variable on and off.
- A hidden brand returns 404.

## B. Sponsors per event

### B1. Model and screens
- **Model.** An event has sponsors. Each sponsor has:
  - a name;
  - a logo (PNG, JPG or SVG sanitized, up to 512 KB; same storage rules as organizer logos);
  - an optional link (`https` only);
  - a **tier**: «Auspiciador principal», «Auspiciador oficial» or «Colaborador»;
  - an order.
- **Organizer.** In event management, a «Auspiciadores» section: add, edit, reorder, remove. Limit: 30 per event, with the rule and its test.
- **Public.**
  - The event page shows the sponsors by tier, with the principal ones larger.
  - The results and podiums pages show the principal sponsors.
  - The brand page shows the sponsors of its recent events, without repeats.
  - Logos open the sponsor's link in a new tab with `rel="sponsored noopener"`.
- **Clicks.** Count clicks per sponsor and day. Store no IP and no user. The organizer sees «Clics por auspiciador» in the event metrics, which helps him sell sponsorships.

### B2. Tests
- Create, reorder and delete.
- Limits.
- SVG sanitization.
- `https`-only links.
- Click counting with no personal data.
- Public rendering by tier at 390 px and 1440 px.

## C. Featured podiums with photos and athlete profiles

### C1. What a podium is
- **Built from official results only**, from `event_results` (official). Community results never make a podium.
- **Per modality:**
  - «General Damas» and «General Varones» top 3 (from the official general positions);
  - then each category's top 3 (from the category positions).
- **When.** Available once the modality has official results. The organizer can hide a podium until he is ready.

### C2. Page `/eventos/{id}/podios`
- **Layout.** A visual podium, with 2nd, 1st and 3rd side by side and stacked on mobile. Each card shows the name, time, club and position.
- **Photo of the athlete, when all of these hold:**
  - they are an adult;
  - one of the event's published album photos has their confirmed bib;
  - the photo is not withdrawn.
- **Which photo.** The watermarked preview is used, never the original. The organizer can pick a different photo of that bib, or none. The athlete can hide their photo from podiums in «Mi perfil».
- **Link to the athlete's public passport** (`/deportistas/{slug}`) only when the athlete has turned it on. Otherwise the name only, as on the public results page.
- **Minors:** initials only, no photo, no link, as in public results.
- **Sponsors.** The principal sponsors appear under the podium.
- **Sharing.** «Compartir podio» generates an Open Graph image (1200 × 630) with the event, the modality, the three names and the brand logo, without photos of people in the image.

### C3. Where podiums appear
- On the event page, after the event: a «Podios» card with a link.
- On the brand page: «Últimos podios».
- In the athlete's passport: «Podios» with their podium finishes, only on their public passport if they turned it on.

### C4. Tests
- Podium built from official results.
- Ties.
- Hidden podium.
- Photo only for adults with a confirmed bib.
- Withdrawn photo removed.
- Athlete opt-out.
- Passport link only when public.
- Minors with initials.
- The Open Graph image has no photos of people.
- Browser check at 390 px and 1440 px.
- The demo seed adds a fictional podium with fictional photos (generated images, not real people) for the demo event.

## D. Decisions with a default (the agent uses the default until the owner answers)

| # | Decision | Default |
|---|---|---|
| D1 | Brand accent colors | A short list of existing Design System tokens. Free colors break the Design System rule. |
| D2 | Subdomains | Built but off until there is a domain, after the name decision. |
| D3 | Podium photos | Only adults with a confirmed bib, watermarked preview, athlete can hide it. |

## E. Report

In chat:
- the PRs per block;
- verification results and screenshots;
- what the owner must do for subdomains (domain, DNS, Vercel);
- open decisions.
