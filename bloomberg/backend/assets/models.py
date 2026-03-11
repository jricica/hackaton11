from django.db import models

class Asset(models.Model):
    symbol = models.CharField(max_length=10, unique=True, db_index=True)
    name = models.CharField(max_length=255)
    asset_type = models.CharField(max_length=50, default='Stock') # Stock, ETF, Crypto
    sector = models.CharField(max_length=100, null=True, blank=True)
    market_cap = models.BigIntegerField(null=True, blank=True)
    pe_ratio = models.FloatField(null=True, blank=True)
    beta = models.FloatField(null=True, blank=True)
    last_price = models.DecimalField(max_digits=15, decimal_places=4, null=True, blank=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.symbol} - {self.name}"
