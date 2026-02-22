'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
    Users,
    Home,
    CheckCircle,
    Settings,
    LogOut,
    ChevronRight,
    BarChart3
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/context/AuthContext';

const AdminSidebar = () => {
    const pathname = usePathname();
    const { logout } = useAuth();

    const menuItems = [
        { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
        { name: 'User Management', href: '/admin/users', icon: Users },
        { name: 'Pending Items', href: '/admin/properties/pending', icon: CheckCircle },
        { name: 'Manage Items', href: '/admin/properties/manage', icon: Home },
        { name: 'Statistics', href: '/admin/stats', icon: BarChart3 },
        { name: 'Settings', href: '/admin/settings', icon: Settings },
    ];

    return (
        <aside className="fixed left-0 top-0 h-screen w-72 bg-slate-900 text-slate-300 p-6 flex flex-col z-50">
            <div className="flex items-center gap-3 mb-12 px-2">
                <div className="bg-indigo-600 p-2 rounded-xl">
                    <Home className="text-white w-6 h-6" />
                </div>
                <span className="text-2xl font-black tracking-tight text-white">
                    BINA<span className="text-indigo-400">24</span>
                    <span className="text-[10px] uppercase bg-indigo-600 text-white px-1.5 py-0.5 rounded ml-2 align-middle">Admin</span>
                </span>
            </div>

            <nav className="flex-grow space-y-2">
                <p className="text-[10px] font-black uppercase text-slate-500 tracking-[0.2em] mb-4 px-4">Main Menu</p>
                {menuItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center justify-between px-4 py-3.5 rounded-2xl transition-all duration-300 group",
                                isActive
                                    ? "bg-indigo-600 text-white shadow-xl shadow-indigo-900/40"
                                    : "hover:bg-slate-800 hover:text-white"
                            )}
                        >
                            <div className="flex items-center gap-4">
                                <item.icon size={20} className={cn(isActive ? "text-white" : "text-slate-500 group-hover:text-indigo-400")} />
                                <span className="font-bold text-sm">{item.name}</span>
                            </div>
                            <ChevronRight size={14} className={cn("transition-transform", isActive ? "opacity-100" : "opacity-0 group-hover:opacity-40")} />
                        </Link>
                    );
                })}
            </nav>

            <div className="mt-auto pt-6 border-t border-slate-800">
                <button
                    onClick={logout}
                    className="w-full flex items-center gap-4 px-4 py-4 rounded-2xl text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all font-bold text-sm"
                >
                    <LogOut size={20} />
                    <span>Exit Panel</span>
                </button>
            </div>
        </aside>
    );
};

export default AdminSidebar;
