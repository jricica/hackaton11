import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, ArrowUpRight, ArrowDownRight, PieChart, Activity, DollarSign, Plus } from 'lucide-react';

const PORTFOLIOS = [
    { id: 1, name: 'Tech Growth', value: 124500.50, change: 5.2, active: true },
    { id: 2, name: 'Dividend Yield', value: 45200.00, change: -1.4, active: true },
    { id: 3, name: 'Crypto Speculative', value: 8900.20, change: 12.8, active: true },
];

const ASSETS = [
    { symbol: 'AAPL', name: 'Apple Inc.', value: 45000, percentage: 35, color: 'bg-emerald-500' },
    { symbol: 'MSFT', name: 'Microsoft', value: 35000, percentage: 28, color: 'bg-indigo-500' },
    { symbol: 'NVDA', name: 'Nvidia', value: 24500.50, percentage: 20, color: 'bg-cyan-500' },
    { symbol: 'TSLA', name: 'Tesla', value: 20000, percentage: 17, color: 'bg-rose-500' },
];

export default function Portfolio() {
    const totalValue = PORTFOLIOS.reduce((acc, p) => acc + p.value, 0);

    return (
        <div className="w-full animate-in fade-in slide-in-from-bottom-8 duration-1000 space-y-8">
            <section className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
                <div>
                    <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-2">
                        Your <span className="text-indigo-400">Portfolios</span>
                    </h2>
                    <p className="text-slate-400 text-sm md:text-base font-medium max-w-xl">
                        Manage your allocated capital and review historical performance.
                    </p>
                </div>
                <button className="flex items-center space-x-2 bg-indigo-500 hover:bg-indigo-400 text-white px-5 py-2.5 rounded-xl text-sm font-bold transition-all shadow-[0_0_15px_rgba(99,102,241,0.4)] hover:shadow-[0_0_25px_rgba(99,102,241,0.6)]">
                    <Plus className="w-5 h-5" /> <span>Create New</span>
                </button>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-[#0F172A]/80 backdrop-blur-2xl border border-[#1E293B] rounded-3xl p-8 overflow-hidden relative">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-[80px]"></div>

                        <div className="mb-6">
                            <p className="text-slate-400 font-semibold mb-1 uppercase tracking-widest text-xs">Total Balance</p>
                            <div className="flex items-end space-x-4">
                                <h3 className="text-5xl font-black text-white tracking-tight">${totalValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}</h3>
                                <div className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 text-sm font-bold mb-2">
                                    <ArrowUpRight className="w-4 h-4" />
                                    <span>+3.2% Today</span>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
                            {PORTFOLIOS.map((p, i) => (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                                    key={p.id} className="bg-[#1E293B]/50 hover:bg-[#1E293B] border border-[#334155]/50 rounded-2xl p-5 cursor-pointer transition-colors group"
                                >
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center border border-slate-700 group-hover:border-indigo-500/50 transition-colors">
                                            <Briefcase className="w-5 h-5 text-indigo-400" />
                                        </div>
                                        <span className={`text-xs font-bold px-2 py-1 rounded-md ${p.change >= 0 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
                                            {p.change >= 0 ? '+' : ''}{p.change}%
                                        </span>
                                    </div>
                                    <h4 className="text-white font-bold mb-1">{p.name}</h4>
                                    <p className="text-2xl font-black text-slate-200 tracking-tight">${p.value.toLocaleString('en-US')}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-[#0F172A]/80 backdrop-blur-2xl border border-[#1E293B] rounded-3xl p-8">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-xl font-bold text-white flex items-center">
                                <Activity className="w-5 h-5 text-emerald-400 mr-2" /> Performance Overview
                            </h3>
                        </div>
                        {/* Visual placeholder for chart to represent robust data */}
                        <div className="h-64 w-full bg-slate-800/30 rounded-2xl border border-[#1E293B] flex items-end p-4 space-x-2 relative overflow-hidden">
                            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/grid-me.png')] opacity-10"></div>
                            {[...Array(20)].map((_, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ height: 0 }}
                                    animate={{ height: `${20 + Math.random() * 80}%` }}
                                    transition={{ duration: 1, delay: i * 0.05 }}
                                    className="flex-1 bg-gradient-to-t from-indigo-500/20 to-indigo-400/80 rounded-t-sm"
                                ></motion.div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="bg-[#0F172A]/80 backdrop-blur-2xl border border-[#1E293B] rounded-3xl p-8">
                        <h3 className="text-xl font-bold text-white flex items-center mb-6">
                            <PieChart className="w-5 h-5 text-cyan-400 mr-2" /> Asset Allocation
                        </h3>

                        <div className="space-y-5">
                            {ASSETS.map((asset, i) => (
                                <div key={asset.symbol} className="group">
                                    <div className="flex justify-between items-center mb-2">
                                        <div className="flex items-center space-x-3">
                                            <div className={`w-3 h-3 rounded-full ${asset.color} shadow-[0_0_10px_rgba(0,0,0,0.5)]`}></div>
                                            <div>
                                                <p className="text-white font-bold leading-none">{asset.symbol}</p>
                                                <p className="text-[10px] text-slate-500 font-medium uppercase mt-1">{asset.name}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-white font-bold leading-none">{asset.percentage}%</p>
                                            <p className="text-[10px] text-slate-400 font-mono mt-1">${asset.value.toLocaleString()}</p>
                                        </div>
                                    </div>
                                    <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${asset.percentage}%` }}
                                            transition={{ duration: 1, delay: 0.5 + (i * 0.1) }}
                                            className={`h-full ${asset.color}`}
                                        ></motion.div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-indigo-900/40 to-slate-900/80 border border-indigo-500/30 rounded-3xl p-8 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-6 opacity-20 group-hover:opacity-40 transition-opacity transform group-hover:scale-110 duration-500">
                            <DollarSign className="w-24 h-24 text-indigo-400" />
                        </div>
                        <h4 className="text-indigo-400 text-xs font-black uppercase tracking-[0.2em] mb-2 relative z-10">Wealth Insight</h4>
                        <h3 className="text-2xl font-black text-white leading-tight mb-4 tracking-tight relative z-10">Rebalancing Suggested</h3>
                        <p className="text-sm text-slate-300 leading-relaxed mb-6 font-medium relative z-10">
                            Your Tech exposure has exceeded the 45% threshold. Consider scaling out of AAPL to maintain target allocation.
                        </p>
                        <button className="bg-indigo-500 hover:bg-indigo-400 text-white text-sm font-bold w-full py-3.5 rounded-xl transition-colors shadow-lg relative z-10">
                            Review Plan
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
