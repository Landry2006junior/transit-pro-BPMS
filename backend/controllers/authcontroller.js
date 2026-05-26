const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const registeruser = async (req, res) => {
  try {
    let { UserName, Email, Password } = req.body;
    UserName = UserName?.trim();
    Email = Email?.trim().toLowerCase();

    if (!UserName || !Email || !Password) {
      return res.status(400).json({ message: "All fields are required" });
    }
    if (UserName.length < 2) {
      return res.status(400).json({ message: "Username must be at least 2 characters" });
    }
    if (!validateEmail(Email)) {
      return res.status(400).json({ message: "Invalid email format" });
    }
    if (Password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters" });
    }
    const existinguser = await User.findOne({ Email });
    if (existinguser) {
      return res.status(400).json({ message: "A user with that email already exists" });
    }
    const hashpwd = await bcrypt.hash(Password, 10);
    const newuser = new User({ UserName, Email, Password: hashpwd });
    await newuser.save();
    res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: "A user with that email already exists" });
    }
    res.status(500).json({ message: "Error occurred when registering the user" });
  }
};

const loginuser = async (req, res) => {
  try {
    let { Email, Password } = req.body;
    Email = Email?.trim().toLowerCase();

    if (!Email || !Password) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const founduser = await User.findOne({ Email });
    if (!founduser) {
      return res.status(401).json({ message: "Invalid email or password" });
    }
    const isMatch = await bcrypt.compare(Password, founduser.Password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }
    const token = jwt.sign(
      { id: founduser._id, Email: founduser.Email },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
    );
    res.status(200).json({
      message: "Login successful",
      token,
      user: { id: founduser._id, UserName: founduser.UserName, Email: founduser.Email },
    });
  } catch (error) {
    res.status(500).json({ message: "Error logging in" });
  }
};

module.exports = { registeruser, loginuser };
