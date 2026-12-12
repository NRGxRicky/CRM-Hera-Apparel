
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
