'use client';

import React, { useEffect, useState } from 'react';
import apiClient from '@/lib/api';
import { PropertyDto } from '@/types';
import {
    Check,
    X,
    MapPin,
    Loader2,
    ExternalLink,
    Clock,
    Home
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import { cn, formatPrice } from '@/lib/utils';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

const PendingApprovals = () => {
    const [properties, setProperties] = useState<PropertyDto[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchPending = async () => {
        setLoading(true);
        try {
            const response = await apiClient.get<PropertyDto[]>('/Admin/properties/pending');
            setProperties(response.data);
        } catch (error) {
            console.error('Failed to fetch pending properties:', error);
            toast.error('Could not load pending properties.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPending();
    }, []);

    const handleApprove = async (id: number) => {
        try {
            await apiClient.put(`/Admin/properties/${id}/approve`);
            toast.success('Property approved successfully.');
            setProperties(properties.filter(p => p.id !== id));
        } catch (error) {
            toast.error('Approval failed.');
        }
    };

    const handleReject = async (id: number) => {
        if (!confirm('Are you sure you want to reject this property?')) return;
        try {
            await apiClient.put(`/Admin/properties/${id}/reject`);
            toast.success('Property rejected.');
            setProperties(properties.filter(p => p.id !== id));
        } catch (error) {
            toast.error('Rejection failed.');
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-3xl font-black text-slate-900">Pending Approvals</h2>
                    <p className="text-slate-500 font-medium tracking-tight">Review new property submissions for quality and accuracy</p>
                </div>
                <div className="bg-amber-100 text-amber-700 px-6 py-3 rounded-2xl flex items-center gap-3 font-black text-xs uppercase tracking-widest shadow-lg shadow-amber-900/5">
                    <Clock size={16} />
                    {properties.length} Submissions
                </div>
            </div>

            {loading ? (
                <div className="flex flex-col items-center justify-center py-40">
                    <Loader2 className="w-12 h-12 text-indigo-600 animate-spin mb-6" />
                    <p className="text-slate-500 font-bold italic">Loading submission queue...</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    <AnimatePresence>
                        {properties.length > 0 ? (
                            properties.map((property, i) => (
                                <motion.div
                                    key={property.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ delay: i * 0.05 }}
                                    className="bg-white rounded-[2.5rem] overflow-hidden shadow-2xl shadow-slate-200/40 border border-slate-100 flex flex-col group"
                                >
                                    <div className="relative h-60">
                                        <Image
                                            src={property.images[0]?.url || 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6'}
                                            alt={property.title}
                                            fill
                                            className="object-cover group-hover:scale-110 transition-transform duration-700"
                                        />
                                        <div className="absolute top-6 left-6 flex flex-col gap-2">
                                            <span className="bg-white/90 backdrop-blur-md text-slate-900 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg">
                                                {property.type}
                                            </span>
                                        </div>
                                        <Link
                                            href={`/properties/${property.id}`}
                                            className="absolute bottom-6 right-6 w-12 h-12 bg-indigo-600 text-white rounded-2xl flex items-center justify-center shadow-xl shadow-indigo-200 hover:bg-indigo-700 transition-all scale-0 group-hover:scale-100"
                                        >
                                            <ExternalLink size={20} />
                                        </Link>
                                    </div>

                                    <div className="p-8 flex-grow">
                                        <div className="flex justify-between items-start mb-4">
                                            <h4 className="text-xl font-black text-slate-900 leading-tight group-hover:text-indigo-600 transition-colors line-clamp-1">{property.title}</h4>
                                        </div>

                                        <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-wider mb-6">
                                            <MapPin size={14} className="text-indigo-500" />
                                            {property.city}, {property.district}
                                        </div>

                                        <div className="flex items-center justify-between py-4 border-t border-slate-50 text-slate-900">
                                            <p className="text-2xl font-black">{formatPrice(property.price, property.currency)}</p>
                                            <div className="text-right">
                                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">Listed by</p>
                                                <p className="text-xs font-bold">{property.user.fullName}</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="p-4 bg-slate-50 flex gap-4">
                                        <button
                                            onClick={() => handleReject(property.id)}
                                            className="flex-1 flex items-center justify-center gap-2 bg-white text-red-500 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-red-50 transition-all border border-slate-100 shadow-sm"
                                        >
                                            <X size={18} />
                                            Reject
                                        </button>
                                        <button
                                            onClick={() => handleApprove(property.id)}
                                            className="flex-1 flex items-center justify-center gap-2 bg-indigo-600 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100"
                                        >
                                            <Check size={18} />
                                            Approve
                                        </button>
                                    </div>
                                </motion.div>
                            ))
                        ) : (
                            <div className="col-span-full py-40 text-center bg-white rounded-[3rem] border-4 border-dashed border-slate-100">
                                <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-8 text-slate-200">
                                    <Home size={48} />
                                </div>
                                <h3 className="text-2xl font-black text-slate-300">Queue is empty</h3>
                                <p className="text-slate-400 mt-2">All submissions have been processed.</p>
                            </div>
                        )}
                    </AnimatePresence>
                </div>
            )}
        </div>
    );
};

export default PendingApprovals;
