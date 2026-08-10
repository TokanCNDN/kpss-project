const express = require("express");
const router = express.Router();

const db = require ("../db");

router.get("/:userId", async (req,res) => {
    const userId = req.params.userId;

    try{
        const result = await db.execute({
            sql:"SELECT id, name FROM users WHERE id = ?",
            args:[userId]
        });
        res.json(result.rows);
    } catch(err) {
        console.error(err);
        res.status(500).json({
            message:"Veritabanı hatası"
        });
    }
});
module.exports = router;