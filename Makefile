.PHONY: help dev prod build migrate seed test deploy backup logs

help:
	@echo "Available commands:"
	@echo "  make dev      - Start development environment"
	@echo "  make prod     - Start production environment"
	@echo "  make build    - Build Docker images"
	@echo "  make migrate  - Run database migrations"
	@echo "  make seed     - Seed Mexican payroll data"
	@echo "  make test     - Run backend tests"
	@echo "  make deploy   - Run deployment script"
	@echo "  make backup   - Run backup script"
	@echo "  make logs     - View Docker logs"

dev:
	docker compose up -d

prod:
	docker compose -f docker-compose.prod.yml up -d

build:
	docker compose build

migrate:
	docker compose exec backend python manage.py migrate

seed:
	docker compose exec backend python scripts/seed_mexico_data.py

test:
	docker compose exec backend python manage.py test

deploy:
	bash scripts/deploy.sh

backup:
	bash scripts/backup.sh

logs:
	docker compose logs -f
