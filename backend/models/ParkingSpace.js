const mongoose = require("mongoose");
const parkingspaceSchema = new mongoose.Schema({
  SpaceNumber: {
    type: String,
    required: true,
    unique: true,
  },
  Location: {
    type: String,
    required: true,
  },
  PriceperDay: {
    type: Number,
    required: true,
  },
  Status: {
    type: String,
    enum: ["AVAILABLE", "OCCUPIED"],
    default: "AVAILABLE",
    required: true,
  },
  BusParked: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Bus",
    default: null,
  },
});
module.exports = mongoose.model("ParkingSpace", parkingspaceSchema);
