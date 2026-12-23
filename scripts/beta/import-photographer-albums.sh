#!/usr/bin/env bash
# Loads a photographer's own photos into albums of events already published on the beta. Dry run
# unless `--apply` is passed; see docs/operations/deployment.md («A photographer's albums»).
# Usage: scripts/beta/import-photographer-albums.sh [--dir <folder>] [--event <key>] [--bibs-from-names]
#        [--remove <key>] [--apply]
set -euo pipefail
ROOT="$(git rev-parse --show-toplevel)"
cd "$ROOT"
# shellcheck disable=SC1091
source scripts/beta/load-env.sh
export DATABASE_URL="${BETA_DATABASE_URL:?Missing BETA_DATABASE_URL in .env.beta}"
export TZ=UTC
# The same storage and bib reader as the beta API (see render.yaml); never the selfie search.
export RUNKAY_STORAGE_PROVIDER="${RUNKAY_STORAGE_PROVIDER:-s3}"
export RUNKAY_BIB_READER="${RUNKAY_BIB_READER:-rekognition}"
export RUNKAY_FACE_SEARCH=none
npm run build -w @runkay/rules >/dev/null
npm run build -w runkay-backend >/dev/null
cd runkay-backend
# A `--dir` given by the caller comes first and wins.
node dist/scripts/beta/import-photographer-albums.js "$@" --dir "$ROOT/imports/photographer-albums"
