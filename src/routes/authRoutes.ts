import express from "express";
import passport from "passport";
import { signup, login, logout } from "../controllers/authController";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", passport.authenticate("local"), (req, res) => {
    res.json({ message: "Logged in successfully", user: req.user });
});
router.post("/logout", logout);

export default router;
