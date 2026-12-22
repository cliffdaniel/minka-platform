#!/usr/bin/env bash
# Restores a backup from scripts/backup.sh into a NEW database, without touching the one in use.
#
#   scripts/restore.sh <runkay-db-….dump> <new-database> [<runkay-storage-….tar.gz> <new-folder>]
#
# - Creates <new-database> in the Compose «postgres» service (fails if it already exists: it never overwrites) and
#   loads the backup. With RUNKAY_RESTORE_DATABASE_URL it points at another server (the URL of its
#   «postgres» database or of another one that allows CREATE DATABASE).
# - If the files backup is passed, it extracts it into <new-folder>, which must not exist or must be
#   empty.
# - Verifies the SHA-256 sums of the files passed if the .sha256 sits next to the database
#   backup (the files' one need not be copied to restore only the database).
# - Before creating the database it checks the folder, the .tar.gz, the sums, the URL and that the .dump can be
#   read (pg_restore --list). A .dump that passes that check and fails halfway through the load (for
#   example, out of space) leaves the new database half-loaded: delete it before retrying.
# - Relative paths are taken from the folder the script is called from.
#
# To start using what was restored: point DATABASE_URL at <new-database> and mount <new-folder> as
# RUNKAY_STORAGE_DIR (see docs/operations/deployment.md, «Restore»). The previous database stays intact.
set -euo pipefail

usage='Usage: scripts/restore.sh <backup.dump> <new-database> [<files.tar.gz> <new-folder>]'
# Paths are taken from the caller's folder, before moving to the repository root.
dump="$(realpath -m -- "${1:?$usage}")"
target="${2:?Missing the name of the new database}"
storage="${3:+$(realpath -m -- "$3")}"
storage_dir="${4:+$(realpath -m -- "$4")}"
cd "$(dirname "$0")/.."

fail() { echo "✗ $*" >&2; exit 1; }

env_value() {
    local name="$1" fallback="$2"
    if [ -n "${!name:-}" ]; then printf '%s' "${!name}"; return; fi
    if [ -f .env ]; then
        local line
        line="$(grep -E "^${name}=" .env | tail -n 1 || true)"
        if [ -n "$line" ]; then printf '%s' "${line#*=}"; return; fi
    fi
    printf '%s' "$fallback"
}

# ─── Everything that can fail is checked before creating the database ───────────────────────────────────
[[ "$target" =~ ^[a-z_][a-z0-9_]{0,62}$ ]] || fail "Invalid database name: use lowercase letters, numbers and _."
[ -s "$dump" ] || fail "Does not exist or is empty: $dump"
if [ -n "$storage" ]; then
    [ -n "$storage_dir" ] || fail "Missing the folder to extract the files into."
    [ -s "$storage" ] || fail "Does not exist or is empty: $storage"
    tar -tzf "$storage" > /dev/null || fail "Cannot read the files backup: $storage"
    [ ! -e "$storage_dir" ] || [ -d "$storage_dir" ] || fail "$storage_dir exists and is not a folder."
    mkdir -p "$storage_dir" 2> /dev/null || fail "Cannot create the folder $storage_dir."
    [ -r "$storage_dir" ] && [ -w "$storage_dir" ] && [ -x "$storage_dir" ] || fail "Cannot write to $storage_dir."
    [ -z "$(ls -A "$storage_dir")" ] || fail "$storage_dir is not empty: files are not overwritten."
fi

# runkay-db-<fecha>.dump → runkay-<fecha>.sha256.
dump_name="$(basename "$dump" .dump)"
sums="$(dirname "$dump")/runkay-${dump_name#runkay-db-}.sha256"
check_sum() { # Verifies a file against its line in the .sha256, whichever folder it is in.
    local file="$1" line
    line="$(awk -v name="$(basename "$file")" '$2 == name { print; exit }' "$sums")"
    # Without its line, the file is not from this backup (another day, another name).
    [ -n "$line" ] || fail "$(basename "$sums") does not have the sum of $(basename "$file"): is it from another backup?"
    (cd "$(dirname "$file")" && printf '%s\n' "$line" | sha256sum --check --quiet -) || fail "The sum of $(basename "$file") does not match."
}
if [ -f "$sums" ]; then
    echo "→ Verificando sumas SHA-256"
    check_sum "$dump"
    if [ -n "$storage" ]; then check_sum "$storage"; fi
fi

target_url=""
if [ -n "${RUNKAY_RESTORE_DATABASE_URL:-}" ]; then
    # postgresql://user:password@server:port[/database][?options] → the same with /<new-database>.
    [[ "$RUNKAY_RESTORE_DATABASE_URL" =~ ^(postgres(ql)?://[^/?]+)(/[^?]*)?(\?.*)?$ ]] ||
        fail "RUNKAY_RESTORE_DATABASE_URL is not a valid postgresql:// URL."
    server="${BASH_REMATCH[1]}"
    options="${BASH_REMATCH[4]}"
    # A dbname in the options takes precedence over the path: it would be restored into another database.
    [[ ! "$options" =~ [?\&]dbname= ]] || fail "Remove dbname= from the options of RUNKAY_RESTORE_DATABASE_URL."
    target_url="$server/$target$options"
fi

echo "→ Checking that the database backup can be read"
if [ -n "$target_url" ]; then
    docker run --rm -i postgres:16-alpine pg_restore --list < "$dump" > /dev/null
else
    docker compose exec -T postgres pg_restore --list < "$dump" > /dev/null
fi || fail "The database backup is damaged or is not from pg_dump: $dump"

# ─── Restaurar ───────────────────────────────────────────────────────────────────────────────────
echo "→ Creating database $target and loading $(basename "$dump")"
if [ -n "$target_url" ]; then
    docker run --rm -i -e PGURL="$RUNKAY_RESTORE_DATABASE_URL" -e TARGET="$target" -e TARGET_URL="$target_url" \
        postgres:16-alpine sh -c '
        set -e
        psql "$PGURL" -v ON_ERROR_STOP=1 -qc "CREATE DATABASE \"$TARGET\""
        pg_restore --no-owner --no-privileges --exit-on-error -d "$TARGET_URL"
    ' < "$dump"
else
    user="$(env_value POSTGRES_USER runkay)"
    docker compose exec -T postgres psql -U "$user" -d postgres -v ON_ERROR_STOP=1 -qc "CREATE DATABASE \"$target\""
    docker compose exec -T postgres pg_restore --no-owner --no-privileges --exit-on-error -U "$user" -d "$target" < "$dump"
fi

if [ -n "$storage" ]; then
    echo "→ Extracting the files into $storage_dir"
    tar -C "$storage_dir" -xzf "$storage"
fi
echo "✓ Restored into database $target${storage:+ and folder $storage_dir}. The database in use did not change."
