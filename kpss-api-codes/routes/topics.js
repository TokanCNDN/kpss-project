const express = require("express");
const router = express.Router();

const db = require ("../db");

router.get("/:lessonId", async (req,res) => {
    const lessonId = req.params.lessonId;

    try{
        const result = await db.execute({
            sql:"SELECT id, lessons_id, title, order_no FROM topics WHERE lessons_id = ? ORDER BY order_no",
            args:[lessonId]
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