# Perú Trail Series imports (local only)

Everything in this folder except this README is ignored by Git. The platform repository is public:
**never commit photos, logos, snapshots or anyone's personal data.** The owner fills this folder by
hand; the agent never downloads runner photos; it downloads only the event cover from the official
site, with credit, and never logos or anything from social networks.

```text
imports/peru-trail-series/
├── README.md                      ← this file (the only one in Git)
├── events.json                    ← written by the import script (snapshot of the public pages)
├── cache/                         ← HTML cache of perutrailseries.pe (one request every 2 s)
│   └── covers/                    ← each race page's main image, downloaded by the import
├── logo.png                       ← optional: Perú Trail Series' logo, only if they gave it to you
├── demo-yape-qr.png               ← optional: the QR of YOUR test Yape (never Perú Trail Series' Yape)
└── photos/
    ├── calango-infernal-2026/     ← one folder per event, named with its slug
    │   ├── credits.json           ← optional: who took the photos (see below)
    │   ├── IMG_0001.jpg
    │   └── …
    ├── asia-trail-2026/
    ├── paracas-trail-2026/
    └── pachacamac-trail-2026/
```

## Organizer and events

From the platform root, with `.env.beta` filled (`BETA_DATABASE_URL`, `BETA_PTS_ORGANIZER_EMAIL`,
`BETA_DEMO_PASSWORD` and the `S3_*` values):

```sh
scripts/beta/import-peru-trail-series.sh             # dry run: prints the plan and what would change
scripts/beta/import-peru-trail-series.sh --apply     # creates or updates; safe to run again
scripts/beta/import-peru-trail-series.sh --offline   # only the cached pages, no request to the site
```

It reads the public pages of perutrailseries.pe (home, the race pages, the regulation, the
waiver and the historic results page), caches them in `cache/` and writes the extracted facts to
`events.json`. It never signs in, sends a form, or imports participants or payment data. If
`logo.png` is here, it becomes the organizer's logo; otherwise the profile keeps its initials.
Running it again updates only the fields the import owns: prices, categories, extra distances or a
cancellation made in the app stay.

- **Covers:** the main image of each race page (full size, from `perutrailseries.pe/wp-content/uploads/`)
  goes to `cache/covers/` and becomes the event cover with the credit «Foto: Perú Trail Series», in the
  beta bucket like the other imported covers (JPEG up to 512 KB, no metadata). Delete a file in
  `cache/covers/` to download it again.
- **Results:** the site publishes no per-race results (only championship points tables), so none are
  imported; the dry run says so, and warns if per-race result pages appear.

## Photos

- Only originals that Perú Trail Series or ProFocus handed to the owner, outside social networks.
- JPEG, PNG or WebP, up to 25 MB each (the same rules as the upload screen). Subfolders are read too.
- Import one event at a time, from the platform root (with `.env.beta` filled, after the organizer
  import, and with `BETA_PTS_PHOTOGRAPHER_EMAIL` set):

    ```sh
    scripts/beta/import-album-photos.sh pachacamac-trail-2026              # dry run: counts what it would do
    scripts/beta/import-album-photos.sh pachacamac-trail-2026 --apply      # imports, resumable
    scripts/beta/import-album-photos.sh pachacamac-trail-2026 --apply --confirm-high-confidence
    ```

- It goes through the same steps as the upload screen (format check, EXIF rotation, GPS removal,
  preview, thumbnail, watermark, bib reading) and never writes to storage on its own. Files already
  imported (same SHA-256) are skipped, so a stopped run can simply be started again.
- It uploads 20 photos (`--batch`, 1 to 100), processes them one at a time on this computer, and
  repeats: it holds at most one batch of originals in memory (up to 25 MB each, about 0.5 GB),
  so the Render API's memory is not involved. Progress is printed per batch, then the final counts:
  imported, skipped, failed, still processing and left for later.
- Rekognition reads the bibs. Each photo is one image of the owner's monthly cap
  (`RUNKAY_FACE_MONTHLY_IMAGE_LIMIT`, 5000, shared with selfie search). The import stops at the cap
  and says how many photos wait; run it again next month or after the owner raises the cap.
- `--confirm-high-confidence` confirms the bibs read with confidence 0.95 or more
  (`RUNKAY_BIB_AUTOCONFIRM_CONFIDENCE`); the rest stay suggested for review in the album panel,
  which has the same button («Confirmar sugerencias con confianza alta»).
- The album is created as «Fotos oficiales», published, with selfie search off (blocked anyway on
  events with minors, decision B1). The photographer has no Yape, so the gallery shows
  «Pronto podrás comprar estas fotos» (decision B6).
- `--use-credits-name` uses the name in `credits.json` instead of the generic one; only after the
  owner approves decision B5.

## credits.json (optional)

```json
{ "photographer": "ProFocus", "credit": "ProFocus" }
```

Without it, or until the owner approves decision B5, the photographer is the generic
«Fotografía oficial Perú Trail Series» and the watermark reads «Perú Trail Series · Foto: Fotografía oficial Perú Trail Series».
