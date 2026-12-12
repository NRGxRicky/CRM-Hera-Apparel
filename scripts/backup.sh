#!/bin/bash
# scripts/backup.sh
# Backup script for RH Hera PostgreSQL and Media files

set -e

# Load environment variables
source "$(dirname "$0")/../.env"

BACKUP_DIR="/var/backups/rh_hera"
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
DB_BACKUP_FILE="${BACKUP_DIR}/db_backup_${TIMESTAMP}.sql.gz"
MEDIA_BACKUP_FILE="${BACKUP_DIR}/media_backup_${TIMESTAMP}.tar.gz"

# Ensure backup directory exists
mkdir -p "$BACKUP_DIR"

echo "🔄 Starting backup process for RH Hera..."

# Backup PostgreSQL database
echo "📦 Backing up PostgreSQL database..."
docker compose -f "$(dirname "$0")/../docker-compose.prod.yml" exec -T db pg_dump -U "${DB_USER}" "${DB_NAME}" | gzip > "$DB_BACKUP_FILE"

# Backup Media files
echo "📸 Backing up media files..."
tar -czvf "$MEDIA_BACKUP_FILE" -C "$(dirname "$0")/../backend" media/

echo "☁️ (Optional) Uploading to S3/B2..."
# Example using AWS CLI (uncomment and configure to use)
# aws s3 cp "$DB_BACKUP_FILE" "s3://${BACKUP_BUCKET}/db/"
# aws s3 cp "$MEDIA_BACKUP_FILE" "s3://${BACKUP_BUCKET}/media/"

# Rotate old backups (keep 30 days)
echo "♻️ Rotating old backups (keeping last 30 days)..."
find "$BACKUP_DIR" -name "db_backup_*.sql.gz" -type f -mtime +30 -delete
find "$BACKUP_DIR" -name "media_backup_*.tar.gz" -type f -mtime +30 -delete

echo "✅ Backup completed successfully!"
