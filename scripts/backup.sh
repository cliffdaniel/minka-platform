#!/usr/bin/env bash
# Respaldo de Runkay: la base PostgreSQL (formato custom de pg_dump) y los archivos subidos (logos y fotos).
#
#   scripts/backup.sh [carpeta]          por defecto ./backups
#
# De dónde lee:
# - Base: el servicio «postgres» de Compose con POSTGRES_USER y POSTGRES_DB del .env. Con
#   MINKA_BACKUP_DATABASE_URL (una base administrada, por ejemplo) usa esa URL con el pg_dump de la
#   imagen postgres:16-alpine, sin instalar nada.
# - Archivos: la carpeta /app/storage del contenedor «runkay-backend» (el volumen backend_storage).
#   Con MINKA_BACKUP_STORAGE_DIR, esa carpeta del disco. Con MINKA_STORAGE_PROVIDER=s3 los archivos
#   viven en el bucket y no se copian: el script lo avisa y el bucket se respalda aparte.
#
# Escribe minka-db-<fecha>.dump, minka-storage-<fecha>.tar.gz y sus sumas SHA-256, solo legibles por
# quien los creó. No borra respaldos anteriores. Nunca imprime la URL ni contraseñas.
set -euo pipefail
umask 077

cd "$(dirname "$0")/.."
out="${1:-backups}"
mkdir -p "$out"
stamp="$(date -u +%Y%m%dT%H%M%SZ)"
db_file="$out/minka-db-$stamp.dump"
storage_file="$out/minka-storage-$stamp.tar.gz"

env_value() { # Valor de una variable del .env si no está en el entorno.
    local name="$1" fallback="$2"
    if [ -n "${!name:-}" ]; then printf '%s' "${!name}"; return; fi
    if [ -f .env ]; then
        local line
        line="$(grep -E "^${name}=" .env | tail -n 1 || true)"
        if [ -n "$line" ]; then printf '%s' "${line#*=}"; return; fi
    fi
    printf '%s' "$fallback"
}

echo "→ Base de datos → $db_file"
if [ -n "${MINKA_BACKUP_DATABASE_URL:-}" ]; then
    docker run --rm -e PGURL="$MINKA_BACKUP_DATABASE_URL" postgres:16-alpine \
        sh -c 'pg_dump --format=custom --no-owner --no-privileges "$PGURL"' > "$db_file"
else
    user="$(env_value POSTGRES_USER minka)"
    database="$(env_value POSTGRES_DB minka_db)"
    docker compose exec -T postgres \
        pg_dump --format=custom --no-owner --no-privileges -U "$user" -d "$database" > "$db_file"
fi
[ -s "$db_file" ] || { echo "✗ El respaldo de la base quedó vacío." >&2; exit 1; }

if [ "$(env_value MINKA_STORAGE_PROVIDER disk)" = "s3" ] && [ -z "${MINKA_BACKUP_STORAGE_DIR:-}" ]; then
    (cd "$out" && sha256sum "$(basename "$db_file")" > "minka-$stamp.sha256")
    echo "✓ Respaldo de la base listo: $(du -h "$db_file" | cut -f1)."
    echo "⚠ Los archivos (logos y fotos) están en el bucket S3 y NO entran en este respaldo." >&2
    echo "  Respáldalo aparte con versionado o réplica del bucket (ver docs/despliegue.md, «Respaldos»)." >&2
    exit 0
fi

echo "→ Archivos subidos → $storage_file"
if [ -n "${MINKA_BACKUP_STORAGE_DIR:-}" ]; then
    tar -C "$MINKA_BACKUP_STORAGE_DIR" -czf "$storage_file" .
else
    docker compose exec -T runkay-backend tar -C /app/storage -czf - . > "$storage_file"
fi
if ! tar -tzf "$storage_file" | grep -qv '^\./$'; then
    echo "⚠ El respaldo de archivos no tiene ningún archivo: revisa la carpeta o el proveedor de archivos." >&2
fi

(cd "$out" && sha256sum "$(basename "$db_file")" "$(basename "$storage_file")" > "minka-$stamp.sha256")
echo "✓ Respaldo listo: $(du -h "$db_file" | cut -f1) de base, $(du -h "$storage_file" | cut -f1) de archivos."
echo "  Cópialo fuera de este servidor (ver docs/despliegue.md, «Respaldos»)."
