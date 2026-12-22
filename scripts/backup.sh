#!/usr/bin/env bash
# Runkay backup: the PostgreSQL database (pg_dump custom format) and the uploaded files (logos and photos).
#
#   scripts/backup.sh [folder]          default ./backups
#   scripts/backup.sh --db-only [folder]  database only
#
# Where it reads from:
# - Database: the Compose «postgres» service with POSTGRES_USER and POSTGRES_DB from the .env. With
#   RUNKAY_BACKUP_DATABASE_URL (a managed database, for example) it uses that URL with the pg_dump of the
#   postgres:16-alpine image, installing nothing.
# - Files: the /app/storage folder of the «runkay-backend» container (the backend_storage volume).
#   With RUNKAY_BACKUP_STORAGE_DIR, that folder on the disk. With RUNKAY_STORAGE_PROVIDER=s3 the files
#   live in the bucket and are not copied: the script warns about it and the bucket is backed up separately.
#
# Writes runkay-db-<date>.dump, runkay-storage-<date>.tar.gz and their SHA-256 sums, readable only by
# whoever created them. It does not delete earlier backups. It never prints the URL or passwords.
set -euo pipefail
umask 077

db_only=false
if [ "${1:-}" = "--db-only" ]; then db_only=true; shift; fi
cd "$(dirname "$0")/.."
out="${1:-backups}"
mkdir -p "$out"
stamp="$(date -u +%Y%m%dT%H%M%SZ)"
db_file="$out/runkay-db-$stamp.dump"
storage_file="$out/runkay-storage-$stamp.tar.gz"

env_value() { # Value of a variable from the .env if it is not in the environment.
    local name="$1" fallback="$2"
    if [ -n "${!name:-}" ]; then printf '%s' "${!name}"; return; fi
    if [ -f .env ]; then
        local line
        line="$(grep -E "^${name}=" .env | tail -n 1 || true)"
        if [ -n "$line" ]; then printf '%s' "${line#*=}"; return; fi
    fi
    printf '%s' "$fallback"
}

echo "→ Database → $db_file"
if [ -n "${RUNKAY_BACKUP_DATABASE_URL:-}" ]; then
    docker run --rm -e PGURL="$RUNKAY_BACKUP_DATABASE_URL" postgres:16-alpine \
        sh -c 'pg_dump --format=custom --no-owner --no-privileges "$PGURL"' > "$db_file"
else
    user="$(env_value POSTGRES_USER runkay)"
    database="$(env_value POSTGRES_DB runkay_db)"
    docker compose exec -T postgres \
        pg_dump --format=custom --no-owner --no-privileges -U "$user" -d "$database" > "$db_file"
fi
[ -s "$db_file" ] || { echo "✗ The database backup came out empty." >&2; exit 1; }

if $db_only; then
    (cd "$out" && sha256sum "$(basename "$db_file")" > "runkay-$stamp.sha256")
    echo "✓ Database backup ready (--db-only): $(du -h "$db_file" | cut -f1)."
    exit 0
fi

if [ "$(env_value RUNKAY_STORAGE_PROVIDER disk)" = "s3" ] && [ -z "${RUNKAY_BACKUP_STORAGE_DIR:-}" ]; then
    (cd "$out" && sha256sum "$(basename "$db_file")" > "runkay-$stamp.sha256")
    echo "✓ Database backup ready: $(du -h "$db_file" | cut -f1)."
    echo "⚠ The files (logos and photos) are in the S3 bucket and are NOT part of this backup." >&2
    echo "  Back it up separately with bucket versioning or replication (see docs/operations/deployment.md, «Backups»)." >&2
    exit 0
fi

echo "→ Archivos subidos → $storage_file"
if [ -n "${RUNKAY_BACKUP_STORAGE_DIR:-}" ]; then
    tar -C "$RUNKAY_BACKUP_STORAGE_DIR" -czf "$storage_file" .
else
    docker compose exec -T runkay-backend tar -C /app/storage -czf - . > "$storage_file"
fi
if ! tar -tzf "$storage_file" | grep -qv '^\./$'; then
    echo "⚠ The files backup contains no files: check the folder or the file provider." >&2
fi

(cd "$out" && sha256sum "$(basename "$db_file")" "$(basename "$storage_file")" > "runkay-$stamp.sha256")
echo "✓ Backup ready: $(du -h "$db_file" | cut -f1) of database, $(du -h "$storage_file" | cut -f1) of files."
echo "  Copy it off this server (see docs/operations/deployment.md, «Backups»)."
