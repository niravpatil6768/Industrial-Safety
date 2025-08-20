import express from "express";
import db from "../config/db";

const router = express.Router();

router.get("/db-test", async (req, res) => {
    try {
        const result = await db.query("SELECT NOW()");
        res.json({ time: result.rows[0].now });
    } catch (error) {
        console.error(error);
        res.status(500).send("DB error");
    }
});

export default router;
