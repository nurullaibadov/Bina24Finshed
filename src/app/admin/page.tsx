'use client';

import React, { useEffect, useState } from 'react';
import apiClient from '@/lib/api';
import {
    Users,
    Home,
    Eye,
    ArrowUpRight,
    ArrowDownRight,
    Activity,
    Plus,
    Loader2,
    CheckCircle2,
    Clock
} from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

const AdminDashboard = () => {
    const [stats, setStats] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await apiClient.get('/Admin/statistics');
                setStats(response.data);
            } catch (error) {
                console.error('Failed to fetch statistics:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center py-32">
                <Loader2 className="w-12 h-12 text-indigo-600 animate-spin mb-6" />
                <p className="text-slate-500 font-bold italic">Aggregating Global Data...</p>
            </div>
        );
    }

    const cards = [
        { title: 'Total Users', value: stats?.totalUsers || 0, icon: Users, trend: '+12%', color: 'blue' },
        { title: 'Properties', value: stats?.totalProperties || 0, icon: Home, trend: '+5%', color: 'indigo' },
        { title: 'Pending Approval', value: stats?.pendingProperties || 0, icon: Clock, trend: '-2%', color: 'amber' },
        { title: 'Total Views', value: stats?.totalViews || 0, icon: Eye, trend: '+28%', color: 'emerald' },
    ];

    return (
        <div className="space-y-10">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {cards.map((card, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-slate-200/40 border border-slate-100 group hover:scale-[1.02] transition-transform duration-300"
                    >
                        <div className="flex justify-between items-start mb-6">
                            <div className={cn(
                                "w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg transition-colors",
                                card.color === 'blue' && "bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white",
                                card.color === 'indigo' && "bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white",
                                card.color === 'amber' && "bg-amber-50 text-amber-600 group-hover:bg-amber-600 group-hover:text-white",
                                card.color === 'emerald' && "bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white"
                            )}>
                                <card.icon size={28} />
                            </div>
                            <div className={cn(
                                "flex items-center gap-1 text-[10px] font-black px-2 py-1 rounded-lg",
                                card.trend.startsWith('+') ? "text-emerald-600 bg-emerald-50" : "text-red-500 bg-red-50"
                            )}>
                                {card.trend.startsWith('+') ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                                {card.trend}
                            </div>
                        </div>
                        <div>
                            <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">{card.title}</p>
                            <h3 className="text-3xl font-black text-slate-900">{card.value.toLocaleString()}</h3>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                {/* Recent Activity */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="bg-white p-10 rounded-[3rem] shadow-xl shadow-slate-200/40 border border-slate-100 h-full">
                        <div className="flex items-center justify-between mb-10">
                            <h3 className="text-2xl font-black text-slate-900 flex items-center gap-4">
                                <Activity size={24} className="text-indigo-600" />
                                System Activity
                            </h3>
                            <button className="text-[10px] font-black uppercase text-indigo-600 tracking-widest hover:underline">View History</button>
                        </div>

                        <div className="space-y-8">
                            {[1, 2, 3, 4].map((_, i) => (
                                <div key={i} className="flex gap-6 group">
                                    <div className="relative">
                                        <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                                            <CheckCircle2 size={20} />
                                        </div>
                                        {i !== 3 && <div className="absolute top-12 left-1/2 -translate-x-1/2 w-0.5 h-8 bg-slate-100" />}
                                    </div>
                                    <div className="pt-1">
                                        <p className="text-sm font-bold text-slate-900 leading-tight">New Property Listing Approved</p>
                                        <p className="text-[11px] text-slate-400 mt-1">Modern Villa in Badamdar by Alex Johnson • 12 mins ago</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="space-y-8">
                    <div className="bg-slate-900 p-10 rounded-[3rem] text-white shadow-2xl shadow-slate-300 relative overflow-hidden">
                        <div className="relative z-10">
                            <h3 className="text-2xl font-black mb-6">Quick Tasks</h3>
                            <div className="space-y-4">
                                <button className="w-full flex items-center justify-between p-5 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all font-bold text-sm">
                                    <span>Export Reports</span>
                                    <ArrowUpRight size={18} className="text-indigo-400" />
                                </button>
                                <button className="w-full flex items-center justify-between p-5 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all font-bold text-sm">
                                    <span>System Update</span>
                                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                                </button>
                                <button className="w-full flex items-center justify-center gap-3 p-5 bg-indigo-600 rounded-2xl hover:bg-indigo-700 transition-all font-black text-sm mt-4">
                                    <Plus size={20} />
                                    <span>Create Admin User</span>
                                </button>
                            </div>
                        </div>
                        <div className="absolute bottom-[-10%] right-[-10%] w-32 h-32 bg-indigo-500 rounded-full blur-[80px] opacity-20" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
