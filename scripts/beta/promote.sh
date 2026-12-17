#!/usr/bin/env bash
# Promotes the private beta after a green smoke test (block I): backs up the database, deploys the
# API from `main` with Render's deploy hook, waits for /api/health, then puts the staged web
# deployment on the beta domain. Refuses inside the demo freeze (scripts/beta/promotion-window.mjs).
set -euo pipefail
ROOT="$(git rev-parse --show-toplevel)"
source "$ROOT/scripts/beta/load-env.sh"
node "$ROOT/scripts/beta/promotion-window.mjs"
: "${RENDER_DEPLOY_HOOK_URL:?missing in .env.beta}" "${BETA_API_URL:?missing in .env.beta}" "${VERCEL_TOKEN:?missing in .env.beta}"
STAGED="${1:-$(cat "$ROOT/.vercel-staged-url" 2>/dev/null || true)}"
[[ -n "$STAGED" ]] || { echo "No staged web deployment: run scripts/beta/deploy-web.sh first." >&2; exit 1; }

echo "1/4 Backing up the beta database"
# The photos live in R2 (backed up by bucket versioning), so only the database is dumped here.
MINKA_STORAGE_PROVIDER=s3 MINKA_BACKUP_DATABASE_URL="$BETA_DATABASE_URL" "$ROOT/scripts/backup.sh" "$ROOT/backups/beta" >/dev/null

echo "2/4 Deploying the API from main"
curl -fsS -X POST "$RENDER_DEPLOY_HOOK_URL" >/dev/null

echo "3/4 Waiting for $BETA_API_URL/api/health"
for _ in $(seq 1 60); do
  sleep 10
  if curl -fsS "$BETA_API_URL/api/health" >/dev/null 2>&1; then API_OK=1; break; fi
done
[[ "${API_OK:-}" == 1 ]] || { echo "The API did not become healthy: the web was NOT promoted." >&2; exit 1; }

echo "4/4 Promoting the web: $STAGED"
export VERCEL_ORG_ID VERCEL_PROJECT_ID
npx --yes vercel@latest promote "$STAGED" --yes --token "$VERCEL_TOKEN"
echo "Promoted. Check $BETA_WEB_URL with scripts/beta/smoke.mjs."
