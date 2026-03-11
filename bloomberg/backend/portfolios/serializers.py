from rest_framework import serializers
from .models import Portfolio, Position, Transaction

class PositionSerializer(serializers.ModelSerializer):
    asset_symbol = serializers.CharField(source='asset.symbol', read_only=True)
    asset_name = serializers.CharField(source='asset.name', read_only=True)
    current_price = serializers.DecimalField(source='asset.last_price', max_digits=15, decimal_places=4, read_only=True)

    class Meta:
        model = Position
        fields = ['id', 'asset_symbol', 'asset_name', 'quantity', 'purchase_price', 'current_price', 'purchase_date']

class PortfolioSerializer(serializers.ModelSerializer):
    positions = PositionSerializer(many=True, read_only=True)
    
    class Meta:
        model = Portfolio
        fields = ['id', 'name', 'balance_virtual', 'positions', 'created_at']

class TransactionSerializer(serializers.ModelSerializer):
    asset_symbol = serializers.CharField(source='asset.symbol', read_only=True)
    
    class Meta:
        model = Transaction
        fields = ['id', 'transaction_type', 'asset_symbol', 'quantity', 'price', 'timestamp']
