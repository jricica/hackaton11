import React from 'react';
import { User, ShieldCheck, CreditCard, Bell, Key, Settings, ExternalLink } from 'lucide-react';

export default function Profile() {
    return (
        <div className="w-full max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-1000 space-y-8">
            <section>
                <h2 className="text-4xl font-black text-white tracking-tighter mb-2">
                    User <span className="text-rose-400">Settings</span>
                </h2>
                <p className="text-slate-400 text-sm md:text-base font-medium">
                    Manage your terminal configuration, security, and subscription tier.
                </p>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-1 space-y-6">
                    <div className="bg-[#0F172A]/80 backdrop-blur-2xl border border-[#1E293B] rounded-3xl p-6 relative overflow-hidden text-center">
                        <div className="absolute top-0 right-0 left-0 h-24 bg-gradient-to-br from-rose-500/20 to-purple-500/20"></div>

                        <div className="relative w-24 h-24 mx-auto mt-6 mb-4 rounded-full border-4 border-[#070B14] p-1 bg-gradient-to-br from-emerald-400 to-cyan-500 outline outline-2 outline-emerald-500/20">
                            <img src="https://ui-avatars.com/api/?name=Admin+User&background=0F172A&color=fff&size=128" alt="Profile" className="w-full h-full rounded-full" />
                        </div>

                        <h3 className="text-xl font-bold text-white mb-1">Admin User</h3>
                        <p className="text-xs text-slate-400 font-mono mb-4">ID: NX-8842-Alpha</p>

                        <div className="inline-flex items-center justify-center space-x-1.5 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-full text-emerald-400 text-xs font-bold mb-6">
                            <ShieldCheck className="w-3.5 h-3.5" />
                            <span className="uppercase tracking-widest">Pro Tier Active</span>
                        </div>

                        <div className="flex justify-between items-center text-xs text-slate-400 border-t border-[#1E293B] pt-4">
                            <span>Member since</span>
                            <span className="font-mono text-white">Oct 2023</span>
                        </div>
                    </div>

                    <div className="bg-[#0F172A]/80 border border-[#1E293B] rounded-3xl overflow-hidden">
                        <nav className="flex flex-col">
                            {[
                                { icon: User, label: 'Personal Info', active: true },
                                { icon: Key, label: 'Security & Auth', active: false },
                                { icon: CreditCard, label: 'Billing & Plans', active: false },
                                { icon: Bell, label: 'Notifications', active: false },
                                { icon: Settings, label: 'Terminal Preferences', active: false },
                            ].map((item, i) => (
                                <button key={i} className={`flex items-center space-x-3 px-6 py-4 text-sm font-bold transition-colors ${item.active ? 'bg-slate-800 border-l-2 border-emerald-500 text-white' : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'}`}>
                                    <item.icon className={`w-4 h-4 ${item.active ? 'text-emerald-400' : ''}`} />
                                    <span>{item.label}</span>
                                </button>
                            ))}
                        </nav>
                    </div>
                </div>

                <div className="md:col-span-2 space-y-6">
                    <div className="bg-[#0F172A]/80 backdrop-blur-2xl border border-[#1E293B] rounded-3xl p-8">
                        <h3 className="text-xl font-bold text-white mb-6">Personal Information</h3>

                        <form className="space-y-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block">First Name</label>
                                    <input type="text" defaultValue="Admin" className="w-full bg-[#1E293B] border border-[#334155] focus:border-rose-500/50 rounded-xl px-4 py-3 text-sm text-white outline-none transition-all shadow-inner" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block">Last Name</label>
                                    <input type="text" defaultValue="User" className="w-full bg-[#1E293B] border border-[#334155] focus:border-rose-500/50 rounded-xl px-4 py-3 text-sm text-white outline-none transition-all shadow-inner" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block">Email Address</label>
                                <div className="relative">
                                    <input type="email" defaultValue="admin@nexus-terminal.io" className="w-full bg-[#1E293B] border border-[#334155] focus:border-rose-500/50 rounded-xl px-4 py-3 pr-24 text-sm text-white outline-none transition-all shadow-inner" />
                                    <span className="absolute right-3 top-1/2 -translate-y-1/2 bg-emerald-500/10 text-emerald-400 text-[10px] font-bold px-2 py-1 rounded-md uppercase">Verified</span>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block">Trading Strategy</label>
                                <select className="w-full bg-[#1E293B] border border-[#334155] rounded-xl px-4 py-3 text-sm text-white outline-none appearance-none">
                                    <option>Quantitative & Algorithmic</option>
                                    <option>Value Investing</option>
                                    <option>Day Trading</option>
                                    <option>Options & Derivatives</option>
                                </select>
                            </div>

                            <div className="pt-4 border-t border-[#1E293B] flex justify-end">
                                <button type="button" className="bg-rose-500 hover:bg-rose-400 text-white px-6 py-2.5 rounded-xl text-sm font-bold transition-all shadow-[0_0_15px_rgba(244,63,94,0.3)] hover:shadow-[0_0_20px_rgba(244,63,94,0.5)]">
                                    Save Changes
                                </button>
                            </div>
                        </form>
                    </div>

                    <div className="bg-gradient-to-r from-slate-800 to-[#1E293B] border border-[#334155] rounded-3xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
                        <div>
                            <h4 className="text-white font-bold text-lg mb-1">API Access Keys</h4>
                            <p className="text-slate-400 text-sm max-w-md">
                                Connect your automated algorithms or external dashboards directly to your Nexus instance.
                            </p>
                        </div>
                        <button className="flex items-center space-x-2 bg-white hover:bg-slate-200 text-black px-5 py-2.5 rounded-xl text-sm font-bold transition-colors whitespace-nowrap">
                            <span>Manage Keys</span>
                            <ExternalLink className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
