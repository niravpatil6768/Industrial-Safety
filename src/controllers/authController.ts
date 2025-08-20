import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import pool from "../config/db";

export const signup = async (req: Request, res: Response) => {
    const { name, email, password, role } = req.body;
    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const result = await pool.query(
            "INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING *",
            [name, email, hashedPassword, role || "officer"]
        );
        res.json({ message: "User created successfully", user: result.rows[0] });
    }
    catch (error) {
        console.error("Error during signup", error);
        res.status(500).json({ message: "Internal server error" });
    }
}

export const login = async (req: Request, res: Response) => {

};

export const logout = (req: Request, res: Response) => {
    req.logout(err => {
        if (err) return res.status(500).json({ error: 'Logout error' });
        res.json({ message: 'Logged out' });
    });
};