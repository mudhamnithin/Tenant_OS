
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const tenantRoutes = require("./routes/tenantRoutes");
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/tenants", tenantRoutenos);

// Home route
app.get("/", (req, res) => {
    res.send("TenantOS Backend is Running!");
});

// Health check route
app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "TenantOS API is working"
    });
});

// Port configuration
const PORT = process.env.PORT || 5000;

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected successfully");

        // Start server only after database connection
        app.listen(PORT, () => {
            console.log(`TenantOS server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error("MongoDB connection failed:", error.message);
    });
    