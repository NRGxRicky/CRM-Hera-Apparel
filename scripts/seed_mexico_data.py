import os
import django
import datetime
from decimal import Decimal

# Set up Django environment
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'core.settings')
django.setup()

# Assuming you have an app named 'payroll' with these models
# Replace these imports with your actual model paths once defined
# from payroll.models import ISRTable, IMSSRate, UMA, Holiday, VacationTable

def seed_uma_2024():
    print("Seeding UMA 2024...")
    # UMA.objects.update_or_create(
    #     year=2024,
    #     defaults={
    #         'daily_value': Decimal('108.57'),
    #         'monthly_value': Decimal('3300.53'),
    #         'annual_value': Decimal('39606.36'),
    #         'effective_date': datetime.date(2024, 2, 1)
    #     }
    # )
    print("UMA 2024 seeded. (mocked, uncomment models to apply)")

def seed_imss_rates():
    print("Seeding IMSS rates...")
    imss_data = [
        {"branch": "Enfermedades y Maternidad (Cuota Fija)", "employer_rate": Decimal('20.40'), "employee_rate": Decimal('0.00'), "base": "UMA"},
        {"branch": "Enfermedades y Maternidad (Excedente 3 UMA)", "employer_rate": Decimal('1.10'), "employee_rate": Decimal('0.40'), "base": "SBC"},
        {"branch": "Enfermedades y Maternidad (Prestaciones en Dinero)", "employer_rate": Decimal('0.70'), "employee_rate": Decimal('0.25'), "base": "SBC"},
        {"branch": "Enfermedades y Maternidad (Gastos Médicos Pensionados)", "employer_rate": Decimal('1.05'), "employee_rate": Decimal('0.375'), "base": "SBC"},
        {"branch": "Invalidez y Vida", "employer_rate": Decimal('1.75'), "employee_rate": Decimal('0.625'), "base": "SBC"},
        {"branch": "Retiro", "employer_rate": Decimal('2.00'), "employee_rate": Decimal('0.00'), "base": "SBC"},
        {"branch": "Cesantía en Edad Avanzada y Vejez", "employer_rate": Decimal('3.150'), "employee_rate": Decimal('1.125'), "base": "SBC"}, # Note: Employer rate is variable based on SBC in 2024, using base representation
        {"branch": "Guarderías y Prestaciones Sociales", "employer_rate": Decimal('1.00'), "employee_rate": Decimal('0.00'), "base": "SBC"},
        {"branch": "Infonavit", "employer_rate": Decimal('5.00'), "employee_rate": Decimal('0.00'), "base": "SBC"},
    ]
    # for data in imss_data:
    #     IMSSRate.objects.update_or_create(branch=data['branch'], defaults=data)
    print("IMSS rates seeded. (mocked)")

def seed_isr_monthly_2024():
    print("Seeding ISR Monthly 2024 (Art. 96 LISR)...")
    isr_monthly = [
        {"lower_limit": Decimal('0.01'), "upper_limit": Decimal('746.04'), "fixed_quota": Decimal('0.00'), "percentage": Decimal('1.92')},
        {"lower_limit": Decimal('746.05'), "upper_limit": Decimal('6332.05'), "fixed_quota": Decimal('14.32'), "percentage": Decimal('6.40')},
        {"lower_limit": Decimal('6332.06'), "upper_limit": Decimal('11128.01'), "fixed_quota": Decimal('371.83'), "percentage": Decimal('10.88')},
        {"lower_limit": Decimal('11128.02'), "upper_limit": Decimal('12935.82'), "fixed_quota": Decimal('893.63'), "percentage": Decimal('16.00')},
        {"lower_limit": Decimal('12935.83'), "upper_limit": Decimal('15487.71'), "fixed_quota": Decimal('1182.88'), "percentage": Decimal('17.92')},
        {"lower_limit": Decimal('15487.72'), "upper_limit": Decimal('31236.49'), "fixed_quota": Decimal('1640.18'), "percentage": Decimal('21.36')},
        {"lower_limit": Decimal('31236.50'), "upper_limit": Decimal('49233.00'), "fixed_quota": Decimal('5004.12'), "percentage": Decimal('23.52')},
        {"lower_limit": Decimal('49233.01'), "upper_limit": Decimal('93993.90'), "fixed_quota": Decimal('9236.89'), "percentage": Decimal('30.00')},
        {"lower_limit": Decimal('93993.91'), "upper_limit": Decimal('125325.20'), "fixed_quota": Decimal('22665.17'), "percentage": Decimal('32.00')},
        {"lower_limit": Decimal('125325.21'), "upper_limit": Decimal('375975.61'), "fixed_quota": Decimal('32691.18'), "percentage": Decimal('34.00')},
        {"lower_limit": Decimal('375975.62'), "upper_limit": Decimal('99999999.99'), "fixed_quota": Decimal('117912.32'), "percentage": Decimal('35.00')},
    ]
    # for data in isr_monthly:
    #     ISRTable.objects.update_or_create(period='monthly', lower_limit=data['lower_limit'], defaults=data)
    print("ISR Monthly 2024 seeded. (mocked)")

def seed_mexican_holidays_2024():
    print("Seeding Mexican Holidays (Art. 74 LFT)...")
    holidays = [
        {"date": datetime.date(2024, 1, 1), "name": "Año Nuevo", "mandatory": True},
        {"date": datetime.date(2024, 2, 5), "name": "Día de la Constitución Mexicana", "mandatory": True},
        {"date": datetime.date(2024, 3, 18), "name": "Natalicio de Benito Juárez (Tercer lunes de marzo)", "mandatory": True},
        {"date": datetime.date(2024, 5, 1), "name": "Día del Trabajo", "mandatory": True},
        {"date": datetime.date(2024, 9, 16), "name": "Día de la Independencia", "mandatory": True},
        {"date": datetime.date(2024, 10, 1), "name": "Transmisión del Poder Ejecutivo Federal", "mandatory": True}, # New in 2024
        {"date": datetime.date(2024, 11, 18), "name": "Día de la Revolución Mexicana (Tercer lunes de noviembre)", "mandatory": True},
        {"date": datetime.date(2024, 12, 25), "name": "Navidad", "mandatory": True},
    ]
    # for h in holidays:
    #     Holiday.objects.update_or_create(date=h['date'], defaults=h)
    print("Mexican holidays seeded. (mocked)")

def seed_vacation_days_art_76():
    print("Seeding Vacation Days (Art. 76 LFT)...")
    vacations = [
        {"years_of_service": 1, "days": 12},
        {"years_of_service": 2, "days": 14},
        {"years_of_service": 3, "days": 16},
        {"years_of_service": 4, "days": 18},
        {"years_of_service": 5, "days": 20},
        # Adds 2 days for every 5 years after year 5
        {"years_of_service": 6, "days": 22},
        {"years_of_service": 11, "days": 24},
        {"years_of_service": 16, "days": 26},
        {"years_of_service": 21, "days": 28},
        {"years_of_service": 26, "days": 30},
        {"years_of_service": 31, "days": 32},
    ]
    # for v in vacations:
    #     VacationTable.objects.update_or_create(years_of_service=v['years_of_service'], defaults=v)
    print("Vacation days seeded. (mocked)")

if __name__ == '__main__':
    print("Starting Mexican Data Seeding...")
    seed_uma_2024()
    seed_imss_rates()
    seed_isr_monthly_2024()
    seed_mexican_holidays_2024()
    seed_vacation_days_art_76()
    print("Seeding completed successfully.")
