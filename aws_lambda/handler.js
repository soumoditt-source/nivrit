exports.handler = async (event) => {
    const body = JSON.parse(event.body || "{}");
    // simple mock scoring logic using userId hash
    const seed = (body.userId || "demo").length;
    const score = Math.min(95, 30 + (seed * 7) + Math.floor(Math.random() * 30));
    return {
        statusCode: 200,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ score, recommendedAmount: Math.floor(score / 5) * 100 })
    };
};
