#!/usr/bin/env bash
# Installs the publisher on the beta API server. Run once as root, from Vultr's web console:
#   curl -fsSL <raw URL of this file> | bash
# Remove it (the API keeps running, backups and images stay):
#   bash /opt/runkay/publisher/install.sh --remove
#
# It creates an SSH key that never leaves the server, and leaves its PUBLIC half in the table
# runkay_ops.publisher_key. The publisher can do nothing until the owner adds that key, read-only, to the
# private repository runkay-releases.
set -euo pipefail
umask 077
APP="${RUNKAY_HOME:-/opt/runkay}"
DIR="$APP/publisher"
UNITS="${UNITS_DIR:-/etc/systemd/system}"
SOURCE="${PUBLISHER_SOURCE:-https://raw.githubusercontent.com/jdanielarenasv/runkay-platform/publisher-v1/scripts/beta/publisher}"
RELEASES="${RELEASES_URL:-git@github.com:jdanielarenasv/runkay-releases.git}"

if [[ "${1:-}" == "--remove" ]]; then
    systemctl disable --now runkay-publisher.timer
    rm -f "$UNITS/runkay-publisher.service" "$UNITS/runkay-publisher.timer" "$DIR/key" "$DIR/key.pub"
    systemctl daemon-reload
    echo "Publicador quitado. La API sigue funcionando."
    exit 0
fi

[[ -f "$APP/api.env" ]] || { echo "Este no es el servidor de Runkay: falta $APP/api.env" >&2; exit 1; }
for tool in git curl docker flock ssh-keygen; do
    command -v "$tool" >/dev/null || { echo "Falta $tool en el servidor." >&2; exit 1; }
done

mkdir -p "$DIR"
curl -fsSL "$SOURCE/publisher.sh" -o "$DIR/publisher.sh"
curl -fsSL "$SOURCE/install.sh" -o "$DIR/install.sh"
[[ -f "$DIR/key" ]] || ssh-keygen -q -t ed25519 -N '' -C runkay-publisher -f "$DIR/key"
# GitHub's published key: https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/githubs-ssh-key-fingerprints
echo 'github.com ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIOMqqnkVzrm0SdG6UOoqKLsabgH5C9okWi0dh2l9GKJl' > "$DIR/known_hosts"
[[ -d "$DIR/releases" ]] || git init -q "$DIR/releases"
git -C "$DIR/releases" remote remove origin 2>/dev/null || true
git -C "$DIR/releases" remote add origin "$RELEASES"

docker run --rm -i --env-file "$APP/api.env" -e K="$(cat "$DIR/key.pub")" postgres:16-alpine \
    sh -c 'psql "$DATABASE_URL" -qX -v ON_ERROR_STOP=1 -v k="$K"' >/dev/null <<'SQL'
CREATE SCHEMA IF NOT EXISTS runkay_ops;
CREATE TABLE IF NOT EXISTS runkay_ops.publications (
    id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    at timestamptz NOT NULL DEFAULT now(),
    release text NOT NULL,
    state text NOT NULL,
    detail text NOT NULL
);
CREATE TABLE IF NOT EXISTS runkay_ops.publisher_key (at timestamptz NOT NULL DEFAULT now(), public_key text NOT NULL);
INSERT INTO runkay_ops.publisher_key (public_key) VALUES (:'k');
SQL

cat > "$UNITS/runkay-publisher.service" <<UNIT
[Unit]
Description=Publishes new Runkay API releases
After=docker.service network-online.target

[Service]
Type=oneshot
ExecStart=/usr/bin/env bash $DIR/publisher.sh
TimeoutStartSec=45min
Nice=10
UNIT
cat > "$UNITS/runkay-publisher.timer" <<UNIT
[Unit]
Description=Looks for new Runkay API releases every two minutes

[Timer]
OnBootSec=2min
OnUnitInactiveSec=2min

[Install]
WantedBy=timers.target
UNIT
systemctl daemon-reload
systemctl enable --now runkay-publisher.timer
echo "LISTO. Escribe «listo» en el chat de Runkay."
