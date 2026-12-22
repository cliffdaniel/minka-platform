# Featured real events (local only)

Block C of [.agents/tasks/archive/events-brands/INSTRUCTIONS.md](../../.agents/tasks/archive/events-brands/INSTRUCTIONS.md). Everything
in this folder except this README and `events.example.json` is ignored by Git. The platform repository
is public: **never commit photos, logos or anyone's personal data.**

```text
imports/featured-events/
├── README.md               ← this file (in Git)
├── events.example.json     ← the format, with fictional values only (in Git)
├── events.json             ← the real list (outside Git)
└── images/…                ← covers and logos from the organizers' official sites (outside Git)
```

## Commands

Beta database, from the platform root with `.env.beta` filled (`BETA_DATABASE_URL`, the `S3_*` values,
`BETA_DEMO_PASSWORD`, and `BETA_FEATURED_ORGANIZER_EMAIL` or `BETA_ADMIN_EMAIL`):

```sh
scripts/beta/import-featured-events.sh            # dry run: prints the plan and what would change
scripts/beta/import-featured-events.sh --apply    # creates or updates; safe to run again
```

A local database, from `runkay-backend` after `npm run build`:

```sh
DATABASE_URL=postgresql://…/runkay_local BETA_ADMIN_EMAIL=you@example.com \
  npm run beta:import-featured -- [--apply] [--dir ../imports/featured-events]
```

Without `DATABASE_URL` the script stops after the dry-run plan. It never writes without `--apply`.

## events.json

See `events.example.json`. Every fact comes from the organizer's official site, or reliable press when
the site does not say, and keeps its URL in `sourceUrls`. A date, price or result that no source
confirms is left out, never estimated.

- **`organizers[]`:** `key` (stable, lowercase with hyphens), `name`, optional `city`, `website`
  (https), `description`, `brand` (`name`, optional `description`: the organizer's first brand) and an
  optional `logo`.
- **`events[]`:** `key` (stable: the event is stored with `sourceKey` `featured:<key>`), `organizer`
  (an organizer `key`), `name`, optional `edition`, `discipline` (`running`, `trail`, `cycling`,
  `triathlon`, `duathlon`, `swimming`, …), `city`, `region`, optional `venue`, `confirmedDate`
  (`YYYY-MM-DD` or `null`), optional `lastKnownDate`, `endDate`, `startTime` and `endTime` (`HH:MM`,
  Lima time), `modalities[]` (`name`, optional `detail`, `distanceKm`, `elevationGainM`, `startTime`,
  `minAge`, `prices[]` with `amount`, `currency` `PEN` or `USD` and optional `label`, `categories[]`),
  `extraFees[]`, `officialUrl` (https or `null`), `sourceUrls[]` (`url`, `readOn`, `what`),
  `permission` (`status` `granted` or `denied`, `by`, `on`), an optional `cover` and `notes`.
  Optional too: `draftReason` (kept as a draft whatever its date, e.g. an owner's decision),
  `organizerLines` (replace «Organiza: <organizer>.», e.g. «Coorganiza: …»), `facts` (more lines as
  published), `documents[]` (`title`, https `url`: linked, never copied) and `results` (`sourceUrl`
  and `rows[]` with `modality`, `position`, `categoryPosition`, `category`, `name`, `bib`, `time`,
  `club` and `minor`; a row without `minor: false` is stored with initials only and no club).
- **Organizers (optional):** `contactEmail` and `whatsapp`, only as the organizer's own site shows them.
- **Images (`logo`, `cover`):** `file` (a path inside this folder), `sourceUrl` (the official page it
  came from, never a social network), `downloadedOn`, `credit` (up to 160 characters: «Foto: …» for
  covers) and an optional `keepTop` (share of the height kept from the top, to crop away a strip with
  someone's payment details).

## What the import does

- **Publication**, by `confirmedDate` against today in Lima:
    - today or later (or still running until `endDate`): **upcoming**, published;
    - earlier: **past**, published, with «Evento realizado el …» and «La próxima edición aún no tiene
      fecha oficial. Revisa la web del organizador.»;
    - `null`: **draft**, never published, with a note for the organizer.
- **Times:** without `startTime` (or, for a multi-day event, without `endTime`) the days are stored at
  00:00 Lima with `timeUnknown`: the site shows only the days and the event lasts until the end of its
  last day. An hour is never made up. The script runs in UTC whatever the computer's time zone.
- **Registration:** every imported event has `externalRegistration` on. The page shows «Ver en la web
  oficial» (`officialUrl`) instead of the Runkay button, and the API refuses registrations and orders
  with 409. Prices are written in the description, never as Runkay prices.
- **Organizers:** one account per organizer, from public data only, with the email alias
  `<base>+featured-<key>@<domain>` (base: `BETA_FEATURED_ORGANIZER_EMAIL`, or `BETA_ADMIN_EMAIL`), so
  every account reaches the owner's inbox. No RUC, legal name, Yape or payment data. Each organizer
  gets its brand, and each event the organizer's default brand.
- **Images:** at most one cover per event (resized to a JPEG of up to 1600 px and 512 KB) and the
  organizer logo (PNG of up to 512 px and 512 KB). The cover is shown with its credit; an event without
  one keeps the discipline artwork, and the run says so.
- **Re-runs:** an event is found by its key. A field changes only while it still has the value the
  last import wrote, so edits made in the app (including a cancellation) stay. A saved organizer
  profile or brand is never overwritten; only a missing logo is added.
- **Permission `denied`:** a published event goes back to draft (never deleted) and its cover file is
  removed; a later `granted` publishes it again. A new denied event is skipped.

## Other sources

Timón (events-brands block D) uses the same importer with a source adapter instead of `events.json`:
`scripts/beta/import-timon.sh` reads the git-ignored `imports/timon/timon.json` (see
`runkay-backend/src/scripts/beta/timon/source.ts`). Another organizer can come the same way: a
git-ignored read of its official site and a small adapter to this format.
