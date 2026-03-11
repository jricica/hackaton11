from django.core.management.base import BaseCommand
import asyncio
import yfinance as yf
import json
import redis.asyncio as redis
from channels.layers import get_channel_layer
import time

class Command(BaseCommand):
    help = 'Runs the yfinance websocket listener and publishes to Redis'

    def handle(self, *args, **options):
        self.stdout.write("Starting Market Stream Task...")
        try:
            asyncio.run(self.market_data_worker())
        except KeyboardInterrupt:
            self.stdout.write("Terminated.")

    async def market_data_worker(self):
        channel_layer = get_channel_layer()
        symbols = ["AAPL", "TSLA", "GOOGL", "MSFT", "AMZN"]
        self.stdout.write(f"Subscribing to {symbols}")
        
        async def handler(msg):
            # The exact response format of yfinance websockets can vary (often dicts or sometimes strings if errors).
            if isinstance(msg, dict):
                # We normalize the msg
                symbol = msg.get("id") or msg.get("Symbol")
                price = msg.get("Price") or msg.get("price")
                vol = msg.get("DayVolume") or msg.get("volume", 0)
                ts = msg.get("time") or int(time.time() * 1000)
                
                if symbol and price:
                    data = {
                        "type": "market_update",
                        "message": {
                            "symbol": symbol,
                            "price": price,
                            "volume": vol,
                            "timestamp": ts
                        }
                    }
                    await channel_layer.group_send('market_data', data)

        while True:
            try:
                async with yf.AsyncWebSocket() as ws:
                    await ws.subscribe(symbols)
                    await ws.listen(handler)
            except Exception as e:
                self.stdout.write(f"Connection error: {e}. Reconnecting in 5s...")
                await asyncio.sleep(5)
