import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, BrainCircuit, Activity, Network, LineChart } from 'lucide-react';
import { analyticsService } from '../services/api';

export default function AIAnalytics() {
    const [signals, setSignals] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchSignals = async () => {
            const data = await analyticsService.getSignals();
            setSignals(data);
            setIsLoading(false);
        };
        fetchSignals();
    }, []);

    return (
        <div className="w-full animate-in fade-in slide-in-from-bottom-8 duration-1000 space-y-8 flex flex-col h-full">
            <section className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
                <div>
                    <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-2">
                        AI <span className="text-purple-400">Analytics</span>
                    </h2>
                    <p className="text-slate-400 text-sm md:text-base font-medium max-w-2xl">
                        Leverage deep learning algorithms to predict market movements and optimize your strategy.
                    </p>
                </div>
                <div className="flex items-center justify-center space-x-2 bg-purple-500/10 border border-purple-500/30 px-4 py-2 rounded-full">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
                    </span>
                    <span className="text-xs font-bold text-purple-400 tracking-widest uppercase">Engine Active</span>
                </div>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-[#0F172A]/80 border border-[#1E293B] rounded-3xl p-6 flex items-start space-x-4">
                    <div className="p-3 bg-blue-500/10 rounded-xl">
                        <BrainCircuit className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                        <h4 className="text-white font-bold mb-1">Sentiment Analysis</h4>
                        <p className="text-slate-400 text-xs">Scanning 10k+ news sources. Current sentiment is <span className="text-emerald-400 font-bold">Bullish</span>.</p>
                    </div>
                </div>
                <div className="bg-[#0F172A]/80 border border-[#1E293B] rounded-3xl p-6 flex items-start space-x-4">
                    <div className="p-3 bg-fuchsia-500/10 rounded-xl">
                        <Network className="w-6 h-6 text-fuchsia-400" />
                    </div>
                    <div>
                        <h4 className="text-white font-bold mb-1">Pattern Recognition</h4>
                        <p className="text-slate-400 text-xs">Identified 3 fractal patterns corresponding to the 2008 breakout.</p>
                    </div>
                </div>
                <div className="bg-[#0F172A]/80 border border-[#1E293B] rounded-3xl p-6 flex items-start space-x-4">
                    <div className="p-3 bg-amber-500/10 rounded-xl">
                        <LineChart className="w-6 h-6 text-amber-400" />
                    </div>
                    <div>
                        <h4 className="text-white font-bold mb-1">Volatility Predictor</h4>
                        <p className="text-slate-400 text-xs">Expected market volatility increase by 15% in the next 24 hours.</p>
                    </div>
                </div>
            </div>

            <div className="flex-1 flex flex-col md:flex-row gap-8 mt-4 min-h-[500px]">
                <div className="md:w-1/3 flex flex-col space-y-6">
                    <div className="bg-gradient-to-br from-[#0F172A] to-[#1E293B]/50 border border-[#1E293B] rounded-3xl p-8 flex-1 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-[100px]"></div>

                        <h3 className="text-2xl font-black text-white mb-6 relative z-10">Alpha Signals</h3>

                        <div className="space-y-4 relative z-10">
                            {isLoading ? (
                                [...Array(3)].map((_, i) => (
                                    <div key={i} className="h-20 bg-slate-800 animate-pulse rounded-2xl"></div>
                                ))
                            ) : (
                                signals.map((sig: any, i: number) => (
                                    <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: i * 0.1 }} key={sig.asset} className="bg-[#0F172A] border border-[#334155] p-4 rounded-2xl flex justify-between items-center group hover:border-purple-500/50 transition-colors">
                                        <div>
                                            <p className="font-bold text-white text-lg">{sig.asset}</p>
                                            <p className="text-xs text-slate-500 font-medium">Horizon: {sig.timeframe}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className={`font-black text-xs px-2 py-1 rounded mb-1 inline-block ${sig.signal.includes('BUY') ? 'bg-emerald-500/20 text-emerald-400' : sig.signal.includes('SELL') ? 'bg-rose-500/20 text-rose-400' : 'bg-slate-700 text-slate-300'}`}>
                                                {sig.signal}
                                            </p>
                                            <p className="text-xs text-purple-400 font-bold">{sig.conf}% Match</p>
                                        </div>
                                    </motion.div>
                                ))
                            )}
                        </div>

                        <button className="w-full mt-6 py-3 rounded-xl bg-purple-500/20 text-purple-400 font-bold text-sm border border-purple-500/30 hover:bg-purple-500/30 transition-colors relative z-10">
                            Load More Models
                        </button>
                    </div>
                </div>

                <div className="md:w-2/3 flex flex-col">
                    <div className="bg-[#0B0F19]/90 backdrop-blur-3xl border border-[#1E293B] rounded-3xl flex-1 flex flex-col overflow-hidden relative shadow-2xl">
                        <div className="p-6 border-b border-[#1E293B] flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-purple-500/30">
                                    <Sparkles className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-white">Nexus Quant Model v4.2</h3>
                                    <p className="text-xs text-slate-400">Ask any financial or quantitative query</p>
                                </div>
                            </div>
                            <div className="flex space-x-2">
                                <button className="px-3 py-1.5 bg-slate-800 rounded-lg text-xs font-bold text-slate-300 hover:text-white transition-colors">Clear Context</button>
                                <button className="px-3 py-1.5 bg-purple-500/20 border border-purple-500/50 rounded-lg text-xs font-bold text-purple-300">Deep Think</button>
                            </div>
                        </div>

                        <div className="flex-1 p-6 flex flex-col items-center justify-center text-center px-12">
                            <div className="w-24 h-24 mb-6 relative">
                                <div className="absolute inset-0 bg-purple-500 rounded-full animate-ping opacity-20"></div>
                                <div className="absolute inset-0 bg-indigo-500 rounded-full blur-xl opacity-40"></div>
                                <div className="w-full h-full rounded-full border-2 border-purple-500/30 flex items-center justify-center relative z-10 bg-[#0B0F19]">
                                    <Sparkles className="w-10 h-10 text-purple-400" />
                                </div>
                            </div>
                            <h3 className="text-2xl font-black text-white mb-3 tracking-tight">How can I assist your quant strategy?</h3>
                            <p className="text-slate-400 text-sm max-w-md mx-auto mb-8">
                                Query backtests, analyze order flow dynamics, or evaluate multi-leg options strategies using natural language.
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-xl">
                                <button className="bg-slate-800/50 hover:bg-slate-800 border border-[#334155] p-3 rounded-xl text-xs text-slate-300 text-left transition-colors">
                                    "Forecast SPY movements based on latest CPI data."
                                </button>
                                <button className="bg-slate-800/50 hover:bg-slate-800 border border-[#334155] p-3 rounded-xl text-xs text-slate-300 text-left transition-colors">
                                    "Build a delta-neutral options spread for TSLA."
                                </button>
                            </div>
                        </div>

                        <div className="p-4 border-t border-[#1E293B] bg-[#0F172A]/80">
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Type your quantitative query..."
                                    className="w-full bg-[#1E293B] border border-[#334155] focus:border-purple-500/50 rounded-2xl py-4 pl-5 pr-16 text-sm text-white placeholder-slate-500 outline-none shadow-inner"
                                />
                                <button className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-purple-600 hover:bg-purple-500 rounded-xl text-white transition-colors">
                                    <Activity className="w-4 h-4" />
                                </button>
                            </div>
                            <p className="text-center text-[10px] text-slate-500 mt-3 font-medium">Nexus AI may produce inaccurate results. Always verify algorithmic trades.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
