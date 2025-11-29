const express = require('express');
const app = express();
const cors = require('cors');
app.use(cors());
app.use(express.json());

// Mock risk model - deterministic pseudo-random for demo
function computeRisk(userSignals) {
    // userSignals optional - for demo we randomize with slight bias
    const base = 40;
    const variability = Math.floor(Math.random() * 40);
    const score = Math.min(95, base + variability);
    return { score, recommendedAmount: Math.floor(score / 5) * 100 };
}

app.get('/health', (req, res) => res.json({ ok: true }));

app.post('/api/score', (req, res) => {
    const result = computeRisk(req.body || {});
    res.json(result);
});

app.post('/api/disburse', (req, res) => {
    // mock disbursement
    res.json({ success: true, txId: "MOCK-" + Date.now() });
});

app.listen(3000, () => console.log('Nivrit backend listening on 3000'));
