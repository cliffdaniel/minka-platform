#!/usr/bin/env bash
# Restaura un respaldo de scripts/backup.sh en una base NUEVA, sin tocar la que está en uso.
#
#   scripts/restore.sh <minka-db-….dump> <base-nueva> [<minka-storage-….tar.gz> <carpeta-nueva>]
#
# - Crea <base-nueva> en el servicio «postgres» de Compose (falla si ya existe: nunca sobrescribe) y
#   carga el respaldo. Con MINKA_RESTORE_DATABASE_URL apunta a otro servidor (la URL de su base
#   «postgres» o de otra que permita CREATE DATABASE).
# - Si se pasa el respaldo de archivos, lo extrae en <carpeta-nueva>, que debe no existir o estar
#   vacía.
# - Verifica las sumas SHA-256 si está el archivo .sha256 junto al respaldo.
#
# Para pasar a usar lo restaurado: apunta DATABASE_URL a <base-nueva> y monta <carpeta-nueva> como
# MINKA_STORAGE_DIR (ver docs/despliegue.md, «Restaurar»). La base anterior queda intacta.
set -euo pipefail

cd "$(dirname "$0")/.."
dump="${1:?Uso: scripts/restore.sh <respaldo.dump> <base-nueva> [<archivos.tar.gz> <carpeta-nueva>]}"
target="${2:?Falta el nombre de la base nueva}"
storage="${3:-}"
storage_dir="${4:-}"

[[ "$target" =~ ^[a-z_][a-z0-9_]{0,62}$ ]] || { echo "✗ Nombre de base inválido: usa minúsculas, números y _." >&2; exit 1; }
[ -s "$dump" ] || { echo "✗ No existe o está vacío: $dump" >&2; exit 1; }
if [ -n "$storage" ] && [ -z "$storage_dir" ]; then echo "✗ Falta la carpeta donde extraer los archivos." >&2; exit 1; fi

sums="$(dirname "$dump")/minka-$(basename "$dump" .dump | sed 's/^minka-db-//').sha256"
if [ -f "$sums" ]; then
    echo "→ Verificando sumas SHA-256"
    (cd "$(dirname "$dump")" && sha256sum --check --quiet "$(basename "$sums")")
fi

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

echo "→ Creando la base $target y cargando $(basename "$dump")"
if [ -n "${MINKA_RESTORE_DATABASE_URL:-}" ]; then
    docker run --rm -i -e PGURL="$MINKA_RESTORE_DATABASE_URL" -e TARGET="$target" postgres:16-alpine sh -c '
        set -e
        psql "$PGURL" -v ON_ERROR_STOP=1 -qc "CREATE DATABASE \"$TARGET\""
        pg_restore --no-owner --no-privileges --exit-on-error -d "$(echo "$PGURL" | sed -E "s#/[^/?]*([?].*)?\$#/$TARGET\1#")"
    ' < "$dump"
else
    user="$(env_value POSTGRES_USER minka)"
    docker compose exec -T postgres psql -U "$user" -d postgres -v ON_ERROR_STOP=1 -qc "CREATE DATABASE \"$target\""
    docker compose exec -T postgres pg_restore --no-owner --no-privileges --exit-on-error -U "$user" -d "$target" < "$dump"
fi

if [ -n "$storage" ]; then
    if [ -d "$storage_dir" ] && [ -n "$(ls -A "$storage_dir")" ]; then
        echo "✗ $storage_dir no está vacía: no se sobrescriben archivos." >&2; exit 1
    fi
    echo "→ Extrayendo los archivos en $storage_dir"
    mkdir -p "$storage_dir"
    tar -C "$storage_dir" -xzf "$storage"
fi
echo "✓ Restaurado en la base $target${storage:+ y la carpeta $storage_dir}. La base en uso no cambió."
