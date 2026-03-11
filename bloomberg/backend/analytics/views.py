from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
import random

class SignalsView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        assets = ['BTC', 'ETH', 'SOL', 'AAPL', 'NVDA', 'TSLA', 'AMZN']
        signals_types = ['STRONG BUY', 'BUY', 'HOLD', 'SELL', 'STRONG SELL']
        
        data = []
        for i in range(5):
            asset = random.choice(assets)
            assets.remove(asset)
            data.append({
                'asset': asset,
                'signal': random.choice(signals_types),
                'conf': random.randint(60, 98),
                'timeframe': random.choice(['24h', '48h', '7d', '1h'])
            })
        return Response(data)
