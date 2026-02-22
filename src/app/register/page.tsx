'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
    Mail,
    Lock,
    User,
    Phone,
    Eye,
    EyeOff,
    Loader2,
    ArrowRight,
    Home,
    ShieldCheck
} from 'lucide-react';
import apiClient from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'react-hot-toast';
import { motion } from 'framer-motion';

const registerSchema = z.object({
    firstName: z.string().min(2, 'First name must be at least 2 characters'),
    lastName: z.string().min(2, 'Last name must be at least 2 characters'),
    email: z.string().email('Invalid email address'),
    phoneNumber: z.string().optional(),
    password: z.string().min(8, 'Password must be at least 8 characters')
        .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/, 'Password must contain uppercase, lowercase and a number'),
    confirmPassword: z.string(),
    terms: z.boolean().refine(val => val === true, 'You must accept the terms'),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
});

type RegisterForm = z.infer<typeof registerSchema>;

const RegisterPage = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const router = useRouter();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<RegisterForm>({
        resolver: zodResolver(registerSchema),
    });

    const onSubmit = async (data: RegisterForm) => {
        setLoading(true);
        try {
            const { terms, ...registerData } = data;
            const response = await apiClient.post('/Auth/register', registerData);
            login(response.data);
            router.push('/');
        } catch (error: any) {
            console.error('Registration error:', error.response?.data);
            toast.error(error.response?.data?.message || 'Registration failed. Please check password criteria.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 py-20">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-xl w-full"
            >
                <div className="text-center mb-10">
                    <Link href="/" className="inline-flex items-center gap-2 mb-6">
                        <div className="bg-indigo-600 p-2 rounded-lg">
                            <Home className="text-white w-6 h-6" />
                        </div>
                        <span className="text-2xl font-bold tracking-tight text-slate-900">
                            BINA<span className="text-indigo-600">24</span>
                        </span>
                    </Link>
                    <h1 className="text-3xl font-black text-slate-900 mb-2 text-center">Join Our Elite Network</h1>
                    <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px] text-center">Create your premium account today</p>
                </div>

                <div className="bg-white p-8 md:p-12 rounded-[3.5rem] shadow-2xl shadow-indigo-100/50 border border-slate-100">
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3 ml-2">First Name</label>
                                <div className="relative">
                                    <User className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 w-4 h-4" />
                                    <input
                                        {...register('firstName')}
                                        className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-14 pr-6 focus:ring-2 focus:ring-indigo-600 outline-none font-bold text-slate-700 transition-all placeholder:text-slate-300"
                                        placeholder="John"
                                    />
                                </div>
                                {errors.firstName && <p className="text-red-500 text-[10px] font-black mt-2 ml-2 uppercase tracking-tighter">{errors.firstName.message}</p>}
                            </div>

                            <div>
                                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3 ml-2">Last Name</label>
                                <div className="relative">
                                    <User className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 w-4 h-4" />
                                    <input
                                        {...register('lastName')}
                                        className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-14 pr-6 focus:ring-2 focus:ring-indigo-600 outline-none font-bold text-slate-700 transition-all placeholder:text-slate-300"
                                        placeholder="Doe"
                                    />
                                </div>
                                {errors.lastName && <p className="text-red-500 text-[10px] font-black mt-2 ml-2 uppercase tracking-tighter">{errors.lastName.message}</p>}
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3 ml-2">Email Identity</label>
                            <div className="relative">
                                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 w-4 h-4" />
                                <input
                                    {...register('email')}
                                    type="email"
                                    className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-14 pr-6 focus:ring-2 focus:ring-indigo-600 outline-none font-bold text-slate-700 transition-all placeholder:text-slate-300"
                                    placeholder="modern@living.com"
                                />
                            </div>
                            {errors.email && <p className="text-red-500 text-[10px] font-black mt-2 ml-2 uppercase tracking-tighter">{errors.email.message}</p>}
                        </div>

                        <div>
                            <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3 ml-2">Phone Extension (Optional)</label>
                            <div className="relative">
                                <Phone className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 w-4 h-4" />
                                <input
                                    {...register('phoneNumber')}
                                    className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-14 pr-6 focus:ring-2 focus:ring-indigo-600 outline-none font-bold text-slate-700 transition-all placeholder:text-slate-300"
                                    placeholder="+994"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3 ml-2">Security Key</label>
                                <div className="relative">
                                    <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 w-4 h-4" />
                                    <input
                                        {...register('password')}
                                        type={showPassword ? 'text' : 'password'}
                                        className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-14 pr-14 focus:ring-2 focus:ring-indigo-600 outline-none font-bold text-slate-700 transition-all placeholder:text-slate-300"
                                        placeholder="••••••••"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-300 hover:text-indigo-600 transition-colors"
                                    >
                                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                                {errors.password && <p className="text-red-500 text-[10px] font-black mt-2 ml-2 uppercase tracking-tighter">{errors.password.message}</p>}
                            </div>

                            <div>
                                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3 ml-2">Confirm Key</label>
                                <div className="relative">
                                    <ShieldCheck className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 w-4 h-4" />
                                    <input
                                        {...register('confirmPassword')}
                                        type={showPassword ? 'text' : 'password'}
                                        className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-14 pr-6 focus:ring-2 focus:ring-indigo-600 outline-none font-bold text-slate-700 transition-all placeholder:text-slate-300"
                                        placeholder="••••••••"
                                    />
                                </div>
                                {errors.confirmPassword && <p className="text-red-500 text-[10px] font-black mt-2 ml-2 uppercase tracking-tighter">{errors.confirmPassword.message}</p>}
                            </div>
                        </div>

                        <div className="py-4">
                            <label className="flex items-center gap-4 cursor-pointer group">
                                <input type="checkbox" {...register('terms')} className="w-6 h-6 rounded-lg border-2 border-slate-100 text-indigo-600 focus:ring-indigo-600 transition-all cursor-pointer" />
                                <span className="text-xs font-bold text-slate-500 group-hover:text-slate-700">I acknowledge the <Link href="/terms" className="text-indigo-600 hover:underline">Platinum Privacy Policy</Link></span>
                            </label>
                            {errors.terms && <p className="text-red-500 text-[10px] font-black mt-2 ml-2 uppercase tracking-tighter">{errors.terms.message}</p>}
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-indigo-600 text-white font-black py-5 rounded-[2rem] hover:bg-indigo-700 hover:scale-[1.02] active:scale-95 transition-all shadow-2xl shadow-indigo-200 flex items-center justify-center gap-3 disabled:opacity-70 disabled:hover:scale-100 uppercase tracking-[0.2em] text-sm"
                        >
                            {loading ? <Loader2 className="animate-spin w-5 h-5" /> : <span>Establish Residency</span>}
                            {!loading && <ArrowRight size={20} />}
                        </button>
                    </form>

                    <div className="mt-12 text-center">
                        <p className="text-slate-400 font-bold text-xs">
                            Already a member?{' '}
                            <Link href="/login" className="text-indigo-600 font-black hover:text-indigo-700 transition-colors uppercase tracking-widest ml-1 text-[10px]">
                                Enter Portal
                            </Link>
                        </p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default RegisterPage;
