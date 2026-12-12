from django.db import models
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
