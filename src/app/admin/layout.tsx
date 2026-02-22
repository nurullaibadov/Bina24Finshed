'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import AdminSidebar from '@/components/AdminSidebar';
import { Search, Bell, User as UserIcon, Loader2 } from 'lucide-react';

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { user, isLoading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!isLoading && (!user || user.role !== 'Admin')) {
            router.push('/login');
        }
    }, [user, isLoading, router]);

    if (isLoading || !user || user.role !== 'Admin') {
        return (
            <div className="h-screen w-full flex flex-col items-center justify-center bg-slate-50">
                <Loader2 className="w-12 h-12 text-indigo-600 animate-spin mb-6" />
                <p className="text-slate-500 font-black italic">Verifying Admin Access...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#F4F7FE] flex">
            <AdminSidebar />

            <main className="flex-grow ml-72 p-10">
                {/* Top bar */}
                <header className="flex items-center justify-between mb-12">
                    <div>
                        <h1 className="text-3xl font-black text-slate-900 leading-tight">Admin Control Center</h1>
                        <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px] mt-1">Real-time Management & Monitoring</p>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="relative group hidden md:block">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                            <input
                                type="text"
                                placeholder="Search resources..."
                                className="bg-white border-none rounded-2xl py-3 pl-12 pr-6 text-sm font-bold w-64 focus:ring-2 focus:ring-indigo-600 transition-all shadow-sm"
                            />
                        </div>

                        <button className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-slate-400 hover:text-indigo-600 hover:shadow-lg transition-all shadow-sm relative">
                            <Bell size={20} />
                            <span className="absolute top-3 right-3 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
                        </button>

                        <div className="flex items-center gap-4 pl-4 border-l border-slate-200">
                            <div className="text-right hidden sm:block">
                                <p className="text-sm font-black text-slate-900">{user.fullName}</p>
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">System Administrator</p>
                            </div>
                            <div className="w-12 h-12 rounded-2xl bg-indigo-100 flex items-center justify-center text-indigo-600 font-black shadow-inner border-2 border-white">
                                {user.fullName.charAt(0)}
                            </div>
                        </div>
                    </div>
                </header>

                {/* Content */}
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                    {children}
                </div>
            </main>
        </div>
    );
}
