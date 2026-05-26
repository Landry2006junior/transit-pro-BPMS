const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  UserName: {
    type: String,
    required: [true, "Username is required"],
    trim: true,
  },
  Email: {
    type: String,
    required: [true, "Email is required"],
    unique: true,
    lowercase: true,
    trim: true,
  },
  Password: {
    type: String,
    required: [true, "Password is required"],
  },
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
