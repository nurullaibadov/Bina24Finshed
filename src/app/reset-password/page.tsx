'use client';

import React, { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Home, Lock, Eye, EyeOff, Loader2, ArrowRight, ShieldCheck } from 'lucide-react';
import apiClient from '@/lib/api';
import { toast } from 'react-hot-toast';
import { motion } from 'framer-motion';

const resetPasswordSchema = z.object({
    newPassword: z.string().min(8, 'Password must be at least 8 characters')
        .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/, 'Password must contain uppercase, lowercase and a number'),
    confirmNewPassword: z.string(),
}).refine((data) => data.newPassword === data.confirmNewPassword, {
    message: "Passwords don't match",
    path: ["confirmNewPassword"],
});

type ResetPasswordForm = z.infer<typeof resetPasswordSchema>;

const ResetPasswordContent = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const router = useRouter();
    const searchParams = useSearchParams();
    const token = searchParams.get('token');

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<ResetPasswordForm>({
        resolver: zodResolver(resetPasswordSchema),
    });

    const onSubmit = async (data: ResetPasswordForm) => {
        if (!token) {
            toast.error('Invalid or missing reset token.');
            return;
        }

        setLoading(true);
        try {
            await apiClient.post('/Auth/reset-password', {
                token,
                newPassword: data.newPassword,
                confirmNewPassword: data.confirmNewPassword
            });
            toast.success('Password reset successfully! You can now login.');
            router.push('/login');
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Failed to reset password. Link might be expired.');
        } finally {
            setLoading(false);
        }
    };

    if (!token) {
        return (
            <div className="text-center py-10">
                <div className="w-20 h-20 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <ShieldCheck size={32} />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Invalid Reset Link</h2>
                <p className="text-slate-500 mb-8">
                    This reset link is invalid or has expired. Please request a new one.
                </p>
                <Link href="/forgot-password" size="sm" className="bg-indigo-600 text-white px-8 py-3 rounded-2xl font-bold">
                    Request New Link
                </Link>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-5">
                <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 ml-1">New Security Key</label>
                    <div className="relative">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                        <input
                            {...register('newPassword')}
                            type={showPassword ? 'text' : 'password'}
                            className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-12 pr-12 focus:ring-2 focus:ring-indigo-600 outline-none font-medium transition-all"
                            placeholder="New password"
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-indigo-600 transition-colors"
                        >
                            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                    </div>
                    {errors.newPassword && <p className="text-red-500 text-xs mt-1 ml-1 font-medium">{errors.newPassword.message}</p>}
                </div>

                <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 ml-1">Confirm New Key</label>
                    <div className="relative">
                        <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                        <input
                            {...register('confirmNewPassword')}
                            type={showPassword ? 'text' : 'password'}
                            className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-indigo-600 outline-none font-medium transition-all"
                            placeholder="Confirm new password"
                        />
                    </div>
                    {errors.confirmNewPassword && <p className="text-red-500 text-xs mt-1 ml-1 font-medium">{errors.confirmNewPassword.message}</p>}
                </div>
            </div>

            <button
                type="submit"
                disabled={loading}
                className="w-full bg-indigo-600 text-white font-black py-5 rounded-[2rem] hover:bg-indigo-700 hover:scale-[1.02] active:scale-95 transition-all shadow-2xl shadow-indigo-100 flex items-center justify-center gap-3 disabled:opacity-70 disabled:hover:scale-100 uppercase tracking-[0.2em] text-sm mt-4"
            >
                {loading ? <Loader2 className="animate-spin w-5 h-5" /> : <span>Update Credentials</span>}
                {!loading && <ArrowRight size={20} />}
            </button>
        </form>
    );
};

const ResetPasswordPage = () => {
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
                    <h1 className="text-3xl font-black text-slate-900 mb-2">Create New Key</h1>
                    <p className="text-slate-500 font-medium tracking-tight">Set a secure password for your premium account</p>
                </div>

                <div className="bg-white p-8 md:p-10 rounded-[3rem] shadow-2xl shadow-slate-200/60 border border-slate-100">
                    <Suspense fallback={
                        <div className="flex flex-col items-center justify-center py-12">
                            <Loader2 className="w-10 h-10 text-indigo-600 animate-spin mb-4" />
                            <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Synchronizing Security...</p>
                        </div>
                    }>
                        <ResetPasswordContent />
                    </Suspense>
                </div>

                <div className="mt-10 text-center">
                    <Link href="/login" className="text-slate-400 font-bold text-xs uppercase tracking-widest hover:text-indigo-600 transition-colors">
                        Return to Portal Entrance
                    </Link>
                </div>
            </motion.div>
        </div>
    );
};

export default ResetPasswordPage;
