const mongoose = require("mongoose");
const parkingrecordSchema = new mongoose.Schema({
  ParkingDate: {
    type: Date,
    default: Date.now,
    required: true,
  },
  DurationDays: {
    type: Number,
    required: true,
  },
  TotalAmount: {
    type: Number,
    required: true,
  },
  PaymentStatus: {
    type: String,
    enum: ["PAID", "PENDING"],
    default: "PENDING",
    required: true,
  },
  BusRecorded: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Bus",
    required: true,
  },
  SpaceUsed: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "ParkingSpace",
    required: true,
  },
});
module.exports = mongoose.model("ParkingRecord", parkingrecordSchema);
