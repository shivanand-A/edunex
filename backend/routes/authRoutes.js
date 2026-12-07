const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();

function requireDatabase(req, res, next) {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      success: false,
      message: "MongoDB is not connected. Add MONGODB_URI to backend/.env and restart the server."
    });
  }
  next();
}

function requireJwtSecret(req, res, next) {
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    return res.status(503).json({
      success: false,
      message: "JWT_SECRET is missing or too short. Set a random secret of at least 32 characters in backend/.env."
    });
  }
  next();
}

function publicUser(user) {
  return {
    id: user._id.toString(),
    displayName: user.displayName,
    username: user.username,
    email: user.email
  };
}

function createToken(user) {
  return jwt.sign({}, process.env.JWT_SECRET, {
    subject: user._id.toString(),
    expiresIn: "7d"
  });
}

router.post("/register", requireDatabase, requireJwtSecret, async (req, res) => {
  const displayName = typeof req.body.displayName === "string" ? req.body.displayName.trim() : "";
  const username = typeof req.body.username === "string"
    ? req.body.username.trim().replace(/^@/, "").toLowerCase()
    : "";
  const email = typeof req.body.email === "string" ? req.body.email.trim().toLowerCase() : "";
  const password = typeof req.body.password === "string" ? req.body.password : "";

  if (displayName.length < 2 || displayName.length > 80) {
    return res.status(400).json({ success: false, message: "Name must be between 2 and 80 characters." });
  }
  if (!/^[a-z0-9._-]{3,20}$/.test(username)) {
    return res.status(400).json({
      success: false,
      message: "Username must be 3–20 characters using letters, numbers, dots, underscores, or hyphens."
    });
  }
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ success: false, message: "Enter a valid email address." });
  }
  if (password.length < 8 || Buffer.byteLength(password, "utf8") > 72) {
    return res.status(400).json({ success: false, message: "Password must be at least 8 characters and no more than 72 bytes." });
  }

  try {
    const passwordHash = await bcrypt.hash(password, 12);
    const user = await User.create({ displayName, username, email, passwordHash });
    return res.status(201).json({
      success: true,
      token: createToken(user),
      user: publicUser(user)
    });
  } catch (error) {
    if (error.code === 11000) {
      const duplicateField = Object.keys(error.keyPattern || {})[0];
      const message = duplicateField === "username"
        ? "That username is already taken."
        : "An account with that email already exists.";
      return res.status(409).json({ success: false, message });
    }
    if (error.name === "ValidationError") {
      return res.status(400).json({ success: false, message: "Check the profile details and try again." });
    }
    console.error("User registration failed (" + error.name + ").");
    return res.status(500).json({ success: false, message: "Could not create the account. Please try again." });
  }
});

router.post("/login", requireDatabase, requireJwtSecret, async (req, res) => {
  const identifier = typeof req.body.identifier === "string" ? req.body.identifier.trim().toLowerCase() : "";
  const password = typeof req.body.password === "string" ? req.body.password : "";
  if (!identifier || !password) {
    return res.status(400).json({ success: false, message: "Enter your username or email and password." });
  }

  try {
    const user = await User.findOne({
      $or: [{ email: identifier }, { username: identifier.replace(/^@/, "") }]
    }).select("+passwordHash");
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      return res.status(401).json({ success: false, message: "Username/email or password is incorrect." });
    }
    return res.json({ success: true, token: createToken(user), user: publicUser(user) });
  } catch (error) {
    console.error("User sign-in failed (" + error.name + ").");
    return res.status(500).json({ success: false, message: "Could not sign in. Please try again." });
  }
});

router.get("/me", requireDatabase, requireJwtSecret, async (req, res) => {
  const authorization = req.get("authorization") || "";
  const token = authorization.startsWith("Bearer ") ? authorization.slice(7) : "";
  if (!token) {
    return res.status(401).json({ success: false, message: "Sign in to continue." });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.sub);
    if (!user) {
      return res.status(401).json({ success: false, message: "This account is no longer available." });
    }
    return res.json({ success: true, user: publicUser(user) });
  } catch (error) {
    return res.status(401).json({ success: false, message: "Your session has expired. Please sign in again." });
  }
});

module.exports = router;
