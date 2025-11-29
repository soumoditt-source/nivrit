import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, QrCode, ScanLine } from 'lucide-react';

const Kiosk = () => {
    return (
        <div className="min-h-screen p-6 flex items-center justify-center">
            <div className="max-w-md w-full">
                <Link to="/" className="flex items-center gap-2 text-slate-500 mb-8 hover:text-brand transition-colors font-medium">
                    <ArrowLeft className="w-5 h-5" /> Back to Home
                </Link>

                <div className="bg-white/80 backdrop-blur-xl rounded-[2rem] p-8 shadow-glass border border-white/50 text-center relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-brand to-emerald-500"></div>

                    <div className="bg-blue-50 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 text-brand shadow-inner">
                        <QrCode className="w-10 h-10" />
                    </div>

                    <h2 className="text-3xl font-bold text-slate-900 mb-3">Kiosk Partner</h2>
                    <p className="text-slate-500 mb-8 leading-relaxed">Scan user QR code or enter their ID to process cash repayment instantly.</p>

                    <div className="space-y-4">
                        <div className="relative">
                            <ScanLine className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                            <input
                                type="text"
                                placeholder="User ID / Phone Number"
                                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-brand focus:border-brand outline-none transition-all font-medium"
                            />
                        </div>
                        <button className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold text-lg hover:bg-slate-800 hover:shadow-lg hover:shadow-slate-900/20 transition-all active:scale-[0.98]">
                            Verify User
                        </button>
                    </div>

                    <div className="mt-8 pt-6 border-t border-slate-100">
                        <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Today's Collection</p>
                        <p className="text-2xl font-bold text-slate-900 mt-1">₹12,450</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Kiosk;
