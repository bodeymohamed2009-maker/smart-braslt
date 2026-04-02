const express = require("express");
const router = express.Router();
const db = require("../config/db");

// Get vitals history for chart
router.get("/:childId/history", async (req, res) => {
    try {
        const { childId } = req.params;
        // const result = await db.query("SELECT * FROM vitals WHERE child_id = $1 ORDER BY recorded_at DESC LIMIT 50", [childId]);
        // res.json(result.rows);
        res.json({ message: "Mock historical vitals data returned." });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
