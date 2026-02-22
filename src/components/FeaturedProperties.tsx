'use client';

import React, { useEffect, useState } from 'react';
import { PropertyDto, PaginatedResponse } from '@/types';
import apiClient from '@/lib/api';
import PropertyCard from './PropertyCard';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Loader2 } from 'lucide-react';

const FeaturedProperties = () => {
    const [properties, setProperties] = useState<PropertyDto[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProperties = async () => {
            try {
                const response = await apiClient.get<PaginatedResponse<PropertyDto>>('/Properties', {
                    params: { PageSize: 6 }
                });
                setProperties(response.data.items);
            } catch (error) {
                console.error('Failed to fetch properties:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchProperties();
    }, []);

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center py-24">
                <Loader2 className="w-10 h-10 text-indigo-600 animate-spin mb-4" />
                <p className="text-slate-500 font-medium">Loading amazing properties...</p>
            </div>
        );
    }

    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <div>
                        <span className="text-indigo-600 font-bold uppercase tracking-[0.2em] text-xs mb-3 block">Latest Additions</span>
                        <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight">Featured <br /> Properties</h2>
                    </div>
                    <Link
                        href="/properties"
                        className="group flex items-center gap-3 bg-slate-50 hover:bg-indigo-600 hover:text-white px-8 py-4 rounded-2xl transition-all duration-300 font-bold shadow-sm"
                    >
                        <span>View All Properties</span>
                        <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
                    {properties.length > 0 ? (
                        properties.map((property, index) => (
                            <PropertyCard key={property.id} property={property} index={index} />
                        ))
                    ) : (
                        <div className="col-span-full text-center py-20 bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-200">
                            <p className="text-slate-500 font-bold text-xl mb-4">No properties found at the moment.</p>
                            <p className="text-slate-400">Check back later or try adjusting your search filters.</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default FeaturedProperties;
