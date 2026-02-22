'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { PropertyDto } from '@/types';
import apiClient from '@/lib/api';
import { formatPrice, cn } from '@/lib/utils';
import {
    Bed, Bath, Square, MapPin, Calendar, Eye,
    Share2, Heart, Phone, Mail, ChevronLeft, ChevronRight,
    Maximize2, CheckCircle2, User, Loader2
} from 'lucide-react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

const PropertyDetailPage = () => {
    const { id } = useParams();
    const [property, setProperty] = useState<PropertyDto | null>(null);
    const [loading, setLoading] = useState(true);
    const [activeImage, setActiveImage] = useState(0);

    useEffect(() => {
        const fetchProperty = async () => {
            try {
                const response = await apiClient.get<PropertyDto>(`/Properties/${id}`);
                setProperty(response.data);
            } catch (error) {
                console.error('Failed to fetch property details:', error);
            } finally {
                setLoading(false);
            }
        };

        if (id) fetchProperty();
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen bg-white flex flex-col items-center justify-center">
                <Loader2 className="w-12 h-12 text-indigo-600 animate-spin mb-6" />
                <p className="text-slate-500 font-bold text-lg italic">Curating your property experience...</p>
            </div>
        );
    }

    if (!property) {
        return (
            <div className="min-h-screen bg-slate-50 pt-32 pb-24 text-center">
                <Navbar />
                <div className="container mx-auto px-4 py-24 bg-white rounded-[3rem] shadow-xl border border-slate-100 max-w-4xl">
                    <h2 className="text-3xl font-black text-slate-900 mb-6">Property Not Found</h2>
                    <p className="text-slate-500 text-lg mb-10">We couldn&apos;t find the property you&apos;re looking for. It might have been removed or the link is incorrect.</p>
                    <a href="/properties" className="bg-indigo-600 text-white font-bold px-10 py-4 rounded-2xl">Return to Listings</a>
                </div>
                <Footer />
            </div>
        );
    }

    const features = [
        { label: 'Bedrooms', value: property.bedrooms, icon: Bed },
        { label: 'Bathrooms', value: property.bathrooms, icon: Bath },
        { label: 'Living Rooms', value: property.livingRooms, icon: Maximize2 },
        { label: 'Area', value: `${property.area} m²`, icon: Square },
        { label: 'Floor', value: property.floor, icon: Calendar },
        { label: 'Build Year', value: property.buildYear, icon: Calendar },
    ];

    const amenities = [
        { label: 'Balcony', status: property.hasBalcony },
        { label: 'Elevator', status: property.hasElevator },
        { label: 'Parking', status: property.hasParking },
        { label: 'Furnished', status: property.isFurnished },
    ];

    return (
        <main className="min-h-screen bg-white pt-24">
            <Navbar />

            <div className="container mx-auto px-4 pb-24">
                {/* Gallery Section */}
                <section className="mt-8 mb-16">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[500px] md:h-[650px]">
                        {/* Main Image */}
                        <div className="lg:col-span-8 relative rounded-[2.5rem] overflow-hidden group shadow-2xl">
                            <Image
                                src={property.images[activeImage]?.url || 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6'}
                                alt={property.title}
                                fill
                                priority
                                className="object-cover transition-transform duration-1000 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                            <div className="absolute bottom-10 left-10 flex gap-4">
                                <button
                                    onClick={() => setActiveImage(prev => prev > 0 ? prev - 1 : property.images.length - 1)}
                                    className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-xl border border-white/30 text-white flex items-center justify-center hover:bg-white hover:text-slate-900 transition-all shadow-xl"
                                >
                                    <ChevronLeft size={24} />
                                </button>
                                <button
                                    onClick={() => setActiveImage(prev => prev < property.images.length - 1 ? prev + 1 : 0)}
                                    className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-xl border border-white/30 text-white flex items-center justify-center hover:bg-white hover:text-slate-900 transition-all shadow-xl"
                                >
                                    <ChevronRight size={24} />
                                </button>
                            </div>

                            <div className="absolute top-10 right-10 flex gap-3">
                                <button className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 text-white flex items-center justify-center hover:bg-white hover:text-indigo-600 transition-all">
                                    <Share2 size={20} />
                                </button>
                                <button className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 text-white flex items-center justify-center hover:bg-white hover:text-red-500 transition-all">
                                    <Heart size={20} />
                                </button>
                            </div>
                        </div>

                        {/* Thumbnail Sidebar */}
                        <div className="lg:col-span-4 grid grid-rows-2 gap-6">
                            {property.images.slice(1, 3).map((img, i) => (
                                <div
                                    key={i}
                                    className="relative rounded-[2rem] overflow-hidden cursor-pointer shadow-lg group"
                                    onClick={() => {
                                        const idx = property.images.findIndex(item => item.id === img.id);
                                        setActiveImage(idx);
                                    }}
                                >
                                    <Image
                                        src={img.url}
                                        alt={property.title}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-slate-900/10 hover:bg-transparent transition-colors" />
                                </div>
                            ))}
                            {property.images.length > 3 && (
                                <div className="absolute bottom-6 right-6 lg:static">
                                    {/* This is a placeholder for "Show more photos" */}
                                </div>
                            )}
                        </div>
                    </div>
                </section>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                    {/* Main Content */}
                    <div className="lg:col-span-8">
                        <div className="mb-12">
                            <div className="flex flex-wrap items-center gap-4 mb-4">
                                <span className={cn(
                                    "px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest",
                                    property.status === 'ForSale' ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
                                )}>
                                    {property.status === 'ForSale' ? 'Property for Sale' : 'Property for Rent'}
                                </span>
                                <span className="bg-indigo-50 text-indigo-700 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest">
                                    {property.type}
                                </span>
                                <span className="flex items-center gap-2 text-slate-400 text-sm font-bold">
                                    <Calendar size={16} />
                                    Added {new Date(property.createdAt).toLocaleDateString()}
                                </span>
                                <span className="flex items-center gap-2 text-slate-400 text-sm font-bold ml-auto">
                                    <Eye size={16} />
                                    {property.viewCount} views
                                </span>
                            </div>
                            <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 leading-tight">{property.title}</h1>
                            <div className="flex items-center gap-2 text-slate-500 text-xl font-medium">
                                <MapPin size={24} className="text-indigo-600" />
                                {property.fullLocation}
                            </div>
                        </div>

                        {/* Stats Bar */}
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 py-10 px-8 bg-slate-50 rounded-[2.5rem] mb-16 shadow-inner border border-slate-100">
                            {features.map((feature, i) => (
                                <div key={i} className="flex flex-col items-center gap-2">
                                    <div className="w-12 h-12 rounded-2xl bg-white text-indigo-600 flex items-center justify-center shadow-md">
                                        <feature.icon size={22} />
                                    </div>
                                    <span className="text-lg font-black text-slate-900">{feature.value || 'N/A'}</span>
                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">{feature.label}</span>
                                </div>
                            ))}
                        </div>

                        <div className="mb-16">
                            <h3 className="text-2xl font-black text-slate-900 mb-8 border-l-4 border-indigo-600 pl-6">Description</h3>
                            <p className="text-slate-600 text-lg leading-relaxed whitespace-pre-line font-medium">
                                {property.description}
                            </p>
                        </div>

                        <div className="mb-16">
                            <h3 className="text-2xl font-black text-slate-900 mb-8 border-l-4 border-indigo-600 pl-6">Amenities</h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                                {amenities.map((amenity, i) => (
                                    <div key={i} className={cn(
                                        "flex items-center gap-4 p-5 rounded-3xl border-2 transition-all duration-300",
                                        amenity.status
                                            ? "bg-emerald-50/50 border-emerald-100 text-emerald-900"
                                            : "bg-slate-50 border-slate-100 text-slate-400"
                                    )}>
                                        <CheckCircle2 size={24} className={amenity.status ? "text-emerald-500" : "text-slate-200"} />
                                        <span className="font-black text-sm uppercase tracking-wider">{amenity.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="lg:col-span-4">
                        <div className="sticky top-32 space-y-8">
                            {/* Pricing Card */}
                            <div className="bg-indigo-600 p-10 rounded-[3rem] text-white shadow-2xl shadow-indigo-100 transform hover:scale-[1.02] transition-all">
                                <span className="text-sm font-bold uppercase tracking-[0.3em] text-indigo-200 mb-4 block">Request Price</span>
                                <div className="flex items-baseline gap-2 mb-4">
                                    <h2 className="text-5xl font-black">{formatPrice(property.price, property.currency)}</h2>
                                    <span className="text-lg text-indigo-200 font-medium">
                                        {property.status === 'ForRent' ? '/ month' : ''}
                                    </span>
                                </div>
                                <div className="h-px bg-indigo-500 my-8" />
                                <div className="space-y-4">
                                    <button className="w-full bg-white text-indigo-600 font-black py-5 rounded-2xl hover:bg-slate-50 transition-all flex items-center justify-center gap-3 shadow-xl">
                                        <Phone size={20} />
                                        Call Agent
                                    </button>
                                    <button className="w-full bg-indigo-700 text-white font-black py-5 rounded-2xl hover:bg-indigo-800 transition-all flex items-center justify-center gap-3 border border-indigo-400/30">
                                        <Mail size={20} />
                                        Inquiry
                                    </button>
                                </div>
                            </div>

                            {/* Agent Card */}
                            <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-xl shadow-slate-100">
                                <h4 className="text-xl font-black text-slate-900 mb-8">Listed by</h4>
                                <div className="flex items-center gap-6 mb-8">
                                    <div className="relative w-24 h-24 rounded-[2rem] overflow-hidden bg-slate-100 border-4 border-slate-50">
                                        <User className="absolute inset-0 m-auto text-slate-300 w-12 h-12" />
                                    </div>
                                    <div>
                                        <h5 className="text-2xl font-black text-slate-900">{property.user.fullName}</h5>
                                        <p className="text-indigo-600 font-bold uppercase tracking-wider text-xs">Real Estate Agent</p>
                                    </div>
                                </div>
                                <div className="space-y-4 text-slate-500 mb-10">
                                    <p className="flex items-center gap-3 font-bold text-sm">
                                        <Mail size={18} className="text-slate-300" />
                                        {property.user.email}
                                    </p>
                                    {property.user.phoneNumber && (
                                        <p className="flex items-center gap-3 font-bold text-sm">
                                            <Phone size={18} className="text-slate-300" />
                                            {property.user.phoneNumber}
                                        </p>
                                    )}
                                </div>
                                <button className="w-full bg-slate-900 text-white font-black py-4 rounded-2xl hover:bg-black transition-all">
                                    View Profile
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
};

export default PropertyDetailPage;
