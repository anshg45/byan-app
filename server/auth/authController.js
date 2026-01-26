import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "./userModel.js";

const JWT_SECRET = process.env.JWT_SECRET || "byan_super_secret";

// SIGNUP
export const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Validation
    if (!name || !email || !password) {
      return res.status(400).json({ error: "All fields are required" });
    }

    // normalize email
    const normalizedEmail = email.trim().toLowerCase();

    // check user exists
    const existingUser = await User.findOne({ email: normalizedEmail });

    if (existingUser) {
      return res.status(400).json({ error: "User already exists" });
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // create user
    const user = await User.create({
      name,
      email: normalizedEmail,
      password: hashedPassword
    });

    // Generate Token
    const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: "7d" });

    return res.json({
      message: "User registered successfully",
      userId: user._id,
      token,
      user: { name: user.name, email: user.email }
    });

  } catch (err) {
    console.error("Signup Error →", err);
    return res.status(500).json({ error: "Server error" });
  }
};

// LOGIN
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const user = await User.findOne({ email: email.trim().toLowerCase() });

    if (!user) {
      return res.status(400).json({ error: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ error: "Invalid password" });
    }

    // Generate Token
    const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: "7d" });

    res.json({
      message: "Login successful",
      userId: user._id,
      token,
      user: { name: user.name, email: user.email }
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

// GOOGLE LOGIN (Protected/Verified on Frontend)
export const googleLogin = async (req, res) => {
  try {
    const { email, name, googleId } = req.body;

    // Check if user exists
    let user = await User.findOne({ email: email.trim().toLowerCase() });

    if (!user) {
      // Create new user (passwordless/dummy password)
      user = await User.create({
        name,
        email: email.trim().toLowerCase(),
        password: await bcrypt.hash(Math.random().toString(36), 10), // Random password
        googleId
      });
    }

    // Generate Token
    const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: "7d" });

    res.json({
      message: "Google login successful",
      userId: user._id,
      token,
      user: { name: user.name, email: user.email }
    });
    
  } catch (error) {
    console.error("Google Login Error:", error);
    res.status(500).json({ error: "Google login failed" });
  }
};
