from django.db import models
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
