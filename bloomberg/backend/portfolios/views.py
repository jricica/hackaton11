from rest_framework import viewsets, status
from rest_framework.response import Response
from rest_framework.decorators import action
from rest_framework.permissions import IsAuthenticated
from .models import Portfolio, Position, Transaction
from .serializers import PortfolioSerializer, PositionSerializer, TransactionSerializer
from assets.models import Asset
from decimal import Decimal

class PortfolioViewSet(viewsets.ModelViewSet):
    serializer_class = PortfolioSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Portfolio.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

    @action(detail=True, methods=['post'])
    def buy(self, request, pk=None):
        portfolio = self.get_object()
        symbol = request.data.get('symbol')
        quantity = request.data.get('quantity')
        
        try:
            asset = Asset.objects.get(symbol=symbol)
            quantity = Decimal(quantity)
            total_cost = asset.last_price * quantity
            
            if portfolio.balance_virtual < total_cost:
                return Response({'error': 'Insufficient funds'}, status=status.HTTP_400_BAD_REQUEST)
                
            portfolio.balance_virtual -= total_cost
            portfolio.save()
            
            position, created = Position.objects.get_or_create(
                portfolio=portfolio,
                asset=asset,
                defaults={'quantity': quantity, 'purchase_price': asset.last_price}
            )
            
            if not created:
                # Update average price
                total_value = (position.quantity * position.purchase_price) + total_cost
                position.quantity += quantity
                position.purchase_price = total_value / position.quantity
                position.save()
                
            Transaction.objects.create(
                portfolio=portfolio,
                asset=asset,
                transaction_type='BUY',
                quantity=quantity,
                price=asset.last_price
            )
            
            return Response({'status': 'ok', 'message': 'Buy successful'}, status=status.HTTP_200_OK)
        except Asset.DoesNotExist:
            return Response({'error': 'Asset not found'}, status=status.HTTP_404_NOT_FOUND)
        except Exception as e:
            return Response({'error': str(e)}, status=status.HTTP_400_BAD_REQUEST)
