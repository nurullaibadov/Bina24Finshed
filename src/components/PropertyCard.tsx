'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Bed, Bath, Square, MapPin, Heart } from 'lucide-react';
import { PropertyDto } from '@/types';
import { cn, formatPrice } from '@/lib/utils';
import { motion } from 'framer-motion';

interface PropertyCardProps {
    property: PropertyDto;
    index?: number;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property, index = 0 }) => {
    const mainImage = property.images?.find(img => img.isMain)?.url ||
        property.images?.[0]?.url ||
        'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group bg-white rounded-3xl overflow-hidden border border-slate-100 hover:shadow-2xl hover:shadow-indigo-100 transition-all duration-500 flex flex-col h-full"
        >
            {/* Image Section */}
            <div className="relative h-64 overflow-hidden">
                <Image
                    src={mainImage}
                    alt={property.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                />

                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                    {property.isFeatured && (
                        <span className="bg-indigo-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-lg">
                            Featured
                        </span>
                    )}
                    <span className={cn(
                        "text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-lg",
                        property.status === 'ForSale' ? "bg-emerald-500 text-white" : "bg-amber-500 text-white"
                    )}>
                        {property.status === 'ForSale' ? 'For Sale' : 'For Rent'}
                    </span>
                </div>

                {/* Favorite Button */}
                <button className="absolute top-4 right-4 p-2.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white hover:bg-white hover:text-red-500 transition-all shadow-lg active:scale-90">
                    <Heart size={18} />
                </button>

                {/* Price Tag Overlay */}
                <div className="absolute bottom-4 left-4">
                    <div className="bg-white/90 backdrop-blur-md px-4 py-2 rounded-[1rem] shadow-xl">
                        <span className="text-xl font-black text-indigo-600">{formatPrice(property.price, property.currency)}</span>
                        {property.status === 'ForRent' && <span className="text-xs text-slate-500 font-medium font-sans"> /mo</span>}
                    </div>
                </div>
            </div>

            {/* Content Section */}
            <div className="p-6 flex flex-col flex-grow">
                <div className="mb-4">
                    <div className="flex items-center gap-1.5 text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                        <MapPin size={12} className="text-indigo-500" />
                        <span className="truncate">{property.city}, {property.district}</span>
                    </div>
                    <Link href={`/properties/${property.id}`}>
                        <h3 className="text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-1">
                            {property.title}
                        </h3>
                    </Link>
                </div>

                <p className="text-slate-500 text-sm line-clamp-2 mb-6 flex-grow leading-relaxed">
                    {property.description}
                </p>

                {/* Features Row */}
                <div className="grid grid-cols-3 gap-2 pt-4 border-t border-slate-50">
                    <div className="flex flex-col items-center gap-1">
                        <div className="p-2 rounded-xl bg-slate-50 text-slate-600 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                            <Bed size={16} />
                        </div>
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">{property.bedrooms} Beds</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                        <div className="p-2 rounded-xl bg-slate-50 text-slate-600 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                            <Bath size={16} />
                        </div>
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">{property.bathrooms} Baths</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                        <div className="p-2 rounded-xl bg-slate-50 text-slate-600 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                            <Square size={16} />
                        </div>
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">{property.area} m²</span>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default PropertyCard;
