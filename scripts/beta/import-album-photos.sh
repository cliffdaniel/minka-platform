#!/usr/bin/env bash
# Imports the owner's photos of one Perú Trail Series event into the private beta
# (docs/beta-launch/INSTRUCTIONS.md, block D). Dry run unless `--apply` is passed.
# Usage: scripts/beta/import-album-photos.sh <event-slug> [--apply] [--confirm-high-confidence] [--batch <n>]
set -euo pipefail
ROOT="$(git rev-parse --show-toplevel)"
cd "$ROOT"
# shellcheck disable=SC1091
source scripts/beta/load-env.sh
export DATABASE_URL="${BETA_DATABASE_URL:?Missing BETA_DATABASE_URL in .env.beta}"
# The same storage, bib reader and Rekognition cap as the beta API (see render.yaml).
export MINKA_STORAGE_PROVIDER="${MINKA_STORAGE_PROVIDER:-s3}"
export MINKA_BIB_READER="${MINKA_BIB_READER:-rekognition}"
export MINKA_FACE_SEARCH="${MINKA_FACE_SEARCH:-none}"
npm run build -w @runkay/rules >/dev/null
npm run build -w runkay-backend >/dev/null
cd runkay-backend
node dist/scripts/beta/import-album-photos.js "$@" --dir "$ROOT/imports/peru-trail-series"
