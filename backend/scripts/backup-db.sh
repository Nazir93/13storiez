#!/usr/bin/env bash
# Logical backup of the Postgres database.
# Usage: ./scripts/backup-db.sh [output-dir]
set -euo pipefail

OUT_DIR="${1:-./backups}"
mkdir -p "$OUT_DIR"
STAMP="$(date -u +%Y%m%dT%H%M%SZ)"
FILE="$OUT_DIR/arshaevy-${STAMP}.sql.gz"

: "${PGHOST:=localhost}"
: "${PGPORT:=5432}"
: "${PGUSER:=postgres}"
: "${PGDATABASE:=arshaevy}"

echo "Backing up ${PGDATABASE} @ ${PGHOST}:${PGPORT} -> ${FILE}"
pg_dump --no-owner --format=plain | gzip > "$FILE"
echo "Done."
