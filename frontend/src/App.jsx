import React, { useState } from "react";
import { signInWithPhone, signOutCurrent, getCurrentUser } from "./services/firebaseAuth";
import { analyzeIncome, disburse } from "./services/api";

export default function App() {
    const [user, setUser] = useState(null);
    const [score, setScore] = useState(null);
    const [amount, setAmount] = useState(1000);
    const [loading, setLoading] = useState(false);

    async function handleSignIn() {
        const u = await signInWithPhone();
        setUser(u);
    }

    async function handleAnalyze() {
        setLoading(true);
        const res = await analyzeIncome({ userId: user?.uid || "demo" });
        setScore(res);
        setLoading(false);
    }

    async function handleDisburse() {
        const res = await disburse({ userId: user?.uid || "demo", amount });
        alert("Disburse result: " + JSON.stringify(res));
    }

    return (
        <div className="max-w-3xl mx-auto p-6">
            <header className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <img src="/logo.jpeg" className="w-14 rounded" alt="logo" />
                    <div>
                        <h1 className="text-2xl font-semibold">Nivrit</h1>
                        <p className="text-sm text-gray-600">Income Stability for daily workers</p>
                    </div>
                </div>
                <div>
                    {!user ? (
                        <button onClick={handleSignIn} className="px-4 py-2 bg-green-600 text-white rounded">Sign in (OTP)</button>
                    ) : (
                        <button onClick={() => { signOutCurrent(); setUser(null) }} className="px-4 py-2 border rounded">Sign out</button>
                    )}
                </div>
            </header>

            <main className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="col-span-2 p-4 bg-white rounded shadow">
                    <h2 className="font-semibold text-lg">Emergency Support</h2>
                    <p className="text-sm text-gray-500">Request small support when your income dips.</p>

                    <div className="mt-4">
                        <label>Amount (₹)</label>
                        <input value={amount} onChange={e => setAmount(Number(e.target.value))} type="number" className="w-full mt-2 p-2 border rounded" />
                    </div>

                    <div className="flex gap-2 mt-4">
                        <button onClick={handleAnalyze} className="px-4 py-2 bg-gold-600 text-white rounded" style={{ background: "var(--gold)" }} disabled={loading}>{loading ? "Checking..." : "Check Eligibility"}</button>
                        <button onClick={handleDisburse} className="px-4 py-2 bg-green-600 text-white rounded">Disburse</button>
                    </div>

                    {score && (
                        <div className="mt-4 p-3 bg-gray-50 rounded">
                            <div>Risk Score: <strong>{score.score}</strong></div>
                            <div>Recommended amount: ₹{score.recommendedAmount}</div>
                        </div>
                    )}
                </div>

                <aside className="p-4 bg-white rounded shadow">
                    <h3 className="font-semibold">Your Summary</h3>
                    <div className="mt-2 text-sm">
                        <p>Daily avg: ₹800</p>
                        <p>Good days: 18/mo</p>
                        <p>Group: Pune Auto Union</p>
                    </div>
                </aside>
            </main>
        </div>
    );
}
