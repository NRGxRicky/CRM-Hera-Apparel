from django.db import models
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
