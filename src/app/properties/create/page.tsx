'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Image from 'next/image';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import apiClient from '@/lib/api';
import {
    Building,
    MapPin,
    Banknote,
    Home,
    Image as ImageIcon,
    CheckCircle2,
    Loader2,
    ArrowRight,
    Info,
    Maximize2,
    Plus
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import { PropertyType, PropertyStatus } from '@/types';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

const propertySchema = z.object({
    title: z.string().min(5, 'Title must be at least 5 characters'),
    description: z.string().min(20, 'Description must be at least 20 characters'),
    type: z.string(),
    status: z.string(),
    price: z.number().min(0),
    currency: z.string().default('AZN'),
    area: z.number().min(1),
    bedrooms: z.number().min(0),
    bathrooms: z.number().min(0),
    livingRooms: z.number().min(0),
    floor: z.number().optional(),
    totalFloors: z.number().optional(),
    buildYear: z.number().optional(),
    city: z.string().min(2),
    district: z.string().min(2),
    neighborhood: z.string().optional(),
    address: z.string().min(5),
    hasBalcony: z.boolean().default(false),
    hasElevator: z.boolean().default(false),
    hasParking: z.boolean().default(false),
    isFurnished: z.boolean().default(false),
});

type PropertyForm = z.infer<typeof propertySchema>;

const CreatePropertyPage = () => {
    const [loading, setLoading] = useState(false);
    const [images, setImages] = useState<File[]>([]);
    const [previews, setPreviews] = useState<string[]>([]);
    const router = useRouter();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<PropertyForm>({
        resolver: zodResolver(propertySchema),
        defaultValues: {
            currency: 'AZN',
            hasBalcony: false,
            hasElevator: false,
            hasParking: false,
            isFurnished: false,
        }
    });

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const filesArray = Array.from(e.target.files);
            setImages(prev => [...prev, ...filesArray]);

            const newPreviews = filesArray.map(file => URL.createObjectURL(file));
            setPreviews(prev => [...prev, ...newPreviews]);
        }
    };

    const removeImage = (index: number) => {
        setImages(prev => prev.filter((_, i) => i !== index));
        setPreviews(prev => prev.filter((_, i) => i !== index));
    };

    const onSubmit = async (data: PropertyForm) => {
        if (images.length === 0) {
            toast.error('Please upload at least one image.');
            return;
        }

        setLoading(true);
        try {
            const formData = new FormData();

            // Append all form fields
            Object.entries(data).forEach(([key, value]) => {
                if (value !== undefined && value !== null) {
                    formData.append(key, value.toString());
                }
            });

            // Append images
            images.forEach((file, index) => {
                formData.append('images', file);
                if (index === 0) formData.append('mainImageIndex', '0');
            });

            await apiClient.post('/Properties', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            toast.success('Property submitted successfully! It will be visible after admin approval.');
            router.push('/properties');
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Failed to submit property. Please check all fields.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-slate-50 pt-32 pb-24">
            <Navbar />

            <div className="container mx-auto px-4 max-w-5xl">
                <div className="mb-12">
                    <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">List Your Property</h1>
                    <p className="text-slate-500 font-medium">Reach over 10,000 potential buyers and tenants every month.</p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-10">
                    {/* Basic Info */}
                    <div className="bg-white p-10 rounded-[3rem] shadow-2xl shadow-slate-200/50 border border-slate-100">
                        <h3 className="text-2xl font-black text-slate-900 mb-10 flex items-center gap-4">
                            <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
                                <Info size={20} />
                            </div>
                            Basic Information
                        </h3>

                        <div className="space-y-8">
                            <div className="space-y-3 font-bold">
                                <label className="text-xs text-slate-400 uppercase tracking-widest ml-1">Property Title</label>
                                <input
                                    {...register('title')}
                                    placeholder="e.g. Luxurious 3-Bedroom Apartment in White City"
                                    className="w-full bg-slate-50 border-none rounded-2xl py-5 px-6 focus:ring-2 focus:ring-indigo-600 outline-none text-slate-700"
                                />
                                {errors.title && <p className="text-red-500 text-[10px] font-black uppercase mt-1 ml-1 tracking-tighter">{errors.title.message}</p>}
                            </div>

                            <div className="space-y-3 font-bold">
                                <label className="text-xs text-slate-400 uppercase tracking-widest ml-1">Detailed Description</label>
                                <textarea
                                    {...register('description')}
                                    rows={6}
                                    placeholder="Describe the features, amenities, and unique selling points..."
                                    className="w-full bg-slate-50 border-none rounded-[2rem] py-5 px-6 focus:ring-2 focus:ring-indigo-600 outline-none text-slate-700 resize-none"
                                />
                                {errors.description && <p className="text-red-500 text-[10px] font-black uppercase mt-1 ml-1 tracking-tighter">{errors.description.message}</p>}
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-3 font-bold">
                                    <label className="text-xs text-slate-400 uppercase tracking-widest ml-1">Listing Type</label>
                                    <select
                                        {...register('status')}
                                        className="w-full bg-slate-50 border-none rounded-2xl py-5 px-6 focus:ring-2 focus:ring-indigo-600 outline-none text-slate-700 appearance-none cursor-pointer"
                                    >
                                        <option value="">Select Status</option>
                                        <option value="ForSale">For Sale</option>
                                        <option value="ForRent">For Rent</option>
                                    </select>
                                </div>
                                <div className="space-y-3 font-bold">
                                    <label className="text-xs text-slate-400 uppercase tracking-widest ml-1">Property Category</label>
                                    <select
                                        {...register('type')}
                                        className="w-full bg-slate-50 border-none rounded-2xl py-5 px-6 focus:ring-2 focus:ring-indigo-600 outline-none text-slate-700 appearance-none cursor-pointer"
                                    >
                                        <option value="">Select Category</option>
                                        {Object.values(PropertyType).map(t => <option key={t} value={t}>{t}</option>)}
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Pricing and Details */}
                    <div className="bg-white p-10 rounded-[3rem] shadow-2xl shadow-slate-200/50 border border-slate-100">
                        <h3 className="text-2xl font-black text-slate-900 mb-10 flex items-center gap-4">
                            <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
                                <Banknote size={20} />
                            </div>
                            Pricing & Specifications
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                            <div className="space-y-3 font-bold">
                                <label className="text-xs text-slate-400 uppercase tracking-widest ml-1">Price</label>
                                <div className="relative">
                                    <input
                                        {...register('price', { valueAsNumber: true })}
                                        type="number"
                                        placeholder="0.00"
                                        className="w-full bg-slate-50 border-none rounded-2xl py-5 px-6 focus:ring-2 focus:ring-indigo-600 outline-none text-slate-700"
                                    />
                                    <div className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 font-black text-sm">AZN</div>
                                </div>
                            </div>
                            <div className="space-y-3 font-bold">
                                <label className="text-xs text-slate-400 uppercase tracking-widest ml-1">Area (m²)</label>
                                <div className="relative">
                                    <Maximize2 size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300" />
                                    <input
                                        {...register('area', { valueAsNumber: true })}
                                        type="number"
                                        placeholder="0"
                                        className="w-full bg-slate-50 border-none rounded-2xl py-5 pl-14 pr-6 focus:ring-2 focus:ring-indigo-600 outline-none text-slate-700"
                                    />
                                </div>
                            </div>
                            <div className="space-y-3 font-bold">
                                <label className="text-xs text-slate-400 uppercase tracking-widest ml-1">Build Year</label>
                                <input
                                    {...register('buildYear', { valueAsNumber: true })}
                                    type="number"
                                    placeholder="2024"
                                    className="w-full bg-slate-50 border-none rounded-2xl py-5 px-6 focus:ring-2 focus:ring-indigo-600 outline-none text-slate-700"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            {[
                                { label: 'Bedrooms', name: 'bedrooms' },
                                { label: 'Bathrooms', name: 'bathrooms' },
                                { label: 'Living Rooms', name: 'livingRooms' },
                                { label: 'Floor', name: 'floor' },
                            ].map((item) => (
                                <div key={item.name} className="space-y-3 font-bold">
                                    <label className="text-xs text-slate-400 uppercase tracking-widest ml-1">{item.label}</label>
                                    <input
                                        {...register(item.name as any, { valueAsNumber: true })}
                                        type="number"
                                        placeholder="0"
                                        className="w-full bg-slate-50 border-none rounded-2xl py-5 px-6 focus:ring-2 focus:ring-indigo-600 outline-none text-slate-700"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Amenities Multi-checkbox */}
                    <div className="bg-white p-10 rounded-[3rem] shadow-2xl shadow-slate-200/50 border border-slate-100">
                        <h3 className="text-2xl font-black text-slate-900 mb-10">Premium Features</h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            {[
                                { label: 'Has Balcony', name: 'hasBalcony' },
                                { label: 'Has Elevator', name: 'hasElevator' },
                                { label: 'Has Parking', name: 'hasParking' },
                                { label: 'Is Furnished', name: 'isFurnished' },
                            ].map((item) => (
                                <label key={item.name} className="flex items-center gap-4 p-6 bg-slate-50/50 border-2 border-slate-50 rounded-3xl cursor-pointer hover:bg-white hover:border-indigo-100 transition-all group">
                                    <input
                                        type="checkbox"
                                        {...register(item.name as any)}
                                        className="w-6 h-6 rounded-lg text-indigo-600 focus:ring-indigo-600"
                                    />
                                    <span className="text-xs font-black text-slate-500 group-hover:text-slate-900 uppercase tracking-widest">{item.label}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Location */}
                    <div className="bg-white p-10 rounded-[3rem] shadow-2xl shadow-slate-200/50 border border-slate-100">
                        <h3 className="text-2xl font-black text-slate-900 mb-10 flex items-center gap-4">
                            <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
                                <MapPin size={20} />
                            </div>
                            Precise Location
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                            <div className="space-y-3 font-bold">
                                <label className="text-xs text-slate-400 uppercase tracking-widest ml-1">City</label>
                                <input
                                    {...register('city')}
                                    placeholder="e.g. Baku"
                                    className="w-full bg-slate-50 border-none rounded-2xl py-5 px-6 focus:ring-2 focus:ring-indigo-600 outline-none text-slate-700"
                                />
                            </div>
                            <div className="space-y-3 font-bold">
                                <label className="text-xs text-slate-400 uppercase tracking-widest ml-1">District</label>
                                <input
                                    {...register('district')}
                                    placeholder="e.g. Sabail"
                                    className="w-full bg-slate-50 border-none rounded-2xl py-5 px-6 focus:ring-2 focus:ring-indigo-600 outline-none text-slate-700"
                                />
                            </div>
                            <div className="space-y-3 font-bold">
                                <label className="text-xs text-slate-400 uppercase tracking-widest ml-1">Neighborhood</label>
                                <input
                                    {...register('neighborhood')}
                                    placeholder="e.g. Badamdar"
                                    className="w-full bg-slate-50 border-none rounded-2xl py-5 px-6 focus:ring-2 focus:ring-indigo-600 outline-none text-slate-700"
                                />
                            </div>
                        </div>

                        <div className="space-y-3 font-bold">
                            <label className="text-xs text-slate-400 uppercase tracking-widest ml-1">Full Physical Address</label>
                            <input
                                {...register('address')}
                                placeholder="Full address details for precise mapping..."
                                className="w-full bg-slate-50 border-none rounded-2xl py-5 px-6 focus:ring-2 focus:ring-indigo-600 outline-none text-slate-700"
                            />
                        </div>
                    </div>

                    {/* Image Upload */}
                    <div className="bg-white p-10 rounded-[3rem] shadow-2xl shadow-slate-200/50 border border-slate-100">
                        <h3 className="text-2xl font-black text-slate-900 mb-10 flex items-center gap-4">
                            <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
                                <ImageIcon size={20} />
                            </div>
                            Gallery & Visuals
                        </h3>

                        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 mb-10">
                            <label className="relative aspect-[4/3] rounded-3xl bg-slate-50 border-4 border-dashed border-slate-100 flex flex-col items-center justify-center cursor-pointer hover:bg-slate-100 transition-all group overflow-hidden">
                                <Plus size={32} className="text-slate-300 group-hover:text-indigo-600 transition-colors" />
                                <span className="text-[10px] font-black uppercase text-slate-400 mt-2 tracking-widest">Add Media</span>
                                <input
                                    type="file"
                                    multiple
                                    accept="image/*"
                                    className="hidden"
                                    onChange={handleImageChange}
                                />
                            </label>

                            {previews.map((src, i) => (
                                <div key={src} className="relative aspect-[4/3] rounded-3xl overflow-hidden group">
                                    <Image src={src} alt="Preview" fill className="object-cover" />
                                    <button
                                        type="button"
                                        onClick={() => removeImage(i)}
                                        className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-xl shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                                    >
                                        <Plus size={16} className="rotate-45" />
                                    </button>
                                    {i === 0 && (
                                        <div className="absolute bottom-2 left-2 bg-indigo-600 text-white text-[8px] font-black uppercase px-2 py-1 rounded-lg">
                                            Cover
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>

                        <div className="flex items-start gap-4 p-6 bg-amber-50 rounded-3xl text-amber-900 border border-amber-100">
                            <CheckCircle2 size={24} className="text-amber-500 flex-shrink-0" />
                            <p className="text-xs font-bold leading-relaxed">
                                First image will be used as the property cover. High-quality images (min 1920x1080) increase conversion by 40%.
                            </p>
                        </div>
                    </div>

                    <div className="flex justify-end">
                        <button
                            type="submit"
                            disabled={loading}
                            className="px-12 py-6 bg-slate-900 text-white rounded-[2.5rem] font-black uppercase tracking-[0.3em] text-sm hover:bg-black transition-all shadow-2xl shadow-indigo-200 flex items-center gap-4 disabled:opacity-50"
                        >
                            {loading ? <Loader2 className="animate-spin w-5 h-5" /> : <span>Publish Property</span>}
                            {!loading && <ArrowRight size={20} />}
                        </button>
                    </div>
                </form>
            </div>

            <Footer />
        </main>
    );
};

export default CreatePropertyPage;
