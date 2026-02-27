#!/bin/bash
# restore.sh - Restaura backup do banco PostgreSQL
# Uso: ./restore.sh <nome_do_container> <arquivo_backup>

set -e

CONTAINER=${1:-db}
BACKUP_FILE=${2}
if [ -z "$BACKUP_FILE" ]; then
  echo "Informe o arquivo de backup para restaurar."
  exit 1
fi

docker cp "$BACKUP_FILE" "$CONTAINER":/tmp/restore.dump
docker exec -e PGPASSWORD=postgres "$CONTAINER" pg_restore -U postgres -d postgres -c /tmp/restore.dump
echo "Restore concluído."
