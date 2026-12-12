import re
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
