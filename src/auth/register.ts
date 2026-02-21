import express from "express";
import type { Request, Response } from "express";
import bcrypt from "bcrypt";
import prisma from "../config/prisma.ts";

const router = express.Router();

router.post("/register", async (req: Request, res: Response) => {
  const { email, password, name, role } = req.body;
  if (!email || !password || !name) {
    return res.status(400).json({ error: "All fields are required." });
  }
  try {
    const existingUser = await prisma.users.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(409).json({ error: "User already exists." });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await prisma.users.create({
      data: {
        email,
        password_hash: hashedPassword,
        full_name: name,
        role: role || "user", // Default to "user" if not provided
      },
    });
    res.status(201).json({
      message: "User registered successfully.",
      user: {
        id: user.id,
        email: user.email,
        full_name: user.full_name,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({ error: "Registration failed." });
  }
});

export default router;
