#!/usr/bin/env bash
# Imports the Perú Trail Series organizer and its four 2026 events into the private beta database
# (docs/beta-launch/INSTRUCTIONS.md, block C). Dry run unless `--apply` is passed.
# Usage: scripts/beta/import-peru-trail-series.sh [--apply] [--offline]
set -euo pipefail
ROOT="$(git rev-parse --show-toplevel)"
cd "$ROOT"
# shellcheck disable=SC1091
source scripts/beta/load-env.sh
export DATABASE_URL="${BETA_DATABASE_URL:?Missing BETA_DATABASE_URL in .env.beta}"
# Logos go to the beta bucket, as the API stores them.
export MINKA_STORAGE_PROVIDER="${MINKA_STORAGE_PROVIDER:-s3}"
npm run build -w @minka/rules >/dev/null
npm run build -w minka-backend >/dev/null
cd minka-backend
node dist/scripts/beta/import-peru-trail-series.js --dir "$ROOT/imports/peru-trail-series" "$@"
