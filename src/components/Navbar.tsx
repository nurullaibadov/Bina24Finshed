'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    Search,
    Menu,
    X,
    Home,
    User,
    Heart,
    PlusCircle,
    ChevronDown,
    LayoutDashboard,
    LogOut
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const pathname = usePathname();
    const { user, logout } = useAuth();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'Properties', href: '/properties' },
        { name: 'Agents', href: '/agents' },
        { name: 'About', href: '/about' },
        { name: 'Contact', href: '/contact' },
    ];

    return (
        <nav className={cn(
            'fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 py-6',
            scrolled ? 'bg-white/80 backdrop-blur-xl shadow-2xl shadow-slate-200/50 py-4' : 'bg-transparent'
        )}>
            <div className="container mx-auto">
                <div className="bg-white/40 backdrop-blur-md rounded-[2rem] px-8 py-4 border border-white/40 flex items-center justify-between shadow-xl shadow-slate-900/5">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-3 group">
                        <div className="bg-indigo-600 p-2.5 rounded-2xl group-hover:rotate-[360deg] transition-transform duration-700 shadow-lg shadow-indigo-200">
                            <Home className="text-white w-6 h-6" />
                        </div>
                        <span className={cn(
                            "text-2xl font-black tracking-tight transition-colors",
                            scrolled ? "text-slate-900" : "text-slate-900"
                        )}>
                            BINA<span className="text-indigo-600">24</span>
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-10">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={cn(
                                    'text-sm font-black uppercase tracking-widest transition-all hover:text-indigo-600 relative py-2',
                                    pathname === link.href ? 'text-indigo-600' : 'text-slate-600'
                                )}
                            >
                                {link.name}
                                {pathname === link.href && (
                                    <motion.div
                                        layoutId="nav-underline"
                                        className="absolute bottom-0 left-0 right-0 h-1 bg-indigo-600 rounded-full"
                                    />
                                )}
                            </Link>
                        ))}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-4">
                        <div className="hidden md:flex items-center gap-2 mr-4">
                            {user ? (
                                <div className="flex items-center gap-4">
                                    <Link
                                        href="/properties/create"
                                        className="hidden xl:flex items-center gap-2 bg-indigo-50 text-indigo-600 px-5 py-2.5 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-indigo-600 hover:text-white transition-all shadow-sm"
                                    >
                                        <PlusCircle size={16} />
                                        List Property
                                    </Link>
                                    {user.role === 'Admin' && (
                                        <Link
                                            href="/admin"
                                            className="flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-black transition-all shadow-lg"
                                        >
                                            <LayoutDashboard size={14} className="text-indigo-400" />
                                            Admin Control
                                        </Link>
                                    )}
                                    <div className="flex items-center gap-3 pl-4 border-l border-slate-100">
                                        <div className="text-right hidden lg:block">
                                            <p className="text-xs font-black text-slate-900 leading-none">{user.fullName}</p>
                                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter mt-1">{user.role}</p>
                                        </div>
                                        <div className="group relative">
                                            <button className="w-11 h-11 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-black text-sm border border-indigo-100 hover:bg-indigo-600 hover:text-white transition-all shadow-sm">
                                                {user.fullName.charAt(0)}
                                            </button>
                                            <div className="absolute right-0 mt-3 w-56 bg-white rounded-3xl shadow-2xl shadow-slate-200 border border-slate-50 p-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-[60]">
                                                <div className="p-4 border-b border-slate-50 mb-2">
                                                    <p className="font-black text-slate-900 text-sm">{user.fullName}</p>
                                                    <p className="text-xs text-slate-400 font-medium truncate">{user.email}</p>
                                                </div>
                                                <Link href="/profile" className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50 rounded-2xl transition-all">
                                                    <User size={18} /> Profile
                                                </Link>
                                                <Link href="/favorites" className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50 rounded-2xl transition-all">
                                                    <Heart size={18} /> Favorites
                                                </Link>
                                                <button
                                                    onClick={logout}
                                                    className="w-full flex items-center gap-3 px-4 py-3 text-sm font-bold text-red-500 hover:bg-red-50 rounded-2xl transition-all mt-2"
                                                >
                                                    <LogOut size={18} /> Logout
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="flex items-center gap-3">
                                    <Link href="/login" className="text-sm font-black text-slate-600 hover:text-indigo-600 px-4 py-2 uppercase tracking-widest transition-all">
                                        Login
                                    </Link>
                                    <Link
                                        href="/register"
                                        className="bg-indigo-600 text-white px-8 py-3 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100"
                                    >
                                        Sign Up
                                    </Link>
                                </div>
                            )}
                        </div>

                        <button
                            className="lg:hidden p-3 bg-slate-50 rounded-2xl text-slate-900"
                            onClick={() => setMobileMenuOpen(true)}
                        >
                            <Menu size={24} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        className="fixed inset-0 bg-white z-[100] p-8 flex flex-col"
                    >
                        <div className="flex justify-between items-center mb-16">
                            <span className="text-2xl font-black text-slate-900">BINA<span className="text-indigo-600">24</span></span>
                            <button onClick={() => setMobileMenuOpen(false)} className="p-3 bg-slate-50 rounded-2xl">
                                <X size={24} />
                            </button>
                        </div>

                        <div className="flex flex-col gap-8 flex-grow">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="text-3xl font-black text-slate-900 hover:text-indigo-600 transition-colors"
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>

                        <div className="pt-8 border-t border-slate-100 flex flex-col gap-4">
                            {!user ? (
                                <>
                                    <Link href="/login" className="w-full py-5 text-center font-black uppercase tracking-widest text-slate-900 bg-slate-50 rounded-[2rem]">Login</Link>
                                    <Link href="/register" className="w-full py-5 text-center font-black uppercase tracking-widest text-white bg-indigo-600 rounded-[2rem] shadow-xl shadow-indigo-100">Register</Link>
                                </>
                            ) : (
                                <>
                                    <Link href="/properties/create" className="w-full py-5 text-center font-black uppercase tracking-widest text-indigo-600 bg-indigo-50 rounded-[2rem] flex items-center justify-center gap-3">
                                        <PlusCircle size={20} />
                                        List Property
                                    </Link>
                                    {user.role === 'Admin' && (
                                        <Link href="/admin" className="w-full py-5 text-center font-black uppercase tracking-widest text-white bg-slate-900 rounded-[2rem] flex items-center justify-center gap-3">
                                            <LayoutDashboard size={20} />
                                            Admin Control
                                        </Link>
                                    )}
                                    <button onClick={logout} className="w-full py-5 text-center font-black uppercase tracking-widest text-red-500 bg-red-50 rounded-[2rem] flex items-center justify-center gap-3">
                                        <LogOut size={20} />
                                        Logout
                                    </button>
                                </>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
