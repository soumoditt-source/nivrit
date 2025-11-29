import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Shield, Zap, Users, LayoutDashboard, ArrowRight, Globe, Smartphone, CreditCard } from 'lucide-react';

const Home = () => {
    const { t, i18n } = useTranslation();

    const changeLanguage = (lng) => {
        i18n.changeLanguage(lng);
    };

    return (
        <div className="p-4 md:p-8 max-w-7xl mx-auto">
            {/* Header */}
            <header className="flex justify-between items-center mb-12">
                <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-brand rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-brand/20">
                        N
                    </div>
                    <span className="text-2xl font-bold text-slate-900 tracking-tight">Nivrit</span>
                </div>
                <div className="flex gap-1 bg-white p-1 rounded-full border border-slate-200 shadow-sm">
                    {['en', 'hi', 'mr', 'bn'].map((lang) => (
                        <button
                            key={lang}
                            onClick={() => changeLanguage(lang)}
                            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${i18n.language === lang
                                    ? 'bg-brand text-white shadow-md'
                                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                                }`}
                        >
                            {lang.toUpperCase()}
                        </button>
                    ))}
                </div>
            </header>

            {/* Hero Section */}
            <div className="mb-12 text-center max-w-3xl mx-auto">
                <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
                    {t('welcome')}
                </h1>
                <p className="text-xl text-slate-500 font-medium leading-relaxed">
                    {t('subtitle')}
                </p>
            </div>

            {/* Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[minmax(180px,auto)]">

                {/* Primary Action - Get Funds */}
                <Link to="/demo" className="md:col-span-2 md:row-span-2 bg-brand-900 rounded-[2rem] p-8 text-white relative overflow-hidden group hover:shadow-2xl hover:shadow-brand-900/20 transition-all duration-500">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500/20 rounded-full blur-3xl -mr-16 -mt-16 transition-transform duration-700 group-hover:scale-150"></div>
                    <div className="relative z-10 h-full flex flex-col justify-between">
                        <div>
                            <div className="bg-white/10 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-md border border-white/10">
                                <Zap className="w-7 h-7 text-yellow-300" />
                            </div>
                            <h2 className="text-4xl font-bold mb-3">{t('get_funds')}</h2>
                            <p className="text-brand-200 text-lg max-w-xs">Instant approval based on your work history. No credit score needed.</p>
                        </div>
                        <div className="flex items-center gap-3 mt-8">
                            <span className="bg-white text-brand-900 px-6 py-3 rounded-xl font-bold text-lg flex items-center gap-2 group-hover:gap-4 transition-all">
                                {t('demo_flow')} <ArrowRight className="w-5 h-5" />
                            </span>
                        </div>
                    </div>
                </Link>

                {/* Kiosk Mode */}
                <Link to="/kiosk" className="md:col-span-1 md:row-span-2 bg-white rounded-[2rem] p-6 border border-slate-100 shadow-card hover:shadow-card-hover transition-all duration-300 group flex flex-col">
                    <div className="bg-blue-50 w-12 h-12 rounded-2xl flex items-center justify-center text-brand mb-auto group-hover:scale-110 transition-transform">
                        <Users className="w-6 h-6" />
                    </div>
                    <div className="mt-8">
                        <h3 className="text-2xl font-bold text-slate-900 mb-2">{t('kiosk_login')}</h3>
                        <p className="text-slate-500 text-sm leading-relaxed">Partner with local stores to help users without smartphones.</p>
                    </div>
                    <div className="mt-6 flex justify-end">
                        <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-brand group-hover:text-white transition-colors">
                            <ArrowRight className="w-5 h-5" />
                        </div>
                    </div>
                </Link>

                {/* Admin Dashboard */}
                <Link to="/admin" className="md:col-span-1 bg-slate-900 rounded-[2rem] p-6 text-white hover:shadow-xl hover:shadow-slate-900/20 transition-all duration-300 group overflow-hidden relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900"></div>
                    <div className="relative z-10">
                        <div className="flex justify-between items-start mb-4">
                            <LayoutDashboard className="w-8 h-8 text-slate-400 group-hover:text-white transition-colors" />
                            <span className="bg-slate-800 text-xs font-mono py-1 px-2 rounded text-slate-300">ADMIN</span>
                        </div>
                        <h3 className="text-lg font-bold">{t('admin_panel')}</h3>
                    </div>
                </Link>

                {/* Trust/Security */}
                <div className="md:col-span-1 bg-emerald-50 rounded-[2rem] p-6 border border-emerald-100 flex flex-col justify-center items-center text-center hover:bg-emerald-100/50 transition-colors">
                    <Shield className="w-10 h-10 text-emerald-600 mb-3" />
                    <h3 className="font-bold text-emerald-900">{t('secure')}</h3>
                    <p className="text-xs text-emerald-700 mt-1">Bank-grade encryption</p>
                </div>

                {/* Stats / Info */}
                <div className="md:col-span-4 bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="flex items-center gap-6">
                        <div className="bg-orange-50 p-4 rounded-2xl">
                            <Smartphone className="w-8 h-8 text-orange-500" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-slate-900">Mobile First Design</h3>
                            <p className="text-slate-500">Optimized for low-bandwidth 4G networks</p>
                        </div>
                    </div>
                    <div className="h-12 w-px bg-slate-100 hidden md:block"></div>
                    <div className="flex items-center gap-6">
                        <div className="bg-purple-50 p-4 rounded-2xl">
                            <CreditCard className="w-8 h-8 text-purple-500" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-slate-900">Instant Disbursal</h3>
                            <p className="text-slate-500">Money in bank within 120 seconds</p>
                        </div>
                    </div>
                    <div className="h-12 w-px bg-slate-100 hidden md:block"></div>
                    <div className="flex items-center gap-6">
                        <div className="bg-blue-50 p-4 rounded-2xl">
                            <Globe className="w-8 h-8 text-blue-500" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-slate-900">4 Languages</h3>
                            <p className="text-slate-500">Built for Bharat, not just India</p>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Home;
