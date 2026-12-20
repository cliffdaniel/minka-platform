#!/usr/bin/env bash
# Renames the local PostgreSQL databases and role from before the internal rename (minka…) to runkay…,
# in the Compose «postgres» service. Only for a local setup: the production database (Neon) keeps its
# name (docs/rename-internal-runkay/INSTRUCTIONS.md, section 2 C.4). Nothing is ever dropped.
#
#   scripts/rename-local-db.sh [--dry-run]
#
# 1. Backs up every database whose name starts with «minka» with `scripts/backup.sh --db-only`, into
#    backups/rename-local-db-<date>/<database>/. Stops if any backup fails.
# 2. Renames each of them to runkay… (minka_db → runkay_db, minka_demo → runkay_demo), closing the
#    other connections to it first. One whose new name already exists is left as it is.
# 3. Renames the role «minka» to «runkay» (unless «runkay» already exists). A SCRAM password survives a
#    rename; an MD5 one is cleared, so then the script sets it again from RUNKAY_DB_PASSWORD (required
#    in that case, read from the environment and never printed). PostgreSQL cannot rename the role of
#    the current session, so a temporary superuser does it and is removed right after.
#
# Afterwards: set POSTGRES_USER=runkay, POSTGRES_DB=runkay_db and the DATABASE_URL user and database in
# .env, then `docker compose up -d postgres` so the container's health check uses the new names.
set -euo pipefail
cd "$(dirname "$0")/.."

dry_run=false
[ "${1:-}" = "--dry-run" ] && dry_run=true

OLD_PREFIX=minka
NEW_PREFIX=runkay
OLD_ROLE=minka
NEW_ROLE=runkay
TEMP_ROLE=runkay_rename_tmp

fail() { echo "✗ $*" >&2; exit 1; }

docker compose ps --status running --services 2> /dev/null | grep -qx postgres ||
    fail "The Compose «postgres» service is not running: start it with docker compose up -d postgres."

# Run SQL from stdin as a role, on the maintenance database. Output: one row per line, no headers.
sql_as() {
    local role="$1"
    docker compose exec -T postgres psql -U "$role" -d postgres -v ON_ERROR_STOP=1 -qAt
}
role_exists() { [ "$(echo "SELECT 1 FROM pg_roles WHERE rolname = '$2'" | sql_as "$1")" = "1" ]; }

# Connect as whichever of the two roles exists (the script can run again after a partial run).
if docker compose exec -T postgres psql -U "$NEW_ROLE" -d postgres -qAtc 'SELECT 1' > /dev/null 2>&1; then
    admin="$NEW_ROLE"
elif docker compose exec -T postgres psql -U "$OLD_ROLE" -d postgres -qAtc 'SELECT 1' > /dev/null 2>&1; then
    admin="$OLD_ROLE"
else
    fail "Neither the role $NEW_ROLE nor $OLD_ROLE can connect to the postgres service."
fi

mapfile -t databases < <(echo "SELECT datname FROM pg_database WHERE datname LIKE '${OLD_PREFIX}%' AND NOT datistemplate ORDER BY 1" | sql_as "$admin")
rename_role=false
if [ "$admin" = "$OLD_ROLE" ] && ! role_exists "$admin" "$NEW_ROLE"; then rename_role=true; fi

md5_password=false
if $rename_role; then
    [ "$(echo "SELECT left(rolpassword, 3) = 'md5' FROM pg_authid WHERE rolname = '$OLD_ROLE'" | sql_as "$admin")" = "t" ] && md5_password=true
    if $md5_password && [ -z "${RUNKAY_DB_PASSWORD:-}" ]; then
        fail "The role $OLD_ROLE has an MD5 password, which the rename clears: run again with RUNKAY_DB_PASSWORD set to it (the value of POSTGRES_PASSWORD in .env)."
    fi
fi

echo "Databases to rename: ${#databases[@]}"
for db in "${databases[@]}"; do echo "  $db → ${NEW_PREFIX}${db#"$OLD_PREFIX"}"; done
if $rename_role; then echo "Role: $OLD_ROLE → $NEW_ROLE (password stored as $($md5_password && echo MD5, set again || echo SCRAM, kept))"; fi
if [ "${#databases[@]}" -eq 0 ] && ! $rename_role; then echo "✓ Nothing to rename."; exit 0; fi
if $dry_run; then echo "(--dry-run: nothing changed)"; exit 0; fi

# ─── 1. Backups ───────────────────────────────────────────────────────────────────────────────────
out="backups/rename-local-db-$(date -u +%Y%m%dT%H%M%SZ)"
for db in "${databases[@]}"; do
    echo "→ Backup of $db"
    POSTGRES_USER="$admin" POSTGRES_DB="$db" scripts/backup.sh --db-only "$out/$db" > /dev/null ||
        fail "The backup of $db failed: nothing was renamed."
done
echo "✓ Backups in $out"

# ─── 2. Databases ─────────────────────────────────────────────────────────────────────────────────
for db in "${databases[@]}"; do
    new="${NEW_PREFIX}${db#"$OLD_PREFIX"}"
    if [ "$(echo "SELECT 1 FROM pg_database WHERE datname = '$new'" | sql_as "$admin")" = "1" ]; then
        echo "⚠ $new already exists: $db stays as it is." >&2
        continue
    fi
    renamed=false
    for _ in 1 2 3; do
        if sql_as "$admin" > /dev/null <<SQL
SELECT pg_terminate_backend(pid) FROM pg_stat_activity WHERE datname = '$db' AND pid <> pg_backend_pid();
ALTER DATABASE "$db" RENAME TO "$new";
SQL
        then renamed=true; break; fi
        sleep 1
    done
    $renamed || fail "Could not rename $db (something keeps connecting to it). The databases renamed so far keep their new names."
    echo "✓ $db → $new"
done

# ─── 3. Role ──────────────────────────────────────────────────────────────────────────────────────
if $rename_role; then
    echo "CREATE ROLE $TEMP_ROLE SUPERUSER LOGIN" | sql_as "$OLD_ROLE" > /dev/null
    sql_as "$TEMP_ROLE" > /dev/null <<SQL
SELECT pg_terminate_backend(pid) FROM pg_stat_activity WHERE usename = '$OLD_ROLE' AND pid <> pg_backend_pid();
ALTER ROLE "$OLD_ROLE" RENAME TO "$NEW_ROLE";
SQL
    echo "DROP ROLE $TEMP_ROLE" | sql_as "$NEW_ROLE" > /dev/null
    if $md5_password; then
        # Through stdin, never in a command line: psql's \set takes '' for a quote and \\ for a backslash.
        escaped="${RUNKAY_DB_PASSWORD//\\/\\\\}"
        escaped="${escaped//\'/\'\'}"
        printf '%s\n' "\\set pw '$escaped'" "ALTER ROLE \"$NEW_ROLE\" PASSWORD :'pw';" | sql_as "$NEW_ROLE" > /dev/null
        echo "✓ Role $OLD_ROLE → $NEW_ROLE (password set again)"
    else
        echo "✓ Role $OLD_ROLE → $NEW_ROLE (SCRAM password kept)"
    fi
fi

echo "Next: in .env set POSTGRES_USER=$NEW_ROLE, POSTGRES_DB=${NEW_PREFIX}_db and the user and database of DATABASE_URL, keep the password (if .env has no POSTGRES_PASSWORD, add the old default minka_secret), then run docker compose up -d postgres."
