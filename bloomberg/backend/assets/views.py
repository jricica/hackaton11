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

    @action(detail=True, methods=['get'])
    def metrics(self, request, pk=None):
        asset = self.get_object()
        try:
            ticker = yf.Ticker(asset.symbol)
            info = ticker.info
            
            # Extraer features o métricas relevantes
            data = {
                'Market Cap': info.get('marketCap', 'N/A'),
                'Trailing P/E': info.get('trailingPE', 'N/A'),
                'Forward P/E': info.get('forwardPE', 'N/A'),
                'Dividend Yield': info.get('dividendYield', 'N/A'),
                'Beta': info.get('beta', 'N/A'),
                '52 Week High': info.get('fiftyTwoWeekHigh', 'N/A'),
                '52 Week Low': info.get('fiftyTwoWeekLow', 'N/A')
            }
            return Response(data)
        except Exception as e:
            return Response({'error': str(e)}, status=500)

    @action(detail=False, methods=['get'])
    def top_movers(self, request):
        # En un hackathon, podemos simular el top_movers con algunos activos reales
        assets = Asset.objects.all()[:5]
        data = []
        for asset in assets:
            try:
                ticker = yf.Ticker(asset.symbol)
                info = ticker.info
                data.append({
                    'symbol': asset.symbol,
                    'name': asset.name,
                    'price': info.get('regularMarketPrice', asset.last_price),
                    'change': info.get('regularMarketChangePercent', 0),
                    'vol': info.get('regularMarketVolume', 'N/A')
                })
            except:
                data.append({
                    'symbol': asset.symbol,
                    'name': asset.name,
                    'price': asset.last_price,
                    'change': 0,
                    'vol': 'N/A'
                })
        return Response(data)

    @action(detail=False, methods=['get'])
    def indices(self, request):
        symbols = {'S&P 500': '^GSPC', 'NASDAQ': '^IXIC', 'DOW JONES': '^DJI', 'RUSSELL 2000': '^RUT'}
        data = []
        for name, sym in symbols.items():
            try:
                ticker = yf.Ticker(sym)
                info = ticker.info
                data.append({
                    'name': name,
                    'value': info.get('regularMarketPrice', 0) or info.get('previousClose', 0),
                    'change': info.get('regularMarketChangePercent', 0)
                })
            except:
                data.append({'name': name, 'value': 0, 'change': 0})
        return Response(data)

