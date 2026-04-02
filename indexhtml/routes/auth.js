const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("../config/db");

// Mock user registration for scaffolding
router.post("/register", async (req, res) => {
    try {
        const { name, email, password } = req.body;
        // In reality, save to DB:
        // const hashed = await bcrypt.hash(password, 10);
        // await db.query("INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3)", [name, email, hashed]);
        res.status(201).json({ message: "User registered successfully!" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Mock login
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;
        // Verify with DB...
        const token = jwt.sign({ userId: "mock-uuid" }, process.env.JWT_SECRET, { expiresIn: "7d" });
        res.status(200).json({ token });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
