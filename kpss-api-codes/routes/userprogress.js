const express = require("express");
const router = express.Router();

const db = require ("../db");

router.get("/:userId", async (req,res) => {
    const userId = req.params.userId;

    try{
        const result = await db.execute({
            sql:"SELECT user_id, topic_id FROM user_progress WHERE user_id = ?",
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
router.post("/", async (req,res) => {
    const {user_id, topic_id } = req.body;

    if (!user_id || !topic_id){
        return res.status(400).json({
            message: "user_id ve topic_id zorunlu"
        })
    }

    try {
    await db.execute({
        sql: `INSERT OR IGNORE INTO user_progress(user_id, topic_id)
              VALUES (?, ?)`,
        args: [user_id, topic_id]
    });

    res.status(201).json({
        message: "İlerleme kaydedildi."
    });

} catch (err) {
    console.error(err);
    res.status(500).json({
        message: "Veritabanı hatası"
    });
}
});
router.delete("/", async (req,res) => {
    const {user_id, topic_id } = req.body;
    if (!user_id || !topic_id){
        return res.status(400).json({
            message: "user_id ve topic_id zorunlu"
        })
    }
try {

        await db.execute({
            sql: `
                DELETE FROM user_progress
                WHERE user_id = ? AND topic_id = ?
            `,
            args: [user_id, topic_id]
        });

        res.status(200).json({
            message: "İlerleme silindi."
        });

    } catch (err) {

        console.error(err);

        res.status(500).json({
            message: "Veritabanı hatası"
        });

    }
});
module.exports = router;