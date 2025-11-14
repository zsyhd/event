const express = require("express");
const app = express();

// GET: Event Types for dashboard dropdown
app.get("/api/event-types", (req, res) => {
    const eventTypes = [
        "Flow",
        "Pressure",
        "Temperature",
        "Anomaly"
    ];

    res.json({ items: eventTypes });
});

// Export for Vercel
module.exports = app;
