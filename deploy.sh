#!/bin/bash
# deploy.sh - Deploys the SaaS multi-tenant stack to production
# Usage: ./deploy.sh [service]

set -e

SERVICE=$1

if [ -z "$SERVICE" ]; then
  echo "Deploying all services (backend, frontend, db, monitoring) via Docker Compose..."
  docker-compose -f docker-compose.yml pull
  docker-compose -f docker-compose.yml up -d --remove-orphans
else
  echo "Deploying service: $SERVICE via Docker Compose..."
  docker-compose -f docker-compose.yml pull $SERVICE
  docker-compose -f docker-compose.yml up -d $SERVICE
fi

echo "Deployment complete."
