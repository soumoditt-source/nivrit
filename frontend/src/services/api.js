import axios from "axios";

const API_ROOT = import.meta.env.VITE_API_ROOT || "http://localhost:3000";

export async function analyzeIncome(payload) {
    const res = await axios.post(`${API_ROOT}/api/score`, payload);
    return res.data;
}

export async function disburse(payload) {
    const res = await axios.post(`${API_ROOT}/api/disburse`, payload);
    return res.data;
}
