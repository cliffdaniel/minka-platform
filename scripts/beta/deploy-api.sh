#!/usr/bin/env bash
# Deploys the beta API to its Vultr server (BETA_API_HOST): builds the image from the current
# runkay-backend checkout on this computer, copies it over SSH, writes the server's env file from
# render.yaml (non-secret values) and .env.beta (secrets), runs the migrations, restarts the container
# and waits for /api/health. Caddy on the server serves it over HTTPS at BETA_API_URL.
# Usage: scripts/beta/deploy-api.sh [--env-only]
#
# Remote names follow the internal rename: /opt/runkay/api.env, image runkay-beta-api, container
# runkay-api, key ~/.ssh/runkay-beta-vultr. The first run after the rename also handles the old names:
# it uses ~/.ssh/minka-beta-vultr if the new key file does not exist yet, creates /opt/runkay, removes
# the old minka-api container before starting runkay-api (same port), and once the new API is healthy
# deletes the old minka-beta-api image and /opt/minka/api.env (kept until then for a manual rollback).
set -euo pipefail
ROOT="$(git rev-parse --show-toplevel)"
source "$ROOT/scripts/beta/load-env.sh"
: "${BETA_API_HOST:?missing in .env.beta}" "${BETA_API_URL:?missing in .env.beta}"
KEY="${BETA_API_SSH_KEY:-$HOME/.ssh/runkay-beta-vultr}"
if [[ -z "${BETA_API_SSH_KEY:-}" && ! -f "$KEY" && -f "$HOME/.ssh/minka-beta-vultr" ]]; then
  KEY="$HOME/.ssh/minka-beta-vultr"
  echo "Using the old key ~/.ssh/minka-beta-vultr: rename it (and its .pub) to ~/.ssh/runkay-beta-vultr." >&2
fi
SSH=(ssh -i "$KEY" -o BatchMode=yes "root@$BETA_API_HOST")
ENV_FILE="$(mktemp)"
trap 'rm -f "$ENV_FILE"' EXIT

echo "1/4 Writing the API env file"
python3 "$ROOT/scripts/beta/api-env.py" "$ROOT/render.yaml" "$BETA_ENV_FILE" > "$ENV_FILE"
"${SSH[@]}" 'install -d -m 700 /opt/runkay'
scp -q -i "$KEY" "$ENV_FILE" "root@$BETA_API_HOST:/opt/runkay/api.env"
"${SSH[@]}" chmod 600 /opt/runkay/api.env

if [[ "${1:-}" != "--env-only" ]]; then
  TAG="$(git -C "$ROOT/runkay-backend" rev-parse --short HEAD)"
  echo "2/4 Building and copying the image ($TAG)"
  docker build -q -f "$ROOT/runkay-backend/Dockerfile" -t "runkay-beta-api:$TAG" -t runkay-beta-api:latest "$ROOT" >/dev/null
  docker save runkay-beta-api:latest | gzip -1 | "${SSH[@]}" 'gunzip | docker load' >/dev/null
  echo "3/4 Running the migrations"
  # pipefail: the migration's exit code decides, not grep's (grep only trims the output).
  "${SSH[@]}" 'set -o pipefail; docker run --rm --env-file /opt/runkay/api.env runkay-beta-api:latest node dist/scripts/migrate.js 2>&1 | { grep -E "^(Migraciones|No hay|El esquema)" || true; }'
fi

echo "4/4 Restarting the API and waiting for $BETA_API_URL/api/health"
# --env-only before the first full deploy after the rename: there is no runkay-beta-api image yet.
"${SSH[@]}" 'docker image inspect runkay-beta-api:latest >/dev/null 2>&1 || { echo "No runkay-beta-api image on the server yet: run a full deploy (without --env-only)." >&2; exit 1; }'
# minka-api is the container's name before the internal rename: it holds the same port.
"${SSH[@]}" 'docker rm -f runkay-api minka-api >/dev/null 2>&1 || true; docker run -d --name runkay-api --restart unless-stopped --memory 700m -p 127.0.0.1:4000:4000 --env-file /opt/runkay/api.env runkay-beta-api:latest >/dev/null'
for _ in $(seq 1 30); do
  sleep 5
  if curl -fsS "$BETA_API_URL/api/health" >/dev/null 2>&1; then
    echo "API healthy."
    # Leftovers from before the internal rename, no longer needed once runkay-api answers.
    "${SSH[@]}" 'docker image rm minka-beta-api:latest >/dev/null 2>&1 || true; rm -f /opt/minka/api.env; rmdir /opt/minka 2>/dev/null || true'
    exit 0
  fi
done
echo "The API did not become healthy: check with ssh root@$BETA_API_HOST docker logs runkay-api" >&2
exit 1
