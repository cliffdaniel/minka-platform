#!/usr/bin/env bash
# Loads the owner's local `.env.beta` (never committed) into the environment, without printing it.
# Usage: source scripts/beta/load-env.sh
set -a
BETA_ENV_FILE="${BETA_ENV_FILE:-$(git rev-parse --show-toplevel)/.env.beta}"
if [[ ! -f "$BETA_ENV_FILE" ]]; then
  echo "Missing $BETA_ENV_FILE: see docs/operations/beta-owner-setup.md" >&2
  set +a
  return 1 2>/dev/null || exit 1
fi
# shellcheck disable=SC1090
source "$BETA_ENV_FILE"
set +a
