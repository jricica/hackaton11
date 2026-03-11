//frontend/src/components
import React, { useEffect, useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { useMarketStream } from '../../hooks/useMarketStream';

interface ChartDataPoint {
  time: string;
  price: number;
}

interface Props {
  symbol: string;
  initialHistory: ChartDataPoint[];
}

export const RealtimeChart: React.FC<Props> = ({ symbol, initialHistory }) => {
  const [chartData, setChartData] = useState<ChartDataPoint[]>([]);
  const streamData = useMarketStream([symbol]);

  useEffect(() => {
    if (initialHistory && initialHistory.length > 0) {
      setChartData(initialHistory);
    }
  }, [initialHistory]);

  useEffect(() => {
    const latestData = streamData[symbol];
    if (latestData) {
      setChartData(prev => {
        // limit history to last 50 points to prevent memory overflow
        const newSeries = prev.length > 50 ? prev.slice(1) : [...prev];
        const timeLab = new Date(latestData.timestamp).toLocaleTimeString();
        return [...newSeries, { time: timeLab, price: latestData.price }];
      });
    }
  }, [streamData, symbol]);

  return (
    <div className="h-80 w-full bg-slate-900/50 backdrop-blur rounded-2xl p-6 border border-slate-700/50 shadow-2xl">
      <h3 className="text-xl font-semibold mb-4 text-emerald-400 font-sans tracking-wide">
        {symbol} <span className="text-sm font-light text-slate-400">Live Chart</span>
      </h3>
      <ResponsiveContainer width="100%" height="85%">
        <AreaChart data={chartData}>
          <defs>
            <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10B981" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <XAxis 
            dataKey="time" 
            stroke="#64748B" 
            tick={{ fill: '#64748B', fontSize: 12 }} 
            tickMargin={10} 
          />
          <YAxis 
            domain={['auto', 'auto']} 
            stroke="#64748B" 
            tick={{ fill: '#64748B', fontSize: 12 }} 
            paddings={{ top: 20, bottom: 20 }}
          />
          <Tooltip 
            contentStyle={{ backgroundColor: '#1E293B', borderColor: '#334155', borderRadius: '8px', color: '#fff' }} 
            itemStyle={{ color: '#10B981', fontWeight: 600 }}
          />
          <Area 
            type="monotone" 
            dataKey="price" 
            stroke="#10B981" 
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#colorPrice)" 
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};
