import os
import sys
import django
from datetime import date
from decimal import Decimal

# Setup Django
sys.path.append(os.path.join(os.path.dirname(__file__), 'backend'))
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings.base')
django.setup()

from apps.accounts.models import User
from apps.organization.models import Company, Branch, Department, Position
from apps.employees.models import Employee
from apps.payroll.models import PeriodoNomina, ReciboNomina
from apps.it_management.models import Device

def seed_database():
    print("[+] Cargando datos reales para la empresa textilera...")

    # 1. Admin User
    admin, _ = User.objects.get_or_create(
        username="admin_rh",
        defaults={
            "email": "rh@textilera.com.mx",
            "first_name": "Gerencia",
            "last_name": "RH",
            "is_staff": True,
            "is_superuser": True
        }
    )
    admin.set_password("Admin123!")
    admin.save()

    # 2. Company & Branch
    company, _ = Company.objects.get_or_create(
        rfc="TEX920415HG8",
        defaults={
            "name": "Planta Textilera MX",
            "legal_name": "Textiles Industriales de Mexico S.A. de C.V.",
            "employer_registration": "Y6810293104"
        }
    )

    branch, _ = Branch.objects.get_or_create(
        company=company,
        name="Planta Principal Tepeji",
        defaults={"address": "Av. Industrias 405, Tepeji, Hgo"}
    )

    # 3. Depts & Positions
    dept_tejido, _ = Department.objects.get_or_create(company=company, name="Planta Tejido y Tenido")
    dept_corte, _ = Department.objects.get_or_create(company=company, name="Corte y Confeccion")
    dept_rh, _ = Department.objects.get_or_create(company=company, name="Administracion y RH")

    pos_op_tenido, _ = Position.objects.get_or_create(department=dept_tejido, title="Tecnico Quimico de Tenido", defaults={"base_salary": Decimal("580.00")})
    pos_sup_corte, _ = Position.objects.get_or_create(department=dept_corte, title="Supervisor de Corte", defaults={"base_salary": Decimal("750.00")})
    pos_costurera, _ = Position.objects.get_or_create(department=dept_corte, title="Costurera Industrial", defaults={"base_salary": Decimal("380.00")})
    pos_rh, _ = Position.objects.get_or_create(department=dept_rh, title="Analista de Recursos Humanos", defaults={"base_salary": Decimal("650.00")})

    # 4. Employees & Users
    empleados_data = [
        ("emp_carlos", "carlos.mendoza@textilera.com.mx", "Carlos", "Mendoza", "MESC920412H89", "MESC920412HDFLVL09", "12948201923", pos_op_tenido, 580.00),
        ("emp_ana", "ana.gomez@textilera.com.mx", "Ana Luisa", "Gomez", "GOGA881103M21", "GOGA881103MDFMNR01", "92837102938", pos_rh, 650.00),
        ("emp_roberto", "roberto.hernandez@textilera.com.mx", "Roberto", "Hernandez", "HERR900115K44", "HERR900115HDFRNS04", "83746201928", pos_sup_corte, 750.00),
        ("emp_maria", "maria.torres@textilera.com.mx", "Maria Elena", "Torres", "TORM940722P10", "TORM940722MDFRRN02", "73645102938", pos_costurera, 380.00),
    ]

    for uname, email, nom, ap, rfc, curp, nss, pos, sal_diario in empleados_data:
        emp_user, _ = User.objects.get_or_create(
            username=uname,
            defaults={"email": email, "first_name": nom, "last_name": ap}
        )
        Employee.objects.get_or_create(
            user=emp_user,
            defaults={
                "position": pos,
                "branch": branch,
                "curp": curp,
                "rfc": rfc,
                "nss": nss,
                "sdi": Decimal(str(sal_diario * 1.0493)),
                "tipo_contrato": "01-Indeterminado",
                "tipo_jornada": "01-Diurna",
                "regimen_fiscal": "601-General"
            }
        )

    # 5. Payroll Period & Receipts
    periodo, _ = PeriodoNomina.objects.get_or_create(
        start_date=date(2026, 8, 1),
        end_date=date(2026, 8, 15),
        defaults={"is_active": True}
    )

    for emp in Employee.objects.all():
        sueldo_quincenal = emp.position.base_salary * 15
        isr = sueldo_quincenal * Decimal("0.108")
        imss = sueldo_quincenal * Decimal("0.027")
        neto = sueldo_quincenal - isr - imss

        ReciboNomina.objects.get_or_create(
            period=periodo,
            employee=emp,
            defaults={
                "gross_total": sueldo_quincenal,
                "net_total": neto
            }
        )

    # 6. IT Devices
    Device.objects.get_or_create(type="Laptop", model="Dell Latitude 5420", serial_number="DL-92831")
    Device.objects.get_or_create(type="Laptop", model="Lenovo ThinkPad E14", serial_number="LN-83719")

    print("[SUCCESS] Base de datos local inicializada con exito con datos reales!")

if __name__ == "__main__":
    seed_database()
