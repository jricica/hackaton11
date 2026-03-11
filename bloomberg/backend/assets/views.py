from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Asset
from .serializers import AssetSerializer
import yfinance as yf

class AssetViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Asset.objects.all()
    serializer_class = AssetSerializer
    permission_classes = [IsAuthenticated]

    @action(detail=True, methods=['get'])
    def history(self, request, pk=None):
        asset = self.get_object()
        period = request.query_params.get('period', '1d')
        interval = request.query_params.get('interval', '1m')
        
        try:
            ticker = yf.Ticker(asset.symbol)
            hist = ticker.history(period=period, interval=interval)
            
            data = []
            for date, row in hist.iterrows():
                data.append({
                    'time': str(date),
                    'price': row['Close'],
                    'volume': row['Volume']
                })
            
            return Response(data)
        except Exception as e:
            return Response({'error': str(e)}, status=500)
