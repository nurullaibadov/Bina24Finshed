'use client';

import React from 'react';
import { Search, MapPin, Home, Banknote } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section className="relative h-[100vh] min-h-[700px] flex items-center justify-center overflow-hidden">
            {/* Background Image with Overlay */}
            <div
                className="absolute inset-0 z-0"
                style={{
                    backgroundImage: 'url("https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80")',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
            >
                <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px]" />
            </div>

            <div className="container mx-auto px-4 z-10 text-center text-white pt-20">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="inline-block px-4 py-1.5 rounded-full bg-indigo-600/20 backdrop-blur-md border border-indigo-400/30 text-indigo-100 font-medium text-sm mb-6 uppercase tracking-wider">
                        Premium Real Estate Selection
                    </span>
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight leading-tight">
                        Discover Your <span className="text-indigo-400">Perfect</span> <br className="hidden md:block" /> Place to Live
                    </h1>
                    <p className="text-lg md:text-xl text-slate-200 max-w-2xl mx-auto mb-12">
                        Explore thousands of prime properties in your preferred locations. We connect you with the home of your dreams.
                    </p>
                </motion.div>

                {/* Search Bar Container */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="max-w-4xl mx-auto bg-white/10 backdrop-blur-xl p-4 md:p-6 rounded-[2rem] border border-white/20 shadow-2xl"
                >
                    <div className="bg-white rounded-2xl md:rounded-[1.5rem] p-2 flex flex-col md:flex-row items-center gap-2 shadow-inner">
                        <div className="w-full h-full flex flex-col md:flex-row items-center divide-y md:divide-y-0 md:divide-x divide-slate-100">

                            <div className="w-full md:w-1/3 p-3 flex items-center gap-3">
                                <MapPin className="text-indigo-600 w-5 h-5 flex-shrink-0" />
                                <div className="text-left">
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter leading-none mb-1">Location</p>
                                    <input
                                        type="text"
                                        placeholder="Where are you looking?"
                                        className="w-full text-sm font-semibold text-slate-700 outline-none placeholder:text-slate-300"
                                    />
                                </div>
                            </div>

                            <div className="w-full md:w-1/3 p-3 flex items-center gap-3">
                                <Home className="text-indigo-600 w-5 h-5 flex-shrink-0" />
                                <div className="text-left">
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter leading-none mb-1">Property Type</p>
                                    <select className="w-full text-sm font-semibold text-slate-700 outline-none bg-transparent appearance-none cursor-pointer">
                                        <option>Any Type</option>
                                        <option>Apartment</option>
                                        <option>House</option>
                                        <option>Villa</option>
                                    </select>
                                </div>
                            </div>

                            <div className="w-full md:w-1/3 p-3 flex items-center gap-3">
                                <Banknote className="text-indigo-600 w-5 h-5 flex-shrink-0" />
                                <div className="text-left">
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter leading-none mb-1">Budget</p>
                                    <select className="w-full text-sm font-semibold text-slate-700 outline-none bg-transparent appearance-none cursor-pointer">
                                        <option>Any Price</option>
                                        <option>Under $1,000</option>
                                        <option>$1,000 - $5,000</option>
                                        <option>Over $5,000</option>
                                    </select>
                                </div>
                            </div>

                        </div>

                        <button className="w-full md:w-auto bg-indigo-600 text-white px-8 py-3.5 rounded-xl md:rounded-[1.2rem] font-bold hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-200">
                            <Search size={20} />
                            <span>Search</span>
                        </button>
                    </div>
                </motion.div>

                {/* Quick Stats */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="mt-16 flex flex-wrap justify-center gap-8 md:gap-16"
                >
                    <div className="text-center">
                        <p className="text-3xl font-bold mb-1">12k+</p>
                        <p className="text-slate-300 text-sm">Listed Properties</p>
                    </div>
                    <div className="text-center">
                        <p className="text-3xl font-bold mb-1">8k+</p>
                        <p className="text-slate-300 text-sm">Happy Customers</p>
                    </div>
                    <div className="text-center">
                        <p className="text-3xl font-bold mb-1">150+</p>
                        <p className="text-slate-300 text-sm">Awards Won</p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
