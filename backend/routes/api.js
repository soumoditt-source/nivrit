const express = require('express');
const router = express.Router();

// Mock Data
const MOCK_USERS = {
    '1': { name: 'Rahul Kumar', phone: '+919876543210', score: 785 },
    '2': { name: 'Priya Singh', phone: '+919876543211', score: 650 }
};

// POST /api/score
router.post('/score', (req, res) => {
    const { userId, phone } = req.body;

    // Simulate Lambda Call / AI Scoring
    const score = Math.floor(Math.random() * (850 - 600 + 1) + 600);
    const amount = Math.floor(score * 10);

    res.json({
        success: true,
        score,
        recommendedAmount: amount,
        explain: "Based on recent UPI transaction history and platform consistency."
    });
});

// POST /api/disburse
router.post('/disburse', (req, res) => {
    const { userId, amount } = req.body;

    res.json({
        success: true,
        txId: "TXN_" + Date.now(),
        message: `Disbursed ₹${amount} successfully.`
    });
});

// POST /api/kiosk/confirm
router.post('/kiosk/confirm', (req, res) => {
    const { kioskId, userId, amount } = req.body;

    res.json({
        success: true,
        message: `Payment of ₹${amount} received at Kiosk ${kioskId}`
    });
});

// GET /api/users/:id
router.get('/users/:id', (req, res) => {
    const user = MOCK_USERS[req.params.id] || { name: 'Unknown', score: 0 };
    res.json(user);
});

module.exports = router;
