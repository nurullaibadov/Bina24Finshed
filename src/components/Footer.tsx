'use client';

import React from 'react';
import Link from 'next/link';
import { Home, Mail, Phone, MapPin, Instagram, Facebook, Twitter, Linkedin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-slate-900 text-slate-300 pt-24 pb-12">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
                    {/* Brand Column */}
                    <div className="flex flex-col gap-6">
                        <Link href="/" className="flex items-center gap-2">
                            <div className="bg-indigo-600 p-2 rounded-lg">
                                <Home className="text-white w-6 h-6" />
                            </div>
                            <span className="text-2xl font-bold tracking-tight text-white">
                                BINA<span className="text-indigo-400">24</span>
                            </span>
                        </Link>
                        <p className="text-slate-400 leading-relaxed max-w-xs">
                            Providing premium real estate services for over 15 years. We help you find the space that defines your lifestyle.
                        </p>
                        <div className="flex items-center gap-4">
                            {[Instagram, Facebook, Twitter, Linkedin].map((Icon, i) => (
                                <a key={i} href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all">
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-bold text-white mb-8">Quick Links</h4>
                        <ul className="flex flex-col gap-4">
                            {['Home', 'Properties', 'Agents', 'Services', 'Contact'].map((item) => (
                                <li key={item}>
                                    <Link href={`/${item.toLowerCase()}`} className="hover:text-indigo-400 transition-colors">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-bold text-white mb-8">Contact Us</h4>
                        <ul className="flex flex-col gap-4">
                            <li className="flex items-start gap-3">
                                <MapPin size={20} className="text-indigo-400 mt-1" />
                                <span>123 Real Estate Ave, <br />Baku, Azerbaijan</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone size={20} className="text-indigo-400" />
                                <span>+994 50 123 45 67</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail size={20} className="text-indigo-400" />
                                <span>info@bina24.com</span>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="text-lg font-bold text-white mb-8">Newsletter</h4>
                        <p className="text-slate-400 mb-6">Subscribe to get the latest property updates.</p>
                        <form className="flex flex-col gap-3">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="bg-slate-800 border-none rounded-xl px-4 py-3 placeholder:text-slate-500 focus:ring-2 focus:ring-indigo-600 outline-none"
                            />
                            <button className="bg-indigo-600 text-white font-bold py-3 rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-900/40">
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                <div className="h-px bg-slate-800 mb-12" />

                <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-slate-500">
                    <p>© 2026 BINA24 Real Estate Management. All rights reserved.</p>
                    <div className="flex gap-8">
                        <a href="#" className="hover:text-indigo-400">Privacy Policy</a>
                        <a href="#" className="hover:text-indigo-400">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
