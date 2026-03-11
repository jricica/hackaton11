import { useEffect, useState, useRef } from 'react';

export interface MarketData {
    symbol: string;
    price: number;
    volume?: number;
    timestamp: number;
}

export function useMarketStream(symbols: string[]) {
    const [data, setData] = useState<Record<string, MarketData>>({});
    const ws = useRef<WebSocket | null>(null);

    useEffect(() => {
        // En producción adaptar a la URL real
        ws.current = new WebSocket('ws://localhost:8000/ws/api/market-stream/');

        ws.current.onmessage = (event) => {
            try {
                const update: MarketData = JSON.parse(event.data);
                if (symbols.includes(update.symbol)) {
                    setData(prev => ({ ...prev, [update.symbol]: update }));
                }
            } catch (err) {
                console.error("Error parsing websocket message", err);
            }
        };

        return () => ws.current?.close();
    }, [symbols]);

    return data;
}
