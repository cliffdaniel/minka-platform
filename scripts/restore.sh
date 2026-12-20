#!/usr/bin/env bash
# Restaura un respaldo de scripts/backup.sh en una base NUEVA, sin tocar la que está en uso.
#
#   scripts/restore.sh <runkay-db-….dump> <base-nueva> [<runkay-storage-….tar.gz> <carpeta-nueva>]
#
# Acepta también los respaldos de antes del cambio de nombre interno (minka-db-….dump y minka-….sha256).
#
# - Crea <base-nueva> en el servicio «postgres» de Compose (falla si ya existe: nunca sobrescribe) y
#   carga el respaldo. Con RUNKAY_RESTORE_DATABASE_URL apunta a otro servidor (la URL de su base
#   «postgres» o de otra que permita CREATE DATABASE).
# - Si se pasa el respaldo de archivos, lo extrae en <carpeta-nueva>, que debe no existir o estar
#   vacía.
# - Verifica las sumas SHA-256 de los archivos que se pasan si está el .sha256 junto al respaldo de la
#   base (no hace falta copiar el de archivos para restaurar solo la base).
# - Antes de crear la base revisa la carpeta, el .tar.gz, las sumas, la URL y que el .dump se pueda
#   leer (pg_restore --list). Un .dump que pasa esa revisión y falla a la mitad de la carga (por
#   ejemplo, sin espacio) deja la base nueva a medias: bórrala antes de reintentar.
# - Las rutas relativas se toman desde la carpeta donde se llama al script.
#
# Para pasar a usar lo restaurado: apunta DATABASE_URL a <base-nueva> y monta <carpeta-nueva> como
# RUNKAY_STORAGE_DIR (ver docs/despliegue.md, «Restaurar»). La base anterior queda intacta.
set -euo pipefail

usage='Uso: scripts/restore.sh <respaldo.dump> <base-nueva> [<archivos.tar.gz> <carpeta-nueva>]'
# Las rutas se toman desde la carpeta de quien llama, antes de pasar a la raíz del repositorio.
dump="$(realpath -m -- "${1:?$usage}")"
target="${2:?Falta el nombre de la base nueva}"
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

# ─── Todo lo que puede fallar se revisa antes de crear la base ───────────────────────────────────
[[ "$target" =~ ^[a-z_][a-z0-9_]{0,62}$ ]] || fail "Nombre de base inválido: usa minúsculas, números y _."
[ -s "$dump" ] || fail "No existe o está vacío: $dump"
if [ -n "$storage" ]; then
    [ -n "$storage_dir" ] || fail "Falta la carpeta donde extraer los archivos."
    [ -s "$storage" ] || fail "No existe o está vacío: $storage"
    tar -tzf "$storage" > /dev/null || fail "No se puede leer el respaldo de archivos: $storage"
    [ ! -e "$storage_dir" ] || [ -d "$storage_dir" ] || fail "$storage_dir existe y no es una carpeta."
    mkdir -p "$storage_dir" 2> /dev/null || fail "No se puede crear la carpeta $storage_dir."
    [ -r "$storage_dir" ] && [ -w "$storage_dir" ] && [ -x "$storage_dir" ] || fail "No se puede escribir en $storage_dir."
    [ -z "$(ls -A "$storage_dir")" ] || fail "$storage_dir no está vacía: no se sobrescriben archivos."
fi

# runkay-db-<fecha>.dump → runkay-<fecha>.sha256 (minka-db-… → minka-…, los de antes del cambio de nombre).
dump_name="$(basename "$dump" .dump)"
prefix="${dump_name%%-db-*}"
sums="$(dirname "$dump")/$prefix-${dump_name#*-db-}.sha256"
check_sum() { # Verifica un archivo contra su línea del .sha256, esté en la carpeta que esté.
    local file="$1" line
    line="$(awk -v name="$(basename "$file")" '$2 == name { print; exit }' "$sums")"
    # Sin su línea, el archivo no es de este respaldo (otro día, otro nombre).
    [ -n "$line" ] || fail "$(basename "$sums") no tiene la suma de $(basename "$file"): ¿es de otro respaldo?"
    (cd "$(dirname "$file")" && printf '%s\n' "$line" | sha256sum --check --quiet -) || fail "La suma de $(basename "$file") no coincide."
}
if [ -f "$sums" ]; then
    echo "→ Verificando sumas SHA-256"
    check_sum "$dump"
    if [ -n "$storage" ]; then check_sum "$storage"; fi
fi

target_url=""
if [ -n "${RUNKAY_RESTORE_DATABASE_URL:-}" ]; then
    # postgresql://usuario:clave@servidor:puerto[/base][?opciones] → la misma con /<base-nueva>.
    [[ "$RUNKAY_RESTORE_DATABASE_URL" =~ ^(postgres(ql)?://[^/?]+)(/[^?]*)?(\?.*)?$ ]] ||
        fail "RUNKAY_RESTORE_DATABASE_URL no es una URL postgresql:// válida."
    server="${BASH_REMATCH[1]}"
    options="${BASH_REMATCH[4]}"
    # Un dbname en las opciones manda sobre la ruta: se restauraría en otra base.
    [[ ! "$options" =~ [?\&]dbname= ]] || fail "Quita dbname= de las opciones de RUNKAY_RESTORE_DATABASE_URL."
    target_url="$server/$target$options"
fi

echo "→ Revisando que el respaldo de la base se pueda leer"
if [ -n "$target_url" ]; then
    docker run --rm -i postgres:16-alpine pg_restore --list < "$dump" > /dev/null
else
    docker compose exec -T postgres pg_restore --list < "$dump" > /dev/null
fi || fail "El respaldo de la base está dañado o no es de pg_dump: $dump"

# ─── Restaurar ───────────────────────────────────────────────────────────────────────────────────
echo "→ Creando la base $target y cargando $(basename "$dump")"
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
    echo "→ Extrayendo los archivos en $storage_dir"
    tar -C "$storage_dir" -xzf "$storage"
fi
echo "✓ Restaurado en la base $target${storage:+ y la carpeta $storage_dir}. La base en uso no cambió."
