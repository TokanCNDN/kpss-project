const express = require("express");
const router = express.Router();

const db = require("../db");

router.get("/", async (req, res) => {
    try {
        const result = await db.execute(
            "SELECT id, note FROM notes ORDER BY id"
        );

        res.json(result.rows);

    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: "Veritabanı hatası"
        });
    }
});

module.exports = router;