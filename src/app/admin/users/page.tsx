'use client';

import React, { useEffect, useState } from 'react';
import apiClient from '@/lib/api';
import { UserDto } from '@/types';
import {
    Users as UsersIcon,
    MoreVertical,
    Trash2,
    ShieldCheck,
    Search,
    Mail,
    Phone,
    Loader2,
    Filter
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import { cn } from '@/lib/utils';
import Image from 'next/image';

const UserManagement = () => {
    const [users, setUsers] = useState<UserDto[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    const fetchUsers = async () => {
        setLoading(true);
        try {
            const response = await apiClient.get<UserDto[]>('/Admin/users');
            setUsers(response.data);
        } catch (error) {
            console.error('Failed to fetch users:', error);
            toast.error('Failed to load user list.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleDeleteUser = async (id: number) => {
        if (!confirm('Are you sure you want to delete this user? This action cannot be undone.')) return;

        try {
            await apiClient.delete(`/Admin/users/${id}`);
            toast.success('User deleted successfully.');
            setUsers(users.filter(u => u.id !== id));
        } catch (error) {
            toast.error('Failed to delete user.');
        }
    };

    const handleChangeRole = async (id: number, newRole: string) => {
        try {
            await apiClient.put(`/Admin/users/${id}/change-role`, { role: newRole });
            toast.success('User role updated successfully.');
            fetchUsers();
        } catch (error) {
            toast.error('Failed to update user role.');
        }
    };

    const filteredUsers = users.filter(u =>
        u.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                    <h2 className="text-3xl font-black text-slate-900">User Management</h2>
                    <p className="text-slate-500 font-medium">Manage permissions and oversee active accounts</p>
                </div>

                <div className="flex items-center gap-4 w-full md:w-auto">
                    <div className="relative flex-grow md:w-80">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                        <input
                            type="text"
                            placeholder="Search by name or email..."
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
                        <p className="text-slate-500 font-bold italic">Browsing user database...</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-slate-50 border-b border-slate-100">
                                    <th className="px-10 py-6 text-[10px] font-black uppercase text-slate-400 tracking-widest">User Profile</th>
                                    <th className="px-6 py-6 text-[10px] font-black uppercase text-slate-400 tracking-widest">Contact Info</th>
                                    <th className="px-6 py-6 text-[10px] font-black uppercase text-slate-400 tracking-widest">Access Role</th>
                                    <th className="px-6 py-6 text-[10px] font-black uppercase text-slate-400 tracking-widest">Date Joined</th>
                                    <th className="px-10 py-6 text-[10px] font-black uppercase text-slate-400 tracking-widest text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {filteredUsers.length > 0 ? (
                                    filteredUsers.map((user) => (
                                        <tr key={user.id} className="hover:bg-indigo-50/30 transition-colors group">
                                            <td className="px-10 py-6">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center overflow-hidden border-2 border-white shadow-sm">
                                                        {user.profileImageUrl ? (
                                                            <Image src={user.profileImageUrl} alt={user.fullName} width={48} height={48} className="object-cover" />
                                                        ) : (
                                                            <div className="text-indigo-600 font-black text-lg">{user.fullName.charAt(0)}</div>
                                                        )}
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-black text-slate-900 group-hover:text-indigo-600 transition-colors">{user.fullName}</p>
                                                        <div className="flex items-center gap-1">
                                                            {user.isEmailVerified ? (
                                                                <ShieldCheck size={12} className="text-emerald-500" />
                                                            ) : (
                                                                <div className="w-3 h-3 rounded-full border-2 border-slate-300" />
                                                            )}
                                                            <span className="text-[10px] font-bold text-slate-400">ID: #{user.id}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-6">
                                                <div className="space-y-1">
                                                    <div className="flex items-center gap-2 text-slate-500 text-xs font-bold">
                                                        <Mail size={12} className="text-slate-300" />
                                                        {user.email}
                                                    </div>
                                                    {user.phoneNumber && (
                                                        <div className="flex items-center gap-2 text-slate-500 text-xs font-bold">
                                                            <Phone size={12} className="text-slate-300" />
                                                            {user.phoneNumber}
                                                        </div>
                                                    )}
                                                </div>
                                            </td>
                                            <td className="px-6 py-6">
                                                <span className={cn(
                                                    "px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest",
                                                    user.role === 'Admin' && "bg-indigo-100 text-indigo-700",
                                                    user.role === 'Agent' && "bg-emerald-100 text-emerald-700",
                                                    user.role === 'User' && "bg-slate-100 text-slate-600"
                                                )}>
                                                    {user.role}
                                                </span>
                                            </td>
                                            <td className="px-6 py-6">
                                                <span className="text-xs font-bold text-slate-400">
                                                    {new Date(user.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                                </span>
                                            </td>
                                            <td className="px-10 py-6 text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    <button
                                                        onClick={() => handleDeleteUser(user.id)}
                                                        className="p-3 rounded-xl hover:bg-red-50 text-slate-300 hover:text-red-500 transition-all opacity-0 group-hover:opacity-100"
                                                    >
                                                        <Trash2 size={18} />
                                                    </button>
                                                    <button className="p-3 rounded-xl hover:bg-slate-100 text-slate-300 hover:text-slate-600 transition-all">
                                                        <MoreVertical size={18} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={5} className="px-10 py-20 text-center">
                                            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                                                <UsersIcon size={32} className="text-slate-200" />
                                            </div>
                                            <p className="text-slate-400 font-black">No users matched your search criteria.</p>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default UserManagement;
