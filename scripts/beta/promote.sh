#!/usr/bin/env bash
# Promotes the private beta after a green smoke test (block I): backs up the database, deploys the
# API from this computer's `main` checkout to the Vultr server (scripts/beta/deploy-api.sh), waits for
# /api/health, then puts the staged web deployment on the beta domain. Refuses inside the demo freeze (scripts/beta/promotion-window.mjs).
set -euo pipefail
ROOT="$(git rev-parse --show-toplevel)"
source "$ROOT/scripts/beta/load-env.sh"
node "$ROOT/scripts/beta/promotion-window.mjs"
: "${BETA_API_HOST:?missing in .env.beta}" "${BETA_API_URL:?missing in .env.beta}"
# The API image is built from this computer's checkout: only a clean runkay-backend at origin/main ships.
git -C "$ROOT/runkay-backend" fetch -q origin main
[[ -z "$(git -C "$ROOT/runkay-backend" status --porcelain)" && -z "$(git -C "$ROOT" status --porcelain -- packages/rules)" ]] \
  || { echo "runkay-backend or packages/rules has local changes: commit or stash them first." >&2; exit 1; }
[[ "$(git -C "$ROOT/runkay-backend" rev-parse HEAD)" == "$(git -C "$ROOT/runkay-backend" rev-parse origin/main)" ]] \
  || { echo "runkay-backend is not at origin/main: check out main and pull before promoting." >&2; exit 1; }
STAGED="${1:-$(cat "$ROOT/.vercel-staged-url" 2>/dev/null || true)}"
[[ -n "$STAGED" ]] || { echo "No staged web deployment: run scripts/beta/deploy-web.sh first." >&2; exit 1; }

echo "1/4 Backing up the beta database"
# The photos live in R2 (backed up by bucket versioning), so only the database is dumped here.
RUNKAY_STORAGE_PROVIDER=s3 RUNKAY_BACKUP_DATABASE_URL="$BETA_DATABASE_URL" "$ROOT/scripts/backup.sh" "$ROOT/backups/beta" >/dev/null

echo "2-3/4 Deploying the API and waiting for $BETA_API_URL/api/health"
"$ROOT/scripts/beta/deploy-api.sh" || { echo "The API did not become healthy: the web was NOT promoted." >&2; exit 1; }

echo "4/4 Promoting the web: $STAGED"
export VERCEL_ORG_ID VERCEL_PROJECT_ID
TOKEN=(${VERCEL_TOKEN:+--token "$VERCEL_TOKEN"})
npx --yes vercel@latest promote "$STAGED" --yes "${TOKEN[@]}"
echo "Promoted. Check $BETA_WEB_URL with scripts/beta/smoke.mjs."
