import os
from pathlib import Path

base_dir = r"c:\Users\delfi\Documents\RH Hera\backend"
Path(base_dir).mkdir(parents=True, exist_ok=True)

files = {
    'requirements.txt': '''Django>=5.0,<5.1
djangorestframework>=3.14.0
djangorestframework-simplejwt>=5.3.0
django-cors-headers>=4.3.0
django-environ>=0.11.2
psycopg2-binary>=2.9.9
celery>=5.3.6
redis>=5.0.1
gunicorn>=21.2.0
django-auditlog>=3.0.0
cryptography>=42.0.0
''',
    'Dockerfile': '''FROM python:3.11-slim
ENV PYTHONDONTWRITEBYTECODE 1
ENV PYTHONUNBUFFERED 1
WORKDIR /app
COPY requirements.txt /app/
RUN pip install --no-cache-dir -r requirements.txt
COPY . /app/
CMD ["gunicorn", "config.wsgi:application", "--bind", "0.0.0.0:8000"]
''',
    'manage.py': '''#!/usr/bin/env python
import os
import sys

def main():
    os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings.development')
    try:
        from django.core.management import execute_from_command_line
    except ImportError as exc:
        raise ImportError(
            "Couldn't import Django."
        ) from exc
    execute_from_command_line(sys.argv)

if __name__ == '__main__':
    main()
''',
    'config/__init__.py': '',
    'config/settings/__init__.py': '',
    'config/settings/base.py': '''import os
from pathlib import Path
import environ

BASE_DIR = Path(__file__).resolve().parent.parent.parent
env = environ.Env()
environ.Env.read_env(os.path.join(BASE_DIR, '.env'))

SECRET_KEY = env('SECRET_KEY', default='django-insecure-default')
DEBUG = env.bool('DEBUG', default=False)
ALLOWED_HOSTS = env.list('ALLOWED_HOSTS', default=[])

INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    
    'rest_framework',
    'corsheaders',
    'auditlog',
    
    'apps.core',
    'apps.accounts',
    'apps.organization',
    'apps.employees',
    'apps.payroll',
    'apps.attendance',
    'apps.it_management',
    'apps.finance',
]

MIDDLEWARE = [
    'corsheaders.middleware.CorsMiddleware',
    'django.middleware.security.SecurityMiddleware',
    'django.contrib.sessions.middleware.SessionMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
    'auditlog.middleware.AuditlogMiddleware',
]

ROOT_URLCONF = 'config.urls'

TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        'DIRS': [],
        'APP_DIRS': True,
        'OPTIONS': {
            'context_processors': [
                'django.template.context_processors.debug',
                'django.template.context_processors.request',
                'django.contrib.auth.context_processors.auth',
                'django.contrib.messages.context_processors.messages',
            ],
        },
    },
]

WSGI_APPLICATION = 'config.wsgi.application'

DATABASES = {
    'default': env.db('DATABASE_URL', default='sqlite:///db.sqlite3')
}

AUTH_USER_MODEL = 'accounts.User'

LANGUAGE_CODE = 'es-mx'
TIME_ZONE = 'America/Mexico_City'
USE_I18N = True
USE_TZ = True

STATIC_URL = 'static/'
DEFAULT_AUTO_FIELD = 'django.db.models.BigAutoField'

REST_FRAMEWORK = {
    'DEFAULT_AUTHENTICATION_CLASSES': (
        'rest_framework_simplejwt.authentication.JWTAuthentication',
    ),
}
''',
    'config/settings/development.py': '''from .base import *
DEBUG = True
ALLOWED_HOSTS = ['*']
CORS_ALLOW_ALL_ORIGINS = True
''',
    'config/settings/production.py': '''from .base import *
DEBUG = False
# Configure production settings...
''',
    'config/urls.py': '''from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/v1/', include('api.v1.urls')),
]
''',
    'config/wsgi.py': '''import os
from django.core.wsgi import get_wsgi_application
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings.production')
application = get_wsgi_application()
''',
    'config/celery.py': '''import os
from celery import Celery

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings.development')
app = Celery('rh_hera')
app.config_from_object('django.conf:settings', namespace='CELERY')
app.autodiscover_tasks()
''',
    'apps/__init__.py': '',
    
    # CORE
    'apps/core/__init__.py': '',
    'apps/core/apps.py': '''from django.apps import AppConfig
class CoreConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'apps.core'
''',
    'apps/core/models.py': '''from django.db import models

class TimeStampedModel(models.Model):
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        abstract = True
''',
    'apps/core/validators.py': '''import re
from django.core.exceptions import ValidationError

def validate_curp(value):
    if not re.match(r'^[A-Z]{4}\d{6}[HM][A-Z]{5}[A-Z\d]\d$', value):
        raise ValidationError('CURP inválido')

def validate_rfc(value):
    if not re.match(r'^[A-Z&Ñ]{3,4}\d{6}[A-V1-9][A-Z1-9][0-9A]$', value):
        raise ValidationError('RFC inválido')

def validate_nss(value):
    if not re.match(r'^\d{11}$', value):
        raise ValidationError('NSS inválido')
''',

    # ACCOUNTS
    'apps/accounts/__init__.py': '',
    'apps/accounts/apps.py': '''from django.apps import AppConfig
class AccountsConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'apps.accounts'
''',
    'apps/accounts/models.py': '''from django.contrib.auth.models import AbstractUser
from django.db import models
from apps.core.models import TimeStampedModel

class Role(TimeStampedModel):
    name = models.CharField(max_length=50, unique=True)
    description = models.TextField(blank=True)
    
    def __str__(self): return self.name

class User(AbstractUser):
    email = models.EmailField(unique=True)
    role = models.ForeignKey(Role, on_delete=models.SET_NULL, null=True, blank=True)
    
    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['username']
''',

    # ORGANIZATION
    'apps/organization/__init__.py': '',
    'apps/organization/apps.py': '''from django.apps import AppConfig
class OrganizationConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'apps.organization'
''',
    'apps/organization/models.py': '''from django.db import models
from apps.core.models import TimeStampedModel

class Company(TimeStampedModel):
    name = models.CharField(max_length=150)
    legal_name = models.CharField(max_length=150)
    rfc = models.CharField(max_length=13)
    employer_registration = models.CharField(max_length=20, blank=True)
    
    def __str__(self): return self.name

class Branch(TimeStampedModel):
    company = models.ForeignKey(Company, on_delete=models.CASCADE)
    name = models.CharField(max_length=100)
    address = models.TextField()

class Department(TimeStampedModel):
    company = models.ForeignKey(Company, on_delete=models.CASCADE)
    name = models.CharField(max_length=100)

class Position(TimeStampedModel):
    department = models.ForeignKey(Department, on_delete=models.CASCADE)
    title = models.CharField(max_length=100)
    base_salary = models.DecimalField(max_digits=10, decimal_places=2)
''',

    # EMPLOYEES
    'apps/employees/__init__.py': '',
    'apps/employees/apps.py': '''from django.apps import AppConfig
class EmployeesConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'apps.employees'
''',
    'apps/employees/models.py': '''from django.db import models
from apps.core.models import TimeStampedModel
from apps.core.validators import validate_curp, validate_rfc, validate_nss
from apps.accounts.models import User
from apps.organization.models import Position, Branch

class Employee(TimeStampedModel):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    position = models.ForeignKey(Position, on_delete=models.SET_NULL, null=True)
    branch = models.ForeignKey(Branch, on_delete=models.SET_NULL, null=True)
    
    curp = models.CharField(max_length=18, validators=[validate_curp])
    rfc = models.CharField(max_length=13, validators=[validate_rfc])
    nss = models.CharField(max_length=11, validators=[validate_nss])
    
    sdi = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    tipo_contrato = models.CharField(max_length=50)
    tipo_jornada = models.CharField(max_length=50)
    regimen_fiscal = models.CharField(max_length=50)
    
    bank_account_encrypted = models.CharField(max_length=255, blank=True) # Would use EncryptedCharField
    
    def __str__(self): return f"{self.user.get_full_name()}"

class EmergencyContact(TimeStampedModel):
    employee = models.ForeignKey(Employee, on_delete=models.CASCADE)
    name = models.CharField(max_length=150)
    phone = models.CharField(max_length=20)
    relationship = models.CharField(max_length=50)

class EmployeeDocument(TimeStampedModel):
    employee = models.ForeignKey(Employee, on_delete=models.CASCADE)
    document_type = models.CharField(max_length=50)
    file = models.FileField(upload_to='employee_docs/')
''',

    # PAYROLL
    'apps/payroll/__init__.py': '',
    'apps/payroll/apps.py': '''from django.apps import AppConfig
class PayrollConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'apps.payroll'
''',
    'apps/payroll/models.py': '''from django.db import models
from apps.core.models import TimeStampedModel
from apps.employees.models import Employee

class PeriodoNomina(TimeStampedModel):
    start_date = models.DateField()
    end_date = models.DateField()
    is_active = models.BooleanField(default=True)

class ConceptoNomina(TimeStampedModel):
    code = models.CharField(max_length=20, unique=True)
    description = models.CharField(max_length=100)
    type = models.CharField(max_length=20, choices=[('PERCEPCION', 'Percepción'), ('DEDUCCION', 'Deducción')])
    is_taxable = models.BooleanField(default=True)

class ReciboNomina(TimeStampedModel):
    employee = models.ForeignKey(Employee, on_delete=models.CASCADE)
    period = models.ForeignKey(PeriodoNomina, on_delete=models.CASCADE)
    gross_total = models.DecimalField(max_digits=10, decimal_places=2)
    net_total = models.DecimalField(max_digits=10, decimal_places=2)

class TablaISR(TimeStampedModel):
    lower_limit = models.DecimalField(max_digits=10, decimal_places=2)
    upper_limit = models.DecimalField(max_digits=10, decimal_places=2)
    fixed_fee = models.DecimalField(max_digits=10, decimal_places=2)
    percentage = models.DecimalField(max_digits=5, decimal_places=2)
    
class UMA(TimeStampedModel):
    year = models.IntegerField(unique=True)
    daily_value = models.DecimalField(max_digits=8, decimal_places=2)
''',
    'apps/payroll/calculator.py': '''
class NominaCalculator:
    def __init__(self, employee, period):
        self.employee = employee
        self.period = period
        
    def calculate_isr(self, taxable_income):
        # Stub for ISR Art 96 LISR
        return taxable_income * 0.10
        
    def calculate_imss(self, sdi, days_worked):
        # Stub for IMSS
        return sdi * days_worked * 0.02
''',

    # ATTENDANCE
    'apps/attendance/__init__.py': '',
    'apps/attendance/apps.py': '''from django.apps import AppConfig
class AttendanceConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'apps.attendance'
''',
    'apps/attendance/models.py': '''from django.db import models
from apps.core.models import TimeStampedModel
from apps.employees.models import Employee

class AttendanceRecord(TimeStampedModel):
    employee = models.ForeignKey(Employee, on_delete=models.CASCADE)
    check_in = models.DateTimeField()
    check_out = models.DateTimeField(null=True, blank=True)

class VacationRequest(TimeStampedModel):
    employee = models.ForeignKey(Employee, on_delete=models.CASCADE)
    start_date = models.DateField()
    end_date = models.DateField()
    status = models.CharField(max_length=20, default='PENDING')
''',

    # IT MANAGEMENT
    'apps/it_management/__init__.py': '',
    'apps/it_management/apps.py': '''from django.apps import AppConfig
class ItManagementConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'apps.it_management'
''',
    'apps/it_management/models.py': '''from django.db import models
from apps.core.models import TimeStampedModel
from apps.employees.models import Employee

class Device(TimeStampedModel):
    type = models.CharField(max_length=50)
    serial_number = models.CharField(max_length=100, unique=True)
    model = models.CharField(max_length=100)

class DeviceAssignment(TimeStampedModel):
    device = models.ForeignKey(Device, on_delete=models.CASCADE)
    employee = models.ForeignKey(Employee, on_delete=models.CASCADE)
    assigned_date = models.DateField()
    returned_date = models.DateField(null=True, blank=True)
''',

    # FINANCE
    'apps/finance/__init__.py': '',
    'apps/finance/apps.py': '''from django.apps import AppConfig
class FinanceConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'apps.finance'
''',
    'apps/finance/models.py': '''from django.db import models
from apps.core.models import TimeStampedModel
from apps.employees.models import Employee

class ExpenseReport(TimeStampedModel):
    employee = models.ForeignKey(Employee, on_delete=models.CASCADE)
    total_amount = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    status = models.CharField(max_length=20, default='DRAFT')

class ExpenseItem(TimeStampedModel):
    report = models.ForeignKey(ExpenseReport, on_delete=models.CASCADE)
    description = models.CharField(max_length=200)
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    receipt = models.FileField(upload_to='receipts/', null=True, blank=True)
''',

    # API
    'api/__init__.py': '',
    'api/v1/__init__.py': '',
    'api/v1/urls.py': '''from django.urls import path
urlpatterns = [
    # API Routes will go here
]
''',
}

for k, v in files.items():
    p = Path(os.path.join(base_dir, k))
    p.parent.mkdir(parents=True, exist_ok=True)
    with open(p, 'w', encoding='utf-8') as f:
        f.write(v)

print('Backend structure generated successfully.')
