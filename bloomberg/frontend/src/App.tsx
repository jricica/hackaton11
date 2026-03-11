import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import {
  Activity, Briefcase, User, Settings, LogOut,
  Search, Bell, TrendingUp, TrendingDown, ChevronRight, Compass, MessageSquare, Sparkles, Filter, ShieldCheck, Zap
} from 'lucide-react';
import { RealtimeChart } from './components/charts/RealtimeChart';
import { useMarketStream } from './hooks/useMarketStream';
import { motion, AnimatePresence } from 'framer-motion';
import Portfolio from './pages/Portfolio';
import Markets from './pages/Markets';
import AIAnalytics from './pages/AIAnalytics';
import Profile from './pages/Profile';
import { aiService, assetService } from './services/api';


function Sidebar() {
  const location = useLocation();

  return (
    <aside className="w-20 lg:w-[280px] bg-[#0B0F19]/90 backdrop-blur-2xl border-r border-[#1E293B]/60 flex flex-col h-screen fixed left-0 top-0 transition-all duration-300 z-50 shadow-[4px_0_24px_-4px_rgba(0,0,0,0.5)]">
      <div className="p-6 flex items-center justify-center lg:justify-start">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-500 shadow-[0_0_20px_rgba(16,185,129,0.3)] flex items-center justify-center shrink-0 border border-white/10 relative overflow-hidden group">
          <div className="absolute inset-0 bg-white/20 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300"></div>
          <Activity className="w-6 h-6 text-white relative z-10" />
        </div>
        <div className="hidden lg:block ml-4">
          <h1 className="text-2xl font-black bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent tracking-tight">
            NEXUS<span className="text-emerald-400">.</span>
          </h1>
          <div className="flex items-center mt-1">
            <ShieldCheck className="w-3 h-3 text-emerald-500 mr-1" />
            <p className="text-[10px] text-slate-400 uppercase tracking-[0.2em] font-bold">Terminal</p>
          </div>
        </div>
      </div>

      <div className="mt-8 px-4 flex-1">
        <div className="hidden lg:block text-xs font-bold text-slate-500 uppercase tracking-widest pl-4 mb-4">Core Modules</div>
        <nav className="space-y-2">
          {[
            { name: 'Dashboard', icon: Activity, path: '/' },
            { name: 'Portfolios', icon: Briefcase, path: '/portfolio' },
            { name: 'Market Explorer', icon: Compass, path: '/markets' },
            { name: 'AI Analytics', icon: Sparkles, path: '/ai' },
            { name: 'Profile', icon: User, path: '/profile' },
          ].map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`relative flex items-center space-x-3 px-4 py-3.5 rounded-2xl transition-all duration-300 group ${isActive
                  ? 'bg-gradient-to-r from-emerald-500/10 to-transparent text-emerald-400'
                  : 'text-slate-400 hover:bg-slate-800/40 hover:text-slate-200'
                  }`}
              >
                {isActive && (
                  <motion.div layoutId="sidebar-active" className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-8 bg-emerald-400 rounded-r-full shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                )}
                <div className={`p-2 rounded-xl transition-all duration-300 ${isActive ? 'bg-emerald-500/20 shadow-inner' : 'bg-slate-800/50 group-hover:bg-slate-700/50 group-hover:scale-110'}`}>
                  <item.icon className={`w-5 h-5 ${isActive ? 'text-emerald-400' : ''}`} />
                </div>
                <span className={`hidden lg:block font-semibold text-sm tracking-wide ${isActive ? 'text-white' : ''}`}>
                  {item.name}
                </span>
                {isActive && item.name === 'AI Analytics' && (
                  <span className="hidden lg:flex w-2 h-2 rounded-full bg-emerald-400 ml-auto animate-pulse"></span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="p-6 border-t border-[#1E293B] bg-gradient-to-t from-slate-900/50 to-transparent">
        <button className="flex items-center justify-center lg:justify-start space-x-3 text-slate-400 hover:text-rose-400 w-full px-4 py-3 rounded-2xl transition-all hover:bg-rose-500/10 group relative overflow-hidden">
          <div className="absolute inset-0 w-full h-full bg-rose-500/5 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300"></div>
          <LogOut className="w-5 h-5 relative z-10" />
          <span className="hidden lg:block font-semibold relative z-10">Sign Out</span>
        </button>
      </div>
    </aside>
  );
}

function Topbar() {
  return (
    <header className="h-[88px] bg-[#070B14]/80 backdrop-blur-2xl border-b border-[#1E293B]/60 sticky top-0 z-40 flex items-center justify-between px-6 lg:px-12 shadow-sm">
      <div className="flex-1 max-w-2xl w-full">
        <div className="relative group flex items-center w-full">
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 rounded-full blur group-focus-within:opacity-100 opacity-0 transition-opacity duration-500"></div>
          <Search className="absolute left-4 w-5 h-5 text-slate-400 group-focus-within:text-emerald-400 transition-colors z-10" />
          <input
            type="text"
            placeholder="Command Center... (Press Ctrl+K)"
            className="w-full bg-[#0F172A]/80 border border-[#1E293B] focus:border-emerald-500/50 rounded-full py-3.5 pl-12 pr-16 text-sm text-white placeholder-slate-500 outline-none transition-all relative z-10 shadow-inner block"
          />
          <kbd className="absolute right-4 z-10 hidden sm:flex items-center justify-center bg-slate-800 text-slate-400 text-[10px] px-2 py-1 rounded font-mono font-bold border border-slate-700">⌘K</kbd>
        </div>
      </div>

      <div className="flex items-center space-x-6 ml-8">
        <div className="hidden md:flex items-center bg-[#0F172A] border border-emerald-500/30 rounded-full px-4 py-2 shadow-[0_0_15px_rgba(16,185,129,0.1)]">
          <div className="relative flex h-2.5 w-2.5 mr-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </div>
          <span className="text-[11px] font-extrabold text-emerald-400 tracking-widest uppercase">Live Stream Active</span>
        </div>

        <button className="relative p-2.5 text-slate-400 hover:text-white transition-colors rounded-full hover:bg-slate-800">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-rose-500 border-2 border-[#070B14]"></span>
        </button>

        <div className="h-10 w-px bg-slate-800"></div>

        <button className="flex items-center space-x-3 p-1 rounded-full hover:bg-slate-800/50 transition-colors pl-2 pr-4 border border-transparent hover:border-slate-800">
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-emerald-400 to-cyan-500 p-[2px]">
            <img src="https://ui-avatars.com/api/?name=Admin+User&background=0F172A&color=fff" alt="User" className="w-full h-full rounded-full border border-[#0F172A]" />
          </div>
          <div className="hidden sm:block text-left">
            <p className="text-sm font-bold text-white leading-tight">Admin</p>
            <p className="text-[10px] font-bold text-emerald-400 mt-0.5 uppercase tracking-wider flex items-center">
              <Zap className="w-3 h-3 mr-0.5" /> Pro Tier
            </p>
          </div>
        </button>
      </div>
    </header>
  );
}

function MarketCard({ symbol, name, initialPrice, change, delay }: any) {
  const streamData = useMarketStream([symbol]);
  const currentPrice = streamData[symbol]?.price || initialPrice;
  const isUp = change >= 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5, ease: "easeOut" }}
      className="bg-[#0F172A]/80 backdrop-blur-xl rounded-3xl p-6 border border-[#1E293B] hover:border-emerald-500/30 transition-all group relative overflow-hidden flex flex-col justify-between h-full hover:-translate-y-1 shadow-lg"
    >
      <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${isUp ? 'from-emerald-500/10' : 'from-rose-500/10'} to-transparent rounded-bl-[100px] opacity-50 group-hover:opacity-100 transition-opacity`}></div>

      <div className="flex justify-between items-start mb-4 relative z-10 w-full">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center font-bold text-sm text-slate-300">
            {symbol[0]}
          </div>
          <div>
            <h3 className="text-slate-300 text-sm font-bold tracking-wider">{symbol}</h3>
            <p className="text-slate-500 text-xs font-medium">{name}</p>
          </div>
        </div>
        <div className={`flex items-center space-x-1 px-2.5 py-1 rounded-lg text-xs font-bold ${isUp ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
          {isUp ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
          <span>{Math.abs(change)}%</span>
        </div>
      </div>

      <div className="mt-2 relative z-10 w-full">
        <motion.div
          key={currentPrice}
          initial={{ opacity: 0.8, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }}
          className="text-[32px] font-black text-white tracking-tight font-sans"
        >
          ${currentPrice.toFixed(2)}
        </motion.div>
        <div className="w-full h-1.5 bg-slate-800 rounded-full mt-4 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: isUp ? '65%' : '35%' }}
            transition={{ duration: 1, delay: delay + 0.2 }}
            className={`h-full rounded-full ${isUp ? 'bg-emerald-500' : 'bg-rose-500'}`}
          />
        </div>
      </div>
    </motion.div>
  );
}

function AIAssistantPanel() {
  const [messages, setMessages] = useState([
    { role: 'ai', content: 'System online. Market analysis engine ready. What asset or metric should we analyze today?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setMessages(prev => [...prev, { role: 'user', content: input }]);
    const currentInput = input;
    setInput('');
    setIsTyping(true);

    try {
      const res = await aiService.explainMetric(currentInput);
      setMessages(prev => [...prev, {
        role: 'ai',
        content: res.explanation
      }]);
    } catch (error) {
      setMessages(prev => [...prev, {
        role: 'ai',
        content: "Error: No pude conectar con el motor Nexus. Verifica las credenciales."
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="bg-[#0F172A]/90 backdrop-blur-2xl rounded-3xl border border-[#1E293B] flex flex-col h-[600px] shadow-[0_8px_30px_rgb(0,0,0,0.12)] relative overflow-hidden group hover:border-indigo-500/30 transition-colors duration-500">
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-emerald-400 via-cyan-500 to-indigo-500 opacity-50 group-hover:opacity-100 transition-opacity"></div>

      <div className="p-5 border-b border-[#1E293B] flex items-center justify-between bg-[#0B0F19]/50">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <div className="absolute inset-0 bg-indigo-500 animate-ping rounded-xl opacity-20"></div>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center relative z-10 shadow-[0_0_15px_rgba(99,102,241,0.4)]">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
          </div>
          <div>
            <h3 className="font-extrabold text-white text-base">Nexus Quant AI</h3>
            <p className="text-[11px] text-indigo-400 tracking-widest font-bold uppercase">Deep Learning Active</p>
          </div>
        </div>
        <button className="p-2 hover:bg-slate-800 rounded-lg transition-colors text-slate-400 hover:text-white">
          <Settings className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-5 space-y-5 scrollbar-thin scrollbar-thumb-slate-700/50 scrollbar-track-transparent">
        <AnimatePresence>
          {messages.map((msg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={`flex w-full ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'} items-end space-x-2 space-x-reverse`}>
                <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mb-1 ${msg.role === 'user' ? 'bg-emerald-500 text-white ml-2' : 'bg-indigo-500 text-white mr-2'
                  }`}>
                  {msg.role === 'user' ? <User className="w-3 h-3" /> : <Sparkles className="w-3 h-3" />}
                </div>
                <div className={`p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${msg.role === 'user'
                  ? 'bg-gradient-to-br from-emerald-500/20 to-emerald-600/10 border border-emerald-500/20 text-emerald-50 rounded-br-sm'
                  : 'bg-[#1E293B]/80 border border-[#334155]/50 text-slate-200 rounded-bl-sm backdrop-blur-md'
                  }`}>
                  {msg.content}
                </div>
              </div>
            </motion.div>
          ))}
          {isTyping && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start w-full">
              <div className="flex flex-row items-end">
                <div className="w-6 h-6 rounded-full bg-indigo-500 text-white flex items-center justify-center shrink-0 mb-1 mr-2">
                  <Sparkles className="w-3 h-3" />
                </div>
                <div className="bg-[#1E293B]/80 border border-[#334155]/50 p-4 rounded-2xl rounded-bl-sm flex space-x-1.5 items-center h-[52px]">
                  <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="p-4 bg-[#0B0F19]/80 border-t border-[#1E293B] backdrop-blur-md">
        <form onSubmit={handleSubmit} className="relative group flex items-center">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Query Nexus Engine..."
            className="w-full bg-[#0F172A] border border-[#334155] rounded-xl px-5 py-3.5 pr-14 text-sm text-white placeholder-slate-500 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
          />
          <button
            type="submit"
            disabled={!input.trim()}
            className="absolute right-2 p-2 bg-indigo-500 hover:bg-indigo-400 disabled:opacity-0 disabled:scale-75 text-white rounded-lg transition-all duration-300 transform scale-100"
          >
            <MessageSquare className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}

function Dashboard() {
  const [assets, setAssets] = useState<any[]>([]);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      // Usamos top_movers como assets principales para el dashboard
      const [assetsData, transData] = await Promise.all([
        assetService.getTopMovers(),
        // Mocking transactions fetch as we need specialized endpoint or list
        fetch('http://localhost:8000/api/portfolios/transactions/').then(res => res.json()).catch(() => [])
      ]);
      setAssets(assetsData.slice(0, 4));
      setTransactions(transData.slice(0, 3));
      setIsLoading(false);
    };
    fetchData();
  }, []);

  return (
    <div className="w-full h-full animate-in fade-in slide-in-from-bottom-8 duration-1000">

      <section className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-8">
        <div>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-2">
            Market <span className="text-emerald-400">PULSE</span>
          </h2>
          <p className="text-slate-400 text-sm md:text-base font-medium max-w-xl">
            Real-time algorithmic visualization of global equities and your structured portfolio execution.
          </p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center space-x-2 bg-[#0F172A] hover:bg-[#1E293B] border border-[#334155] px-5 py-2.5 rounded-xl text-sm font-bold text-white transition-all shadow-sm hover:shadow-md">
            <Filter className="w-4 h-4 text-emerald-400" /> <span>Parameters</span>
          </button>
          <button className="flex items-center space-x-2 bg-emerald-500 hover:bg-emerald-400 text-slate-900 border border-emerald-400 hover:border-emerald-300 px-5 py-2.5 rounded-xl text-sm font-extrabold transition-all shadow-[0_0_15px_rgba(16,185,129,0.4)] hover:shadow-[0_0_25px_rgba(16,185,129,0.6)]">
            <Activity className="w-4 h-4" /> <span>Deploy Capital</span>
          </button>
        </div>
      </section>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 w-full">
        {isLoading ? (
          [...Array(4)].map((_, i) => (
            <div key={i} className="h-40 bg-slate-800/50 animate-pulse rounded-3xl border border-slate-700"></div>
          ))
        ) : (
          assets.map((asset, i) => (
            <MarketCard
              key={asset.symbol}
              symbol={asset.symbol}
              name={asset.name}
              initialPrice={Number(asset.price)}
              change={Number(asset.change)}
              delay={0.1 * i}
            />
          ))
        )}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 w-full">
        <div className="xl:col-span-2 space-y-8 flex flex-col w-full">
          <div className="w-full">
            <RealtimeChart symbol={assets[0]?.symbol || "AAPL"} initialHistory={[]} />
          </div>

          <div className="bg-[#0F172A]/80 backdrop-blur-2xl border border-[#1E293B] rounded-3xl p-8 shadow-xl w-full flex-1">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold text-white flex items-center">
                <div className="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center mr-3 border border-indigo-500/30">
                  <Briefcase className="w-4 h-4 text-indigo-400" />
                </div>
                Execution Ledger
              </h3>
              <button className="text-sm font-bold text-indigo-400 hover:text-indigo-300 transition-colors">View All →</button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead>
                  <tr className="border-b-2 border-[#1E293B] text-slate-500 text-xs font-black uppercase tracking-widest">
                    <th className="pb-4 pl-4 w-1/3">Target Asset</th>
                    <th className="pb-4 w-1/6">Action</th>
                    <th className="pb-4 w-1/6 text-right">Volume</th>
                    <th className="pb-4 w-1/6 text-right">Unit Price</th>
                    <th className="pb-4 pr-4 w-1/6 text-right">Notional Value</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {isLoading ? (
                    [...Array(3)].map((_, i) => (
                      <tr key={i} className="animate-pulse"><td colSpan={5} className="py-4"><div className="h-8 bg-slate-800 rounded"></div></td></tr>
                    ))
                  ) : transactions.length === 0 ? (
                    <tr><td colSpan={5} className="py-10 text-center text-slate-500">No transactions recorded yet.</td></tr>
                  ) : (
                    transactions.map((row: any, i: number) => (
                      <tr key={i} className="border-b border-[#1E293B]/50 hover:bg-slate-800/30 transition-colors group">
                        <td className="py-5 pl-4 flex items-center space-x-3">
                          <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs font-bold text-slate-300">{row.symbol?.[0] || 'T'}</div>
                          <div>
                            <div className="font-bold text-white uppercase tracking-wider">{row.symbol}</div>
                            <div className="text-[10px] text-slate-500 font-mono mt-0.5">{row.timestamp}</div>
                          </div>
                        </td>
                        <td className="py-5">
                          <span className={`px-3 py-1.5 text-[10px] font-black rounded-md uppercase tracking-widest border ${row.type === 'BUY' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                            }`}>
                            {row.type === 'BUY' ? '+ LONG' : '- SHORT'}
                          </span>
                        </td>
                        <td className="py-5 text-slate-300 font-mono text-right">{row.quantity} <span className="text-slate-600 text-[10px]">UNITS</span></td>
                        <td className="py-5 text-slate-300 font-mono text-right">${Number(row.price).toFixed(2)}</td>
                        <td className="py-5 pr-4 font-mono font-bold text-white text-right">${(Number(row.quantity) * Number(row.price)).toFixed(2)}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="xl:col-span-1 flex flex-col w-full h-full space-y-8">
          <AIAssistantPanel />

          <div className="bg-gradient-to-br from-indigo-900/40 to-purple-900/20 border border-indigo-500/30 rounded-3xl p-8 relative overflow-hidden group">
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-indigo-500/20 rounded-full blur-3xl group-hover:bg-indigo-500/30 transition-colors duration-700"></div>
            <div className="flex items-center space-x-2 mb-4">
              <Zap className="w-4 h-4 text-indigo-400" />
              <h4 className="text-indigo-400 text-xs font-black uppercase tracking-[0.2em]">Alpha Signal</h4>
            </div>
            <h3 className="text-2xl font-black text-white leading-tight mb-4 tracking-tight">Market Divergence Detected</h3>
            <p className="text-sm text-slate-300 leading-relaxed mb-6 font-medium">
              Algorithms detect a high-probability mean reversion setup in the semiconductor sector. Initial targets suggest a 4.5% upside over 48h.
            </p>
            <button className="bg-indigo-500 hover:bg-indigo-400 text-white text-sm font-bold w-full py-3.5 rounded-xl flex items-center justify-center transition-colors shadow-lg shadow-indigo-500/20">
              View Execution Plan
              <ChevronRight className="w-4 h-4 ml-1" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-[#070B14] text-slate-50 w-full overflow-hidden font-sans selection:bg-emerald-500/30">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] sm:top-[-20%] left-[-10%] w-[60%] sm:w-[50%] h-[50%] rounded-full bg-emerald-900/10 blur-[150px] opacity-70" />
        <div className="absolute bottom-[-10%] sm:bottom-[-20%] right-[-10%] w-[60%] sm:w-[50%] h-[50%] rounded-full bg-indigo-900/10 blur-[150px] opacity-70" />
      </div>

      <Sidebar />

      <main className="lg:ml-[280px] ml-20 flex flex-col h-screen relative z-10">
        <Topbar />

        <div className="flex-1 overflow-y-auto overflow-x-hidden w-full h-full scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent pb-16">
          <div className="p-4 sm:p-6 lg:p-10 w-full max-w-[1700px] mx-auto flex flex-col items-center justify-start h-full">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/portfolio" element={<Portfolio />} />
              <Route path="/markets" element={<Markets />} />
              <Route path="/ai" element={<AIAnalytics />} />
              <Route path="/profile" element={<Profile />} />
            </Routes>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
