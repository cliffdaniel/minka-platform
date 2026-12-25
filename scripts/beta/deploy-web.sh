#!/usr/bin/env bash
# Builds the web on this computer and uploads it to Vercel as a production deployment that is NOT
# yet on the beta domain (--skip-domain). Prints its URL: run the smoke test on it, then promote it
# with scripts/beta/promote.sh. Note: `vercel build` runs the project's install command (`npm ci`
# at the root), which reinstalls this computer's node_modules: stop local dev servers first. Needs VERCEL_ORG_ID and VERCEL_PROJECT_ID in .env.beta, and VERCEL_TOKEN or a signed-in Vercel CLI.
set -euo pipefail
ROOT="$(git rev-parse --show-toplevel)"
source "$ROOT/scripts/beta/load-env.sh"
: "${VERCEL_ORG_ID:?missing in .env.beta}" "${VERCEL_PROJECT_ID:?missing in .env.beta}"
# Without VERCEL_TOKEN, the Vercel CLI session of this computer is used.
TOKEN=(${VERCEL_TOKEN:+--token "$VERCEL_TOKEN"})
export VERCEL_ORG_ID VERCEL_PROJECT_ID
# From the platform root: the Vercel project has Root Directory `runkay-web` and adds it itself.
cd "$ROOT"
VERCEL="npx --yes vercel@latest"
$VERCEL pull --yes --environment=production "${TOKEN[@]}" >/dev/null
$VERCEL build --prod "${TOKEN[@]}"
# The CLI prints JSON when its output is not a terminal: keep only the deployment URL.
URL="$($VERCEL deploy --prebuilt --archive=tgz --prod --skip-domain "${TOKEN[@]}" | node -e '
  let s = ""; process.stdin.on("data", (d) => (s += d)).on("end", () => {
    try { console.log(JSON.parse(s).deployment.url); } catch { console.log(s.trim().split("\n").pop()); }
  });')"
echo "$URL" > "$ROOT/.vercel-staged-url"
echo "Staged (not promoted): $URL"
