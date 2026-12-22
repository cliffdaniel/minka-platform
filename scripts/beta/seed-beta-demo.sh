#!/usr/bin/env bash
# Creates the beta demo accounts, the fictional «Evento de demostración» and its waiver in the beta
# database (.agents/tasks/archive/beta-launch/INSTRUCTIONS.md, block F). Dry run unless `--apply` is passed.
# Idempotent: what exists is left as it is. Uses imports/peru-trail-series/demo-yape-qr.png as the
# demo organizer's Yape QR when that file exists (the owner's test Yape, never Perú Trail Series').
# Usage: scripts/beta/seed-beta-demo.sh [--apply]
set -euo pipefail
ROOT="$(git rev-parse --show-toplevel)"
cd "$ROOT"
# shellcheck disable=SC1091
source scripts/beta/load-env.sh
export DATABASE_URL="${BETA_DATABASE_URL:?Missing BETA_DATABASE_URL in .env.beta}"
# The waiver PDF and the Yape QR go to the beta bucket, as the API stores them.
export RUNKAY_STORAGE_PROVIDER="${RUNKAY_STORAGE_PROVIDER:-s3}"
QR="$ROOT/imports/peru-trail-series/demo-yape-qr.png"
EXTRA=()
[[ -f "$QR" ]] && EXTRA=(--yape-qr "$QR")
npm run build -w @runkay/rules >/dev/null
npm run build -w runkay-backend >/dev/null
cd runkay-backend
node dist/scripts/beta/seed-beta-demo.js "$@" "${EXTRA[@]}"
