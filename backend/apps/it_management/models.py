from django.db import models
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
