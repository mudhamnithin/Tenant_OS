const express = require("express");
const router = express.Router();
const Tenant = require("../models/Tenant");

// Register a new tenant
router.post("/register", async (req, res) => {
    try {
        const { companyName, subdomain, email } = req.body;

        // Check required fields
        if (!companyName || !subdomain || !email) {
            return res.status(400).json({
                success: false,
                message: "Please enter all required fields"
            });
        }

        // Create tenant
        const tenant = new Tenant({
            companyName,
            subdomain,
            email
        });

        await tenant.save();

        res.status(201).json({
            success: true,
            message: "Tenant registered successfully",
            tenant
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.code === 11000
                ? "Email or subdomain already exists"
                : error.message
        });
    }
});

module.exports =  router ;