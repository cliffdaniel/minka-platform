#!/usr/bin/env bash
# Runs on the beta API server every two minutes (runkay-publisher.timer). It only makes outgoing
# connections. When the private repository runkay-releases has a new commit, it builds that API, dumps the
# database, migrates and starts it. If the new API is not healthy it goes back to the previous image.
#
# Installed by install.sh, and never updated by a release. Each release is tried once. The outcome goes to
# the table runkay_ops.publications of the beta database, without secrets.
set -euo pipefail
umask 077
APP="${RUNKAY_HOME:-/opt/runkay}"
DIR="$APP/publisher"
ENV_FILE="$APP/api.env"
REPO=runkay-beta-api
CONTAINER=runkay-api
HEALTH=http://127.0.0.1:4000/api/health
TRIES="${HEALTH_TRIES:-30}"
PG=postgres:16-alpine
export GIT_SSH_COMMAND="ssh -i $DIR/key -o IdentitiesOnly=yes -o BatchMode=yes -o ConnectTimeout=20 -o UserKnownHostsFile=$DIR/known_hosts"

exec 9> "$DIR/lock"
flock -n 9 || exit 0

report() { # report <release> <state> <detail>. A failed report never stops a publication.
    docker run --rm -i --env-file "$ENV_FILE" -e R="$1" -e S="$2" -e D="${3:0:500}" $PG \
        sh -c 'psql "$DATABASE_URL" -qX -v ON_ERROR_STOP=1 -v r="$R" -v s="$S" -v d="$D"' >/dev/null 2>&1 \
        <<< "INSERT INTO runkay_ops.publications (release, state, detail) VALUES (:'r', :'s', :'d');" || true
    echo "$2: $3"
}

start() {
    docker rm -f "$CONTAINER" >/dev/null 2>&1 || true
    docker run -d --name "$CONTAINER" --restart unless-stopped --memory 700m \
        -p 127.0.0.1:4000:4000 --env-file "$ENV_FILE" "$1" >/dev/null
}

healthy() {
    for _ in $(seq 1 "$TRIES"); do
        sleep 5
        if curl -fsS -m 5 "$HEALTH" >/dev/null 2>&1; then return 0; fi
    done
    return 1
}

git -C "$DIR/releases" fetch -q --depth 1 origin main 2>/dev/null || exit 0 # No access or nothing published yet.
NEW="$(git -C "$DIR/releases" rev-parse FETCH_HEAD)"
[[ "$NEW" != "$(cat "$DIR/last" 2>/dev/null || true)" ]] || exit 0
echo "$NEW" > "$DIR/last"
ID="${NEW:0:7}"
IMAGE="$REPO:release-$ID"
STEP="reading the release"
SWITCHED=false
WORK="$(mktemp -d)"

finish() {
    local code=$?
    rm -rf "$WORK"
    if [[ $code -ne 0 ]] && ! $SWITCHED; then
        report "$ID" failed "Stopped while $STEP. The API that was running was not touched."
    fi
}
trap finish EXIT

git -C "$DIR/releases" show "$NEW:release.json" > "$WORK/release.json"
git -C "$DIR/releases" show "$NEW:release.tar.gz" > "$WORK/release.tar.gz"
SUM="$(sed -n 's/.*"sha256":"\([0-9a-f]\{64\}\)".*/\1/p' "$WORK/release.json")"
echo "$SUM  $WORK/release.tar.gz" | sha256sum -c --quiet
mkdir "$WORK/context"
tar -xzf "$WORK/release.tar.gz" -C "$WORK/context" --no-same-owner
chmod -R u=rwX,go=rX "$WORK/context"
report "$ID" started "$(cat "$WORK/release.json")"

STEP="checking the free disk space (3 GB)"
[[ "$(df --output=avail -k "$APP" | tail -n 1)" -gt 3145728 ]]

STEP="building the image"
# The classic builder is the one that can limit its memory, so the running API keeps its own.
DOCKER_BUILDKIT=0 docker build --memory 600m --memory-swap 1600m ${BUILD_OPTIONS:-} \
    -t "$IMAGE" "$WORK/context" > "$DIR/build.log" 2>&1

STEP="backing up the database"
mkdir -p "$APP/backups"
DUMP="$APP/backups/runkay-db-$(date -u +%Y%m%dT%H%M%SZ).dump"
docker run --rm --env-file "$ENV_FILE" $PG \
    sh -c 'pg_dump --format=custom --no-owner --no-privileges "$DATABASE_URL"' > "$DUMP"
TABLES="$(docker run --rm -i $PG pg_restore --list < "$DUMP" | grep -c 'TABLE DATA')"
report "$ID" backed-up "$(basename "$DUMP"), $TABLES tables"

STEP="looking for the running API"
PREVIOUS="$(docker inspect -f '{{.Image}}' "$CONTAINER")"
BACK="$REPO:before-$ID"
docker tag "$PREVIOUS" "$BACK"

STEP="running the migrations"
docker run --rm --env-file "$ENV_FILE" "$IMAGE" node dist/scripts/migrate.js > "$DIR/migrate.log" 2>&1

STEP="starting the new API"
SWITCHED=true
if start "$IMAGE" && healthy; then
    docker tag "$IMAGE" "$REPO:latest"
    report "$ID" live "Rollback image: $BACK"
    exit 0
fi
docker logs --tail 50 "$CONTAINER" > "$DIR/failed.log" 2>&1 || true
if start "$BACK" && healthy; then
    report "$ID" rolled-back "The new API was not healthy. $BACK is running again."
else
    report "$ID" down "Neither $IMAGE nor $BACK is healthy."
fi
exit 1
