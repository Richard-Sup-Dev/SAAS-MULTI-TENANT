#!/bin/bash
# rollback.sh - Rollback the SaaS multi-tenant stack to the previous stable version
# Usage: ./rollback.sh [service]

set -e

SERVICE=$1

if [ -z "$SERVICE" ]; then
  echo "Rolling back all services (backend, frontend, db, monitoring) via Docker Compose..."
  docker-compose -f docker-compose.yml down
  echo "Starting previous stable images (if tagged as 'previous')..."
  docker-compose -f docker-compose.yml -f docker-compose.rollback.yml up -d --remove-orphans
else
  echo "Rolling back service: $SERVICE via Docker Compose..."
  docker-compose -f docker-compose.yml stop $SERVICE
  echo "Starting previous stable image for $SERVICE (if tagged as 'previous')..."
  docker-compose -f docker-compose.yml -f docker-compose.rollback.yml up -d $SERVICE
fi

echo "Rollback complete."
