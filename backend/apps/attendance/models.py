from django.db import models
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
