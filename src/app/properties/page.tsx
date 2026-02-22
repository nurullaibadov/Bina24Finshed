'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PropertyCard from '@/components/PropertyCard';
import { PropertyDto, PaginatedResponse, PropertyType, PropertyStatus } from '@/types';
import apiClient from '@/lib/api';
import { Search, SlidersHorizontal, MapPin, Home, Banknote, Loader2, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

const PropertiesPage = () => {
    const [properties, setProperties] = useState<PropertyDto[]>([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        City: '',
        Type: '',
        Status: '',
        MinPrice: '',
        MaxPrice: '',
        PageNumber: 1,
        PageSize: 12,
    });
    const [showMobileFilters, setShowMobileFilters] = useState(false);
    const [pagination, setPagination] = useState({
        totalCount: 0,
        totalPages: 1,
        hasNextPage: false,
        hasPreviousPage: false,
    });

    const fetchProperties = useCallback(async () => {
        setLoading(true);
        try {
            const activeFilters = Object.fromEntries(
                Object.entries(filters).filter(([_, v]) => v !== '')
            );
            const response = await apiClient.get<PaginatedResponse<PropertyDto>>('/Properties', {
                params: activeFilters,
            });
            setProperties(response.data.items);
            setPagination({
                totalCount: response.data.totalCount,
                totalPages: response.data.totalPages,
                hasNextPage: response.data.hasNextPage,
                hasPreviousPage: response.data.hasPreviousPage,
            });
        } catch (error) {
            console.error('Failed to fetch properties:', error);
        } finally {
            setLoading(false);
        }
    }, [filters]);

    useEffect(() => {
        fetchProperties();
    }, [fetchProperties]);

    const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFilters((prev) => ({ ...prev, [name]: value, PageNumber: 1 }));
    };

    const clearFilters = () => {
        setFilters({
            City: '',
            Type: '',
            Status: '',
            MinPrice: '',
            MaxPrice: '',
            PageNumber: 1,
            PageSize: 12,
        });
    };

    return (
        <main className="min-h-screen bg-slate-50 pt-32">
            <Navbar />

            <div className="container mx-auto px-4 pb-24">
                {/* Header and Search */}
                <div className="flex flex-col mb-12">
                    <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">Discover Properties</h1>
                    <p className="text-slate-500 font-medium">Over {pagination.totalCount} properties available for you</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
                    {/* Filters - Desktop */}
                    <div className="hidden lg:block space-y-8">
                        <div className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100">
                            <div className="flex items-center justify-between mb-8">
                                <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                                    <SlidersHorizontal size={20} className="text-indigo-600" />
                                    Filters
                                </h3>
                                <button
                                    onClick={clearFilters}
                                    className="text-xs font-bold text-indigo-600 hover:text-indigo-700 uppercase tracking-wider"
                                >
                                    Clear All
                                </button>
                            </div>

                            <div className="space-y-6">
                                <div>
                                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 ml-1">Location</label>
                                    <div className="relative">
                                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                                        <input
                                            name="City"
                                            value={filters.City}
                                            onChange={handleFilterChange}
                                            className="w-full bg-slate-50 border-none rounded-2xl py-3.5 pl-10 pr-4 focus:ring-2 focus:ring-indigo-600 outline-none text-sm font-semibold transition-all"
                                            placeholder="e.g. Baku"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 ml-1">Property Type</label>
                                    <select
                                        name="Type"
                                        value={filters.Type}
                                        onChange={handleFilterChange}
                                        className="w-full bg-slate-50 border-none rounded-2xl py-3.5 px-4 focus:ring-2 focus:ring-indigo-600 outline-none text-sm font-semibold transition-all appearance-none cursor-pointer"
                                    >
                                        <option value="">Any Type</option>
                                        {Object.values(PropertyType).map(t => <option key={t} value={t}>{t}</option>)}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 ml-1">Status</label>
                                    <div className="flex gap-2">
                                        {['ForSale', 'ForRent'].map((s) => (
                                            <button
                                                key={s}
                                                onClick={() => setFilters(prev => ({ ...prev, Status: prev.Status === s ? '' : s, PageNumber: 1 }))}
                                                className={cn(
                                                    "flex-1 py-3 rounded-2xl text-xs font-bold uppercase tracking-widest transition-all border-2",
                                                    filters.Status === s
                                                        ? "bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-100"
                                                        : "bg-white border-slate-100 text-slate-400 hover:border-indigo-200"
                                                )}
                                            >
                                                {s === 'ForSale' ? 'Sale' : 'Rent'}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 ml-1">Price Range</label>
                                    <div className="grid grid-cols-2 gap-3">
                                        <input
                                            name="MinPrice"
                                            value={filters.MinPrice}
                                            onChange={handleFilterChange}
                                            className="w-full bg-slate-50 border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-indigo-600 outline-none text-sm font-semibold"
                                            placeholder="Min"
                                            type="number"
                                        />
                                        <input
                                            name="MaxPrice"
                                            value={filters.MaxPrice}
                                            onChange={handleFilterChange}
                                            className="w-full bg-slate-50 border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-indigo-600 outline-none text-sm font-semibold"
                                            placeholder="Max"
                                            type="number"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-indigo-900 p-8 rounded-[2.5rem] text-white relative overflow-hidden">
                            <div className="relative z-10">
                                <h4 className="text-xl font-bold mb-4">Want to sell your property?</h4>
                                <p className="text-indigo-200 text-sm mb-6 leading-relaxed">List your property today and reach thousands of potential buyers instantly.</p>
                                <button className="bg-white text-indigo-900 font-bold px-6 py-3 rounded-xl hover:bg-indigo-50 transition-all text-sm">
                                    Get Started
                                </button>
                            </div>
                            <div className="absolute top-[-20%] right-[-20%] w-40 h-40 bg-indigo-800 rounded-full blur-3xl opacity-50" />
                        </div>
                    </div>

                    {/* Properties Grid */}
                    <div className="lg:col-span-3">
                        {/* Mobile Filter Toggle */}
                        <div className="lg:hidden flex items-center justify-between mb-8 bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
                            <span className="font-bold text-slate-900">{pagination.totalCount} Results</span>
                            <button
                                onClick={() => setShowMobileFilters(true)}
                                className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-bold text-sm"
                            >
                                <SlidersHorizontal size={16} />
                                Filters
                            </button>
                        </div>

                        {loading ? (
                            <div className="flex flex-col items-center justify-center py-32">
                                <Loader2 className="w-12 h-12 text-indigo-600 animate-spin mb-6" />
                                <p className="text-slate-500 font-bold text-lg">Searching for your dream home...</p>
                            </div>
                        ) : (
                            <>
                                {properties.length > 0 ? (
                                    <>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                            {properties.map((property, index) => (
                                                <PropertyCard key={property.id} property={property} index={index} />
                                            ))}
                                        </div>

                                        {/* Pagination */}
                                        {pagination.totalPages > 1 && (
                                            <div className="flex justify-center items-center mt-16 gap-3">
                                                <button
                                                    disabled={!pagination.hasPreviousPage}
                                                    onClick={() => setFilters(prev => ({ ...prev, PageNumber: prev.PageNumber - 1 }))}
                                                    className="w-12 h-12 rounded-2xl bg-white border border-slate-100 flex items-center justify-center text-slate-600 hover:bg-indigo-600 hover:text-white transition-all disabled:opacity-30 shadow-sm"
                                                >
                                                    &larr;
                                                </button>

                                                {[...Array(pagination.totalPages)].map((_, i) => (
                                                    <button
                                                        key={i}
                                                        onClick={() => setFilters(prev => ({ ...prev, PageNumber: i + 1 }))}
                                                        className={cn(
                                                            "w-12 h-12 rounded-2xl font-bold text-sm transition-all shadow-sm",
                                                            filters.PageNumber === i + 1
                                                                ? "bg-indigo-600 text-white shadow-lg shadow-indigo-100"
                                                                : "bg-white border border-slate-100 text-slate-600 hover:border-indigo-600"
                                                        )}
                                                    >
                                                        {i + 1}
                                                    </button>
                                                ))}

                                                <button
                                                    disabled={!pagination.hasNextPage}
                                                    onClick={() => setFilters(prev => ({ ...prev, PageNumber: prev.PageNumber + 1 }))}
                                                    className="w-12 h-12 rounded-2xl bg-white border border-slate-100 flex items-center justify-center text-slate-600 hover:bg-indigo-600 hover:text-white transition-all disabled:opacity-30 shadow-sm"
                                                >
                                                    &rarr;
                                                </button>
                                            </div>
                                        )}
                                    </>
                                ) : (
                                    <div className="text-center py-32 bg-white rounded-[3rem] shadow-xl shadow-slate-200/50 border border-slate-100 px-10">
                                        <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-8">
                                            <Search size={40} className="text-slate-300" />
                                        </div>
                                        <h2 className="text-3xl font-black text-slate-900 mb-4">No matching properties</h2>
                                        <p className="text-slate-500 max-w-md mx-auto mb-10 leading-relaxed font-medium">
                                            We couldn&apos;t find any properties matching your current filters. Try adjusting your search criteria or clear all filters to start over.
                                        </p>
                                        <button
                                            onClick={clearFilters}
                                            className="bg-indigo-600 text-white font-bold px-10 py-4 rounded-2xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
                                        >
                                            Clear All Filters
                                        </button>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </div>

            <Footer />

            {/* Mobile Filters Modal */}
            <AnimatePresence>
                {showMobileFilters && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-slate-900/60 backdrop-blur-sm lg:hidden flex items-end"
                    >
                        <motion.div
                            initial={{ y: '100%' }}
                            animate={{ y: 0 }}
                            exit={{ y: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="bg-white w-full rounded-t-[3rem] p-8 max-h-[90vh] overflow-y-auto"
                        >
                            <div className="flex items-center justify-between mb-8">
                                <h3 className="text-2xl font-black text-slate-900">Filters</h3>
                                <button
                                    onClick={() => setShowMobileFilters(false)}
                                    className="p-2 rounded-full bg-slate-100 text-slate-500"
                                >
                                    <X size={24} />
                                </button>
                            </div>

                            <div className="space-y-8 pb-10">
                                {/* Mobile Filter Options - similar to desktop */}
                                <div>
                                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 ml-1">Location</label>
                                    <div className="relative">
                                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                                        <input
                                            name="City"
                                            value={filters.City}
                                            onChange={handleFilterChange}
                                            className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-indigo-600 outline-none font-bold"
                                            placeholder="e.g. Baku"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 ml-1">Property Type</label>
                                    <select
                                        name="Type"
                                        value={filters.Type}
                                        onChange={handleFilterChange}
                                        className="w-full bg-slate-50 border-none rounded-2xl py-4 px-4 focus:ring-2 focus:ring-indigo-600 outline-none font-bold appearance-none"
                                    >
                                        <option value="">Any Type</option>
                                        {Object.values(PropertyType).map(t => <option key={t} value={t}>{t}</option>)}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 ml-1">Status</label>
                                    <div className="flex gap-4">
                                        {['ForSale', 'ForRent'].map((s) => (
                                            <button
                                                key={s}
                                                onClick={() => setFilters(prev => ({ ...prev, Status: prev.Status === s ? '' : s, PageNumber: 1 }))}
                                                className={cn(
                                                    "flex-1 py-4 rounded-2xl text-sm font-bold uppercase tracking-widest transition-all border-2",
                                                    filters.Status === s
                                                        ? "bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-100"
                                                        : "bg-white border-slate-100 text-slate-400"
                                                )}
                                            >
                                                {s === 'ForSale' ? 'Sale' : 'Rent'}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <button
                                    onClick={() => setShowMobileFilters(false)}
                                    className="w-full bg-indigo-600 text-white font-bold py-5 rounded-2xl shadow-xl shadow-indigo-100 text-lg"
                                >
                                    Apply Filters
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </main>
    );
};

export default PropertiesPage;
