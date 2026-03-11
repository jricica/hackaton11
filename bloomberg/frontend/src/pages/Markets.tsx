import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, TrendingUp, TrendingDown, ArrowRight, BarChart2, Star, Sparkles, X, Loader2 } from 'lucide-react';
import { aiService, assetService } from '../services/api';

export default function Markets() {
    const [search, setSearch] = useState('');
    const [indices, setIndices] = useState<any[]>([]);
    const [movers, setMovers] = useState<any[]>([]);
    const [explanation, setExplanation] = useState<string | null>(null);
    const [isExplaining, setIsExplaining] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            const [indicesData, moversData] = await Promise.all([
                assetService.getIndices(),
                assetService.getTopMovers()
            ]);
            setIndices(indicesData);
            setMovers(moversData);
            setIsLoading(false);
        };
        fetchData();
    }, []);

    const handleExplain = async (metric: string) => {
        setIsExplaining(true);
        setExplanation(null);
        const res = await aiService.explainMetric(metric);
        setExplanation(res.explanation);
        setIsExplaining(false);
    };

    return (
        <div className="w-full animate-in fade-in slide-in-from-bottom-8 duration-1000 space-y-8">
            <AnimatePresence>
                {explanation && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
                    >
                        <div className="bg-[#0F172A] border border-cyan-500/30 rounded-3xl p-8 max-w-lg w-full shadow-2xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-4">
                                <button onClick={() => setExplanation(null)} className="p-2 hover:bg-slate-800 rounded-full text-slate-400">
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                            <div className="flex items-center space-x-3 mb-4 text-cyan-400">
                                <Sparkles className="w-6 h-6" />
                                <h3 className="text-xl font-black uppercase tracking-tighter">Market Analysis AI</h3>
                            </div>
                            <p className="text-slate-300 leading-relaxed font-medium">
                                {explanation}
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <section className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
                <div>
                    <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-2">
                        Market <span className="text-cyan-400">Explorer</span>
                    </h2>
                    <p className="text-slate-400 text-sm md:text-base font-medium max-w-xl">
                        Discover opportunities, analyze trends, and monitor global economics in real-time.
                    </p>
                </div>
                <div className="relative w-full md:w-auto min-w-[300px]">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search symbols or companies..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full bg-[#0F172A]/80 border border-[#334155] focus:border-cyan-500/50 rounded-xl py-3 pl-12 pr-4 text-sm text-white placeholder-slate-500 outline-none transition-all shadow-inner"
                    />
                </div>
            </section>

            {/* Indices Scroller */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {isLoading ? (
                    [...Array(4)].map((_, i) => (
                        <div key={i} className="h-24 bg-slate-800/50 animate-pulse rounded-2xl border border-slate-700"></div>
                    ))
                ) : (
                    indices.map((idx: any, i: number) => (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.1 }}
                            key={idx.name} className="bg-[#0F172A]/80 border border-[#1E293B] rounded-2xl p-5 hover:bg-slate-800/50 transition-colors cursor-pointer group relative overflow-hidden"
                            onClick={() => handleExplain(`Current state of the ${idx.name} index at ${idx.value} points`)}
                        >
                            <div className="absolute top-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                            </div>
                            <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-2">{idx.name}</p>
                            <div className="flex items-end justify-between">
                                <span className="text-xl font-black text-white">{Number(idx.value).toLocaleString()}</span>
                                <span className={`text-sm font-bold flex items-center ${idx.change >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                                    {idx.change >= 0 ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                                    {Math.abs(Number(idx.change)).toFixed(2)}%
                                </span>
                            </div>
                        </motion.div>
                    ))
                )}
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                <div className="xl:col-span-2 space-y-6 flex flex-col">
                    <div className="flex items-center justify-between">
                        <h3 className="text-xl font-bold text-white flex items-center">
                            <TrendingUp className="w-5 h-5 text-emerald-400 mr-2" /> Top Movers
                        </h3>
                        <button className="flex items-center text-sm font-bold text-slate-400 hover:text-white transition-colors">
                            <Filter className="w-4 h-4 mr-1" /> Filter
                        </button>
                    </div>

                    <div className="bg-[#0F172A]/80 backdrop-blur-2xl border border-[#1E293B] rounded-3xl overflow-hidden shadow-xl flex-1 relative">
                        {isExplaining && (
                            <div className="absolute inset-0 z-40 bg-slate-900/40 backdrop-blur-[2px] flex items-center justify-center">
                                <Loader2 className="w-10 h-10 text-cyan-400 animate-spin" />
                            </div>
                        )}
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-[#1E293B]/30 border-b-2 border-[#1E293B] text-slate-500 text-xs font-black uppercase tracking-widest">
                                    <th className="py-4 pl-6">Company</th>
                                    <th className="py-4 text-right">Last Price</th>
                                    <th className="py-4 text-right">Change</th>
                                    <th className="py-4 text-right">Volume</th>
                                    <th className="py-4 pr-6 text-right">Analysis</th>
                                </tr>
                            </thead>
                            <tbody>
                                {isLoading ? (
                                    [...Array(5)].map((_, i) => (
                                        <tr key={i} className="border-b border-slate-800/50">
                                            <td colSpan={5} className="py-4 px-6"><div className="h-8 bg-slate-800 animate-pulse rounded-lg"></div></td>
                                        </tr>
                                    ))
                                ) : (
                                    movers.filter((m: any) => m.symbol.includes(search.toUpperCase()) || m.name.toLowerCase().includes(search.toLowerCase())).map((stock: any) => (
                                        <tr key={stock.symbol} className="border-b border-[#1E293B]/50 hover:bg-slate-800/40 transition-colors cursor-pointer group">
                                            <td className="py-4 pl-6 flex items-center space-x-4">
                                                <div className="text-slate-400 group-hover:text-yellow-400 transition-colors">
                                                    <Star className="w-4 h-4" />
                                                </div>
                                                <div>
                                                    <div className="font-bold text-white">{stock.symbol}</div>
                                                    <div className="text-[11px] text-slate-500 font-medium">{stock.name}</div>
                                                </div>
                                            </td>
                                            <td className="py-4 text-right font-mono text-white font-bold">${Number(stock.price).toFixed(2)}</td>
                                            <td className="py-4 text-right">
                                                <div className={`inline-flex items-center justify-end font-bold text-sm ${stock.change >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                                                    {stock.change >= 0 ? '+' : ''}{Number(stock.change).toFixed(2)}%
                                                </div>
                                            </td>
                                            <td className="py-4 text-right font-mono text-slate-400">{stock.vol}</td>
                                            <td className="py-4 pr-6 text-right">
                                                <button
                                                    onClick={() => handleExplain(`Explain the movement of ${stock.symbol} (${stock.name}) which changed by ${stock.change}% today`)}
                                                    className="p-1.5 bg-cyan-500/10 hover:bg-cyan-500/20 rounded-lg text-cyan-400 transition-all border border-cyan-500/20"
                                                >
                                                    <Sparkles className="w-4 h-4" />
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="bg-[#0F172A]/80 backdrop-blur-2xl border border-[#1E293B] rounded-3xl p-6 h-[400px] flex flex-col justify-between relative overflow-hidden group">
                        <div className="absolute top-[-50px] right-[-50px] w-40 h-40 bg-cyan-500/10 blur-[50px] rounded-full point-events-none"></div>
                        <button
                            onClick={() => handleExplain("Detailed analysis of current Technology, Healthcare, and Financial sectors performance")}
                            className="absolute top-4 right-4 p-2 opacity-0 group-hover:opacity-100 bg-cyan-500/20 text-cyan-400 rounded-xl transition-all border border-cyan-500/30"
                        >
                            <Sparkles className="w-4 h-4" />
                        </button>
                        <div>
                            <div className="w-12 h-12 bg-cyan-500/20 rounded-2xl flex items-center justify-center mb-4 border border-cyan-500/30">
                                <BarChart2 className="w-6 h-6 text-cyan-400" />
                            </div>
                            <h3 className="text-2xl font-black text-white mb-2">Sector Analysis</h3>
                            <p className="text-slate-400 text-sm leading-relaxed mb-6">
                                Technology is leading the pre-market with strong institutional buying in AI and Semiconductors.
                            </p>
                        </div>

                        <div className="space-y-4 relative z-10">
                            {[
                                { name: 'Technology', val: 85, color: 'bg-emerald-500' },
                                { name: 'Healthcare', val: 45, color: 'bg-amber-500' },
                                { name: 'Financials', val: 30, color: 'bg-rose-500' },
                            ].map(sec => (
                                <div key={sec.name}>
                                    <div className="flex justify-between text-xs font-bold text-slate-300 mb-1">
                                        <span>{sec.name}</span>
                                        <span>{sec.val}%</span>
                                    </div>
                                    <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                                        <motion.div initial={{ width: 0 }} whileInView={{ width: `${sec.val}%` }} className={`h-full ${sec.color}`}></motion.div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <button className="w-full bg-[#1E293B] hover:bg-slate-800 border border-[#334155] text-white py-4 rounded-3xl font-bold flex items-center justify-center space-x-2 transition-all group">
                        <span>View Global Heatmap</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>
            </div>
        </div>
    );
}

