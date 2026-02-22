'use client';

import React, { useEffect, useState } from 'react';
import apiClient from '@/lib/api';
import { PropertyDto, PaginatedResponse } from '@/types';
import {
    Trash2,
    Star,
    Search,
    Loader2,
    Eye,
    Filter,
    MapPin,
    TrendingUp,
    MoreVertical
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import { cn, formatPrice } from '@/lib/utils';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

const ManageProperties = () => {
    const [properties, setProperties] = useState<PropertyDto[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    const fetchProperties = async () => {
        setLoading(true);
        try {
            const response = await apiClient.get<PaginatedResponse<PropertyDto>>('/Properties', {
                params: { PageSize: 50 }
            });
            setProperties(response.data.items);
        } catch (error) {
            console.error('Failed to fetch properties:', error);
            toast.error('Could not load properties database.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProperties();
    }, []);

    const handleDelete = async (id: number) => {
        if (!confirm('Permanently delete this property? This cannot be undone.')) return;
        try {
            await apiClient.delete(`/Admin/properties/${id}`);
            toast.success('Property deleted.');
            setProperties(properties.filter(p => p.id !== id));
        } catch (error) {
            toast.error('Deletion failed.');
        }
    };

    const toggleFeature = async (id: number, currentFeatured: boolean) => {
        try {
            await apiClient.put(`/Admin/properties/${id}/feature`, { isFeatured: !currentFeatured });
            toast.success(currentFeatured ? 'Removed from featured' : 'Marked as featured');
            setProperties(properties.map(p => p.id === id ? { ...p, isFeatured: !currentFeatured } : p));
        } catch (error) {
            toast.error('Action failed.');
        }
    };

    const filtered = properties.filter(p =>
        p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.city.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                    <h2 className="text-3xl font-black text-slate-900">Manage Properties</h2>
                    <p className="text-slate-500 font-medium tracking-tight">Access, feature or remove properties from the platform</p>
                </div>

                <div className="flex items-center gap-4 w-full md:w-auto">
                    <div className="relative flex-grow md:w-80">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                        <input
                            type="text"
                            placeholder="Search by title or city..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-white border-none rounded-2xl py-4 pl-12 pr-6 shadow-xl shadow-slate-200/40 text-sm font-bold focus:ring-2 focus:ring-indigo-600 outline-none"
                        />
                    </div>
                    <button className="p-4 bg-white rounded-2xl shadow-xl shadow-slate-200/40 text-slate-400 hover:text-indigo-600 transition-all">
                        <Filter size={20} />
                    </button>
                </div>
            </div>

            <div className="bg-white rounded-[3rem] shadow-2xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
                {loading ? (
                    <div className="flex flex-col items-center justify-center py-40">
                        <Loader2 className="w-12 h-12 text-indigo-600 animate-spin mb-6" />
                        <p className="text-slate-500 font-bold italic">Scanning listings...</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-slate-50 border-b border-slate-100 text-[10px] font-black uppercase text-slate-400 tracking-[0.15em]">
                                    <th className="px-10 py-6">Property Insight</th>
                                    <th className="px-6 py-6">Listing Metrics</th>
                                    <th className="px-6 py-6">Visibility Status</th>
                                    <th className="px-6 py-6">Owner</th>
                                    <th className="px-10 py-6 text-right">Modifications</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {filtered.map((property) => (
                                    <tr key={property.id} className="hover:bg-indigo-50/20 transition-colors group">
                                        <td className="px-10 py-6">
                                            <div className="flex items-center gap-6">
                                                <div className="relative w-24 h-16 rounded-xl overflow-hidden shadow-sm flex-shrink-0">
                                                    <Image
                                                        src={property.images[0]?.url || 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6'}
                                                        alt={property.title}
                                                        fill
                                                        className="object-cover"
                                                    />
                                                </div>
                                                <div>
                                                    <p className="text-sm font-black text-slate-900 group-hover:text-indigo-600 transition-colors truncate max-w-[200px]">{property.title}</p>
                                                    <p className="flex items-center gap-1 text-[10px] text-slate-400 font-bold mt-1">
                                                        <MapPin size={12} className="text-indigo-500" />
                                                        {property.city}, {property.district}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-6">
                                            <div className="space-y-1">
                                                <p className="text-sm font-black text-slate-900">{formatPrice(property.price, property.currency)}</p>
                                                <div className="flex items-center gap-2 text-[10px] font-black text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded w-fit capitalize">
                                                    {property.status.replace(/([A-Z])/g, ' $1').trim()}
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-6">
                                            <div className="flex flex-col gap-2">
                                                <div className="flex items-center gap-2">
                                                    <Eye size={14} className="text-slate-300" />
                                                    <span className="text-xs font-bold text-slate-500">{property.viewCount} views</span>
                                                </div>
                                                {property.isFeatured && (
                                                    <div className="flex items-center gap-2 text-indigo-600">
                                                        <TrendingUp size={14} />
                                                        <span className="text-[10px] font-black uppercase tracking-widest">Featured Active</span>
                                                    </div>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-6 py-6">
                                            <p className="text-sm font-bold text-slate-700">{property.user.fullName}</p>
                                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-none mt-1">Contract Agent</p>
                                        </td>
                                        <td className="px-10 py-6 text-right">
                                            <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button
                                                    onClick={() => toggleFeature(property.id, property.isFeatured)}
                                                    className={cn(
                                                        "p-3 rounded-2xl transition-all shadow-sm",
                                                        property.isFeatured ? "bg-indigo-600 text-white" : "bg-white border border-slate-100 text-slate-300 hover:text-indigo-600 hover:border-indigo-100"
                                                    )}
                                                >
                                                    <Star size={18} fill={property.isFeatured ? "currentColor" : "none"} />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(property.id)}
                                                    className="p-3 bg-white border border-slate-100 rounded-2xl text-slate-300 hover:text-red-500 hover:border-red-100 transition-all shadow-sm"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                                <button className="p-3 bg-white border border-slate-100 rounded-2xl text-slate-300 hover:text-slate-900 transition-all shadow-sm">
                                                    <MoreVertical size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ManageProperties;
