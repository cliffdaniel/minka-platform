# Academies import (local only)

The academies of `/academias` have no panel yet: the Runkay team loads them from this folder. Everything
here except this README and `academies.example.json` is ignored by Git. The platform repository is
public: **never commit photos, phone numbers or anyone's personal data.**

```text
imports/academies/
├── README.md                ← this file (in Git)
├── academies.example.json   ← the format, with a fictional academy (in Git)
├── academies.json           ← the real list (outside Git)
└── photos/…                 ← photos the academies sent (outside Git)
```

## Commands

From `runkay-backend`, after `npm run build` and the migrations:

```sh
DATABASE_URL=postgresql://… npm run academies:import               # dry run: what would change
DATABASE_URL=postgresql://… npm run academies:import -- --apply    # creates or updates by slug
```

`--dir <folder>` reads another folder. It is safe to run again: an academy's fields are replaced with
the file's. The web shows the change within five minutes.

## Rules

- **Only facts the academy confirmed.** Schedules, prices, marks and phone numbers come from the academy
  or its coach. Leave out what nobody confirmed: the page hides a section without data.
- **Photos need written permission** (see `docs/product/photos.md` in runkay-web). Record it in the photo's
  `permission` (`grantedBy`, `date`); without it the import leaves the photo out and says so.
  `--local-preview` stores it anyway, only in a database and a disk on this machine, to try a design.
- **`status`** is `hidden` unless the file says `active`: a hidden academy is not listed and its page
  answers 404.

## academies.json

A list of academies; see `academies.example.json`.

- `slug` (the address, stable), `name`, `tagline`, `city`, `focus` (what it trains) and `accent` (`brand`,
  `sky`, `sun`, `coral`, `violet` or `mint`).
- `whatsapp` (a Peruvian cell phone) and `instagram` (a user or a link). «Agendar» writes the message on
  WhatsApp; without a number, it copies it and opens Instagram; without either, there is no button.
- `coachName`, and optional `coachBio`, `coachInstagram` and `coachMarks[]` (`label`, `value`).
- `scheduleView`: `week` (seven days) or `shifts` (morning and night). `sessions[]`: `days` (1 is Monday,
  7 is Sunday), `time` (`HH:mm`, Lima), `title`, `place` and optional `level`. Optional `scheduleNote`.
- `trialKind`: `evaluation` or `session`. The page only says «gratuita» when a plan has price `0`.
- `plans[]`: `name`, `summary`, `price` (monthly soles, `0` free, `null` ask) and `features[]`.
- Optional `gallery[]`: up to nine links to public Instagram posts (`https://www.instagram.com/p/…/` or
  `/reel/…/`). The page shows them with Instagram's own player, only when the visitor asks; nothing is
  copied. Leave out posts where a minor is the subject.
- Optional `cover` (the coach, big on the page) and `coachPhoto`: `file`, `alt`, `credit`, `permission`.
