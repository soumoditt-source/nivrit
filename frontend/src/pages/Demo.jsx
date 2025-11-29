import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Loader2, CheckCircle, ArrowLeft, Wallet, ChevronRight, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const Demo = () => {
    const { t } = useTranslation();
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({ name: '', phone: '' });
    const [result, setResult] = useState(null);

    const handleCheck = async (e) => {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setResult({
                score: 785,
                amount: 5000,
                explain: "Consistent income detected from Swiggy/Zomato SMS"
            });
            setStep(2);
        }, 2000);
    };

    const handleDisburse = () => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setStep(3);
        }, 1500);
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 md:p-6">

            {/* Progress Bar */}
            <div className="w-full max-w-md mb-8 flex items-center justify-between px-2">
                {[1, 2, 3].map((s) => (
                    <div key={s} className={`flex items-center ${s < 3 ? 'flex-1' : ''}`}>
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-500 ${step >= s ? 'bg-brand text-white shadow-lg shadow-brand/30' : 'bg-white text-slate-300 border border-slate-200'
                            }`}>
                            {s}
                        </div>
                        {s < 3 && (
                            <div className={`h-1 flex-1 mx-2 rounded-full transition-all duration-500 ${step > s ? 'bg-brand' : 'bg-slate-200'
                                }`}></div>
                        )}
                    </div>
                ))}
            </div>

            <div className="w-full max-w-md bg-white/80 backdrop-blur-xl rounded-[2rem] shadow-glass border border-white/50 overflow-hidden relative">

                {/* Back Button */}
                <Link to="/" className="absolute top-6 left-6 text-slate-400 hover:text-brand transition-colors z-10">
                    <ArrowLeft className="w-6 h-6" />
                </Link>

                <div className="p-8 pt-16">

                    {step === 1 && (
                        <div className="animate-fade-in">
                            <h2 className="text-3xl font-bold text-slate-900 mb-2">{t('get_funds')}</h2>
                            <p className="text-slate-500 mb-8">Enter your details to check eligibility instantly.</p>

                            <form onSubmit={handleCheck} className="space-y-5">
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-slate-700 ml-1">{t('name')}</label>
                                    <input
                                        type="text"
                                        required
                                        className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-brand focus:border-brand outline-none transition-all font-medium"
                                        placeholder="e.g. Rahul Kumar"
                                        value={formData.name}
                                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-slate-700 ml-1">{t('phone')}</label>
                                    <input
                                        type="tel"
                                        required
                                        className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-brand focus:border-brand outline-none transition-all font-medium"
                                        placeholder="+91 98765 43210"
                                        value={formData.phone}
                                        onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                    />
                                </div>

                                <div className="pt-4">
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="w-full bg-brand text-white py-4 rounded-2xl font-bold text-lg hover:bg-brand-800 hover:shadow-lg hover:shadow-brand/20 transition-all flex items-center justify-center gap-2 active:scale-[0.98]"
                                    >
                                        {loading ? <Loader2 className="animate-spin" /> : (
                                            <>
                                                {t('check_eligibility')} <ChevronRight className="w-5 h-5" />
                                            </>
                                        )}
                                    </button>
                                    <p className="text-center text-xs text-slate-400 mt-4 flex items-center justify-center gap-1">
                                        <ShieldCheck className="w-3 h-3" /> Bank-grade security
                                    </p>
                                </div>
                            </form>
                        </div>
                    )}

                    {step === 2 && result && (
                        <div className="text-center animate-fade-in">
                            <div className="inline-block p-1 rounded-full bg-green-50 border border-green-100 mb-6">
                                <div className="px-4 py-1 rounded-full bg-green-100 text-green-700 text-sm font-bold flex items-center gap-2">
                                    <CheckCircle className="w-4 h-4" /> {t('approved')}
                                </div>
                            </div>

                            <div className="mb-8 relative">
                                <div className="absolute inset-0 bg-brand/5 blur-3xl rounded-full"></div>
                                <div className="relative">
                                    <p className="text-slate-500 font-medium mb-1">{t('credit_score')}</p>
                                    <div className="text-6xl font-black text-brand tracking-tighter">{result.score}</div>
                                </div>
                            </div>

                            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 mb-8 text-left">
                                <p className="text-slate-500 text-sm mb-1">Approved Amount</p>
                                <div className="text-3xl font-bold text-slate-900">₹{result.amount}</div>
                                <div className="h-px bg-slate-200 my-3"></div>
                                <p className="text-xs text-slate-500 leading-relaxed">{result.explain}</p>
                            </div>

                            <button
                                onClick={handleDisburse}
                                disabled={loading}
                                className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-emerald-700 hover:shadow-lg hover:shadow-emerald-600/20 transition-all flex items-center justify-center gap-2 active:scale-[0.98]"
                            >
                                {loading ? <Loader2 className="animate-spin" /> : (
                                    <>
                                        <Wallet className="w-5 h-5" /> {t('disburse')}
                                    </>
                                )}
                            </button>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="text-center py-8 animate-fade-in">
                            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600 shadow-inner">
                                <CheckCircle className="w-12 h-12" />
                            </div>
                            <h3 className="text-3xl font-bold text-slate-900 mb-3">{t('success')}</h3>
                            <p className="text-slate-500 mb-8 text-lg">₹{result.amount} has been sent to your bank account.</p>

                            <Link
                                to="/"
                                className="inline-flex items-center justify-center px-8 py-3 rounded-xl bg-slate-100 text-slate-700 font-bold hover:bg-slate-200 transition-colors"
                            >
                                Back to Home
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Demo;
