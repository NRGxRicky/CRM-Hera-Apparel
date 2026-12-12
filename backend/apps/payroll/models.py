from django.db import models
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
