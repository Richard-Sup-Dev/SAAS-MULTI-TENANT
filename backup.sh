#!/bin/bash
# backup.sh - Backup automatizado do banco PostgreSQL
# Uso: ./backup.sh <nome_do_container> <diretorio_destino>

set -e

CONTAINER=${1:-db}
DEST=${2:-/backups}
DATE=$(date +"%Y-%m-%d_%H-%M-%S")
FILE="$DEST/backup_$DATE.sql"

mkdir -p "$DEST"
docker exec "$CONTAINER" pg_dump -U postgres -F c -b -v -f /tmp/backup.dump postgres
docker cp "$CONTAINER":/tmp/backup.dump "$FILE"
echo "Backup salvo em $FILE"
