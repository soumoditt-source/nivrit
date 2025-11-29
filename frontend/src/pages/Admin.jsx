import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Users, Activity, DollarSign, Search, Bell } from 'lucide-react';

const Admin = () => {
    return (
        <div className="min-h-screen p-6">
            <div className="max-w-7xl mx-auto">
                {/* Top Bar */}
                <div className="flex items-center justify-between mb-10">
                    <div className="flex items-center gap-4">
                        <Link to="/" className="bg-white p-3 rounded-xl shadow-sm border border-slate-100 hover:bg-slate-50 transition-colors">
                            <ArrowLeft className="w-5 h-5 text-slate-600" />
                        </Link>
                        <div>
                            <h1 className="text-2xl font-bold text-slate-900">Admin Dashboard</h1>
                            <p className="text-slate-500 text-sm">Overview of platform performance</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <button className="p-3 bg-white rounded-xl shadow-sm border border-slate-100 text-slate-500 hover:text-brand relative">
                            <Bell className="w-5 h-5" />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
                        </button>
                        <div className="bg-white px-4 py-2 rounded-xl border border-slate-100 shadow-sm text-sm font-mono text-slate-500 flex items-center gap-2">
                            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                            System Online
                        </div>
                    </div>
                </div>

                {/* Stats Row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                    {[
                        { label: "Total Users", value: "1,248", icon: Users, color: "blue", trend: "+12%" },
                        { label: "Disbursed Today", value: "₹45,000", icon: DollarSign, color: "emerald", trend: "+8%" },
                        { label: "Avg Credit Score", value: "742", icon: Activity, color: "purple", trend: "+2%" },
                    ].map((stat, i) => (
                        <div key={i} className="bg-white/80 backdrop-blur-sm p-6 rounded-[2rem] shadow-card border border-white/50 hover:shadow-card-hover transition-all">
                            <div className="flex items-center justify-between mb-4">
                                <div className={`bg-${stat.color}-50 p-4 rounded-2xl text-${stat.color}-600`}>
                                    <stat.icon className="w-6 h-6" />
                                </div>
                                <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded-lg">{stat.trend}</span>
                            </div>
                            <div>
                                <p className="text-slate-500 text-sm font-medium">{stat.label}</p>
                                <h3 className="text-3xl font-bold text-slate-900 mt-1">{stat.value}</h3>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Recent Activity Table */}
                <div className="bg-white/80 backdrop-blur-sm rounded-[2rem] shadow-card border border-white/50 overflow-hidden">
                    <div className="p-8 border-b border-slate-100 flex justify-between items-center">
                        <h3 className="font-bold text-xl text-slate-900">Recent Disbursements</h3>
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                            <input
                                type="text"
                                placeholder="Search users..."
                                className="pl-10 pr-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand/20"
                            />
                        </div>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-slate-50/50 text-slate-500 text-xs uppercase tracking-wider">
                                <tr>
                                    <th className="px-8 py-4 font-semibold">User</th>
                                    <th className="px-8 py-4 font-semibold">Amount</th>
                                    <th className="px-8 py-4 font-semibold">Score</th>
                                    <th className="px-8 py-4 font-semibold">Status</th>
                                    <th className="px-8 py-4 font-semibold">Time</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {[
                                    { name: "Rahul Kumar", amt: "₹5,000", score: 785, status: "Success", time: "2 mins ago" },
                                    { name: "Priya Singh", amt: "₹2,000", score: 650, status: "Processing", time: "15 mins ago" },
                                    { name: "Amit Shah", amt: "₹8,000", score: 810, status: "Success", time: "1 hour ago" },
                                    { name: "Sneha Gupta", amt: "₹3,500", score: 720, status: "Success", time: "2 hours ago" },
                                ].map((row, i) => (
                                    <tr key={i} className="hover:bg-slate-50/80 transition-colors">
                                        <td className="px-8 py-4 font-bold text-slate-900">{row.name}</td>
                                        <td className="px-8 py-4 text-slate-600 font-mono">{row.amt}</td>
                                        <td className="px-8 py-4">
                                            <span className="bg-slate-100 px-3 py-1 rounded-lg text-xs font-bold text-slate-600">{row.score}</span>
                                        </td>
                                        <td className="px-8 py-4">
                                            <span className={`text-xs font-bold px-3 py-1 rounded-full ${row.status === "Success" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
                                                }`}>
                                                {row.status}
                                            </span>
                                        </td>
                                        <td className="px-8 py-4 text-slate-400 text-sm">{row.time}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Admin;
