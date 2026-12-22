#!/usr/bin/env bash
# Imports the Perú Trail Series organizer, its races (2026 and the 2026-2027 season) and its circuits
# into the private beta database (.agents/tasks/archive/beta-launch/INSTRUCTIONS.md, block C). Dry run unless `--apply` is passed.
# Usage: scripts/beta/import-peru-trail-series.sh [--apply] [--offline]
set -euo pipefail
ROOT="$(git rev-parse --show-toplevel)"
cd "$ROOT"
# shellcheck disable=SC1091
source scripts/beta/load-env.sh
export DATABASE_URL="${BETA_DATABASE_URL:?Missing BETA_DATABASE_URL in .env.beta}"
# Dates without time zone are written in the process's time zone: UTC, like the API image (the
# script also forces it; see runkay-backend/src/shared/infrastructure/utc-process.ts).
export TZ=UTC
# Logos and event covers go to the beta bucket, as the API stores them.
export RUNKAY_STORAGE_PROVIDER="${RUNKAY_STORAGE_PROVIDER:-s3}"
npm run build -w @runkay/rules >/dev/null
npm run build -w runkay-backend >/dev/null
cd runkay-backend
node dist/scripts/beta/import-peru-trail-series.js --dir "$ROOT/imports/peru-trail-series" "$@"
