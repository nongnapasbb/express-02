import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { User } from "../../models/user.js";

const router = express.Router();

// Signup a new user
router.post("/signup", async (req, res, next) => {
  const { fullName, email, password } = req.body;

  if (!fullName || !email || !password) {
    return res.status(400).json({
      error: true,
      message: "All fields are required"
    });
  }

  try {
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(409).json({
        error: true,
        message: "Email already in use"
      });
    }

    const user = await User.create({ fullName, email, password })
    res.status(201).json({
      error: false,
      user,
      message: "User registered successfully",
    });
  } catch (err) {
    next(err);
  }
});

// Login an existing user
router.post("/login", async (req, res, next) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({
        error: true,
        message: "Invalid credentials"
      });
    }

    const isMatch = await bcrypt.compare(password, user.password)

    if (!isMatch) {
      return res.status(401).json({
        error: true,
        message: "Invalid credentials"
      });
    }

    // Generate JWT (token)
    const token = jwt.sign({userId: user._id}, process.env.JWT_SECRET, {expiresIn: '1h'});

    const isProd = process.env.NODE_ENV === "production"

    res.cookie("accessToken", token, {
      httpOnly: true,
      secure: isProd,
      sameSite: isProd ? "none" : "lax",
      path: "/",
      maxAge: 60 * 60 * 1000, // 1 hour
    });

    res.status(200).json({
      error: false,
      message: "Login successful",
      user: {
        _id: user._id,
        fullName: user.fullName,
        email: user.email,
      },
    });
  } catch (err) {
    next(err);
  }
});

// Verify token
router.get("/verify", async (req, res, next) => {
  const token = req.headers.authorization.split(" ")[1]

  if (!token) {
    return res.status(401).json({
      error: true,
      message: "Token is required!",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    res.status(200).json({
      error: false,
      userId: decoded.userId,
      message: "Token is valid ✅",
    });
  } catch (err) {
    next(err);
  }
});

// Logout a user
router.post("/logout", (req, res) => {
  res.clearCookie("accessToken", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "Strict",
  });

  res.status(200).json({
    message: "Log out successfully 👋🏻",
  });
});

export default router;
