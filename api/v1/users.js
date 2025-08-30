import express from "express";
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

export default router;