# Perú Trail Series imports (local only)

Everything in this folder except this README is ignored by Git. The platform repository is public:
**never commit photos, logos, snapshots or anyone's personal data.** The owner fills this folder by
hand; the agent never downloads photos or logos from social networks or websites.

```text
imports/peru-trail-series/
├── README.md                      ← this file (the only one in Git)
├── events.json                    ← written by the import script (snapshot of the public pages)
├── cache/                         ← HTML cache of perutrailseries.pe (one request every 2 s)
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

It reads the public pages of perutrailseries.pe (home, the four race pages, the regulation and the
waiver), caches them in `cache/` and writes the extracted facts to `events.json`. It never signs in,
sends a form, or imports participants, results or payment data. If `logo.png` is here, it becomes the
organizer's logo; otherwise the profile keeps its initials. Running it again updates only the fields
the import owns: prices, categories, extra distances or a cancellation made in the app stay.

## Photos

- Only originals that Perú Trail Series or ProFocus handed to the owner, outside social networks.
- JPEG, PNG or WebP, up to 25 MB each (the same rules as the upload screen). Subfolders are read too.
- Import one event at a time, from `minka-backend`:

  ```sh
  npm run build
  npm run beta:import-photos -- pachacamac-trail-2026            # dry run: counts what it would do
  npm run beta:import-photos -- pachacamac-trail-2026 --apply    # imports, resumable
  ```

## credits.json (optional)

```json
{ "photographer": "ProFocus", "credit": "ProFocus" }
```

Without it, or until the owner approves decision B5, the photographer is the generic
«Fotografía oficial Perú Trail Series» and the watermark reads «Perú Trail Series · Foto: Fotografía oficial Perú Trail Series».
