#!/bin/bash
# scripts/deploy.sh
# Deployment script for RH Hera

set -e

echo "🚀 Starting deployment of RH Hera..."

# Ensure we are in the project root directory
cd "$(dirname "$0")/.."

echo "📥 Pulling latest code..."
git pull origin main

echo "🏗️ Building Docker images..."
docker compose -f docker-compose.prod.yml build

echo "🔄 Restarting services..."
docker compose -f docker-compose.prod.yml up -d

echo "🗄️ Running migrations..."
docker compose -f docker-compose.prod.yml exec -T backend python manage.py migrate

echo "📁 Collecting static files..."
docker compose -f docker-compose.prod.yml exec -T backend python manage.py collectstatic --noinput

echo "🧹 Cleaning up unused Docker resources..."
docker system prune -f

echo "✅ Deployment completed successfully!"
