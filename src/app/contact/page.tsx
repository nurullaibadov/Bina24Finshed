'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Mail, Phone, MapPin, Send, MessageSquare, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

const ContactPage = () => {
    return (
        <main className="min-h-screen bg-slate-50 pt-32">
            <Navbar />

            <div className="container mx-auto px-4 pb-24">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-indigo-600 font-bold uppercase tracking-[0.2em] text-xs mb-3 block"
                    >
                        Get In Touch
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-6xl font-black text-slate-900 mb-6"
                    >
                        We&apos;re Here to Help <br /> You Find Home
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-slate-500 text-lg font-medium"
                    >
                        Have questions about a property or want to list your own? Our team of experts is ready to assist you at every step.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Contact Methods */}
                    <div className="space-y-6">
                        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50">
                            <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-6">
                                <Phone size={28} />
                            </div>
                            <h3 className="text-xl font-black text-slate-900 mb-2">Call Us</h3>
                            <p className="text-slate-500 font-medium mb-4">Mon-Fri from 8am to 5pm.</p>
                            <a href="tel:+994501234567" className="text-indigo-600 font-bold text-lg hover:underline">+994 50 123 45 67</a>
                        </div>

                        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50">
                            <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6">
                                <Mail size={28} />
                            </div>
                            <h3 className="text-xl font-black text-slate-900 mb-2">Email Us</h3>
                            <p className="text-slate-500 font-medium mb-4">Our team is here to help.</p>
                            <a href="mailto:info@bina24.com" className="text-emerald-600 font-bold text-lg hover:underline">info@bina24.com</a>
                        </div>

                        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50">
                            <div className="w-14 h-14 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mb-6">
                                <MapPin size={28} />
                            </div>
                            <h3 className="text-xl font-black text-slate-900 mb-2">Visit Us</h3>
                            <p className="text-slate-500 font-medium mb-4">Come say hello at our office.</p>
                            <p className="text-slate-900 font-bold">123 Real Estate Ave, Baku</p>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="lg:col-span-2">
                        <div className="bg-white p-10 md:p-16 rounded-[3rem] border border-slate-100 shadow-2xl shadow-slate-200/60">
                            <h2 className="text-3xl font-black text-slate-900 mb-8 flex items-center gap-4">
                                <MessageSquare size={32} className="text-indigo-600" />
                                Send us a Message
                            </h2>

                            <form className="space-y-8">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-3">
                                        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                                        <input
                                            type="text"
                                            placeholder="John Doe"
                                            className="w-full bg-slate-50 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-indigo-600 outline-none font-bold"
                                        />
                                    </div>
                                    <div className="space-y-3">
                                        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                                        <input
                                            type="email"
                                            placeholder="john@example.com"
                                            className="w-full bg-slate-50 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-indigo-600 outline-none font-bold"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Subject</label>
                                    <input
                                        type="text"
                                        placeholder="How can we help?"
                                        className="w-full bg-slate-50 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-indigo-600 outline-none font-bold"
                                    />
                                </div>

                                <div className="space-y-3">
                                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Message</label>
                                    <textarea
                                        rows={6}
                                        placeholder="Tell us more about your needs..."
                                        className="w-full bg-slate-50 border-none rounded-3xl py-4 px-6 focus:ring-2 focus:ring-indigo-600 outline-none font-bold resize-none"
                                    ></textarea>
                                </div>

                                <button className="w-full bg-indigo-600 text-white font-black py-5 rounded-[1.5rem] hover:bg-indigo-700 transition-all flex items-center justify-center gap-3 text-lg shadow-xl shadow-indigo-100">
                                    <Send size={20} />
                                    Send Message
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
};

export default ContactPage;
