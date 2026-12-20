#!/usr/bin/env bash
# Loads the owner's local `.env.beta` (never committed) into the environment, without printing it.
# Usage: source scripts/beta/load-env.sh
set -a
BETA_ENV_FILE="${BETA_ENV_FILE:-$(git rev-parse --show-toplevel)/.env.beta}"
if [[ ! -f "$BETA_ENV_FILE" ]]; then
  echo "Missing $BETA_ENV_FILE: see docs/beta-launch/OWNER_SETUP.md" >&2
  set +a
  return 1 2>/dev/null || exit 1
fi
# shellcheck disable=SC1090
source "$BETA_ENV_FILE"
# For one release, an .env.beta that still uses the old MINKA_* names works too (docs/HANDOFF.md).
for _old in $(compgen -v MINKA_ || true); do
  _new="RUNKAY_${_old#MINKA_}"
  if [[ -z "${!_new:-}" && -n "${!_old:-}" ]]; then
    printf -v "$_new" '%s' "${!_old}"
    echo "$_old in $BETA_ENV_FILE is deprecated: rename it to $_new" >&2
  fi
done
unset _old _new
set +a
