'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Home, Mail, Loader2, ArrowLeft, Send } from 'lucide-react';
import apiClient from '@/lib/api';
import { toast } from 'react-hot-toast';
import { motion } from 'framer-motion';

const forgotPasswordSchema = z.object({
    email: z.string().email('Invalid email address'),
});

type ForgotPasswordForm = z.infer<typeof forgotPasswordSchema>;

const ForgotPasswordPage = () => {
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<ForgotPasswordForm>({
        resolver: zodResolver(forgotPasswordSchema),
    });

    const onSubmit = async (data: ForgotPasswordForm) => {
        setLoading(true);
        try {
            await apiClient.post('/Auth/forgot-password', data);
            setSubmitted(true);
            toast.success('Password reset link sent to your email.');
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Failed to send reset link. Please check your email.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-md w-full"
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
                    <h1 className="text-3xl font-black text-slate-900 mb-2">Reset Password</h1>
                    <p className="text-slate-500 font-medium">We&apos;ll help you get back into your account</p>
                </div>

                <div className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-xl shadow-slate-200/60 border border-slate-100">
                    {!submitted ? (
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                            <p className="text-slate-500 text-sm leading-relaxed mb-6">
                                Enter your email address and we&apos;ll send you a link to reset your password.
                            </p>

                            <div>
                                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 ml-1">Email Address</label>
                                <div className="relative">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                                    <input
                                        {...register('email')}
                                        type="email"
                                        className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-indigo-600 outline-none font-medium transition-all"
                                        placeholder="name@example.com"
                                    />
                                </div>
                                {errors.email && <p className="text-red-500 text-xs mt-1 ml-1 font-medium">{errors.email.message}</p>}
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-indigo-600 text-white font-bold py-4 rounded-2xl hover:bg-indigo-700 hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-indigo-200 flex items-center justify-center gap-2 disabled:opacity-70 disabled:hover:scale-100"
                            >
                                {loading ? <Loader2 className="animate-spin w-5 h-5" /> : <span>Send Reset Link</span>}
                                {!loading && <Send size={18} />}
                            </button>
                        </form>
                    ) : (
                        <div className="text-center py-4">
                            <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Send size={32} />
                            </div>
                            <h2 className="text-2xl font-bold text-slate-900 mb-2">Check Your Email</h2>
                            <p className="text-slate-500 mb-8 leading-relaxed">
                                We have sent a password reset link to your email address. Please follow the instructions to reset your password.
                            </p>
                            <button
                                onClick={() => setSubmitted(false)}
                                className="text-indigo-600 font-bold hover:text-indigo-700 transition-colors"
                            >
                                Did&apos;t receive email? Try again
                            </button>
                        </div>
                    )}

                    <div className="mt-10 text-center border-t border-slate-50 pt-8">
                        <Link href="/login" className="inline-flex items-center gap-2 text-slate-500 font-semibold hover:text-indigo-600 transition-colors">
                            <ArrowLeft size={18} />
                            <span>Back to Login</span>
                        </Link>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default ForgotPasswordPage;
