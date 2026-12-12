# RH Hera - Sistema de Gestión de Fuerza Laboral

RH Hera es un sistema de gestión de recursos humanos y nómina adaptado a la legislación mexicana.

## Arquitectura

- **Frontend**: Next.js (React)
- **Backend**: Django (Python)
- **Base de Datos**: PostgreSQL 16
- **Caché y Colas**: Redis 7, Celery
- **Servidor Web/Proxy**: Nginx (con Let's Encrypt para SSL)

## Prerrequisitos

- Docker y Docker Compose
- Make (opcional, pero recomendado)

## Configuración Inicial

1. Clona el repositorio.
2. Copia el archivo `.env.example` a `.env` y configura las variables:
   ```bash
   cp .env.example .env
   ```
3. Construye y levanta los contenedores en modo desarrollo:
   ```bash
   make dev
   ```
4. Ejecuta las migraciones:
   ```bash
   make migrate
   ```
5. Siembra los datos iniciales de México (ISR, IMSS, UMA, etc.):
   ```bash
   make seed
   ```

## Comandos Make Disponibles

- `make dev`: Inicia el entorno de desarrollo con hot-reload.
- `make prod`: Inicia el entorno de producción (requiere configuración de Nginx).
- `make build`: Reconstruye las imágenes de Docker.
- `make migrate`: Ejecuta las migraciones de la base de datos.
- `make seed`: Ejecuta el script para poblar la base de datos con tablas ISR, cuotas IMSS, etc.
- `make test`: Ejecuta los tests del backend.
- `make deploy`: Ejecuta el script de despliegue en producción.
- `make backup`: Ejecuta el script de respaldo de base de datos y archivos multimedia.
- `make logs`: Muestra los logs de los contenedores en tiempo real.

## Despliegue en Producción (Hostinger VPS)

El proyecto está optimizado para ejecutarse en un VPS KVM 4 (4 vCPU, 16 GB RAM).

1. Configura el servidor inicial ejecutando como root:
   ```bash
   sudo ./scripts/setup-server.sh
   ```
2. Configura tu dominio en el archivo `.env` (`DOMAIN_NAME=tu-dominio.com`).
3. Ejecuta el despliegue:
   ```bash
   ./scripts/deploy.sh
   ```

## Gestión de Respaldos

Puedes configurar un cron job para ejecutar respaldos automáticos:

```bash
0 2 * * * /ruta/al/proyecto/scripts/backup.sh >> /var/log/rh_hera_backup.log 2>&1
```
