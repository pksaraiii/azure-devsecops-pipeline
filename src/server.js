const express = require("express");

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 3000;

// Home route
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Azure DevSecOps Application Running Successfully!",
        project: "Automated DevSecOps Pipeline",
        environment: process.env.NODE_ENV || "development",
        status: "Healthy"
    });
});

// Health check
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "UP",
        timestamp: new Date().toISOString()
    });
});

// Start server
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});