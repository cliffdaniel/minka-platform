#!/usr/bin/env bash
# Imports the featured real events per discipline (.agents/tasks/archive/events-brands/INSTRUCTIONS.md, block C) into
# the private beta database. Dry run unless `--apply` is passed.
# Usage: scripts/beta/import-featured-events.sh [--apply]
set -euo pipefail
ROOT="$(git rev-parse --show-toplevel)"
cd "$ROOT"
# shellcheck disable=SC1091
source scripts/beta/load-env.sh
export DATABASE_URL="${BETA_DATABASE_URL:?Missing BETA_DATABASE_URL in .env.beta}"
# Dates without time zone are written in the process's time zone: UTC, like the API image (the
# script also forces it; see runkay-backend/src/shared/infrastructure/utc-process.ts).
export TZ=UTC
# Covers and logos go to the beta bucket, as the API stores them.
export RUNKAY_STORAGE_PROVIDER="${RUNKAY_STORAGE_PROVIDER:-s3}"
npm run build -w @runkay/rules >/dev/null
npm run build -w runkay-backend >/dev/null
cd runkay-backend
node dist/scripts/beta/import-featured-events.js --dir "$ROOT/imports/featured-events" "$@"
