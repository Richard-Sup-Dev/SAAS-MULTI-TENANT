#!/bin/sh
set -e

# Aguarda o banco ficar disponível
until nc -z db 5432; do
  echo "Aguardando o banco de dados..."
  sleep 2
done

# Roda as migrations
npx prisma migrate deploy

# Sobe o servidor
npm run start
