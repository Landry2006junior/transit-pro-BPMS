const mongoose = require("mongoose");
const paymentSchema = new mongoose.Schema({
  paymentDate: {
    type: Date,
    default: Date.now,
    required: true,
  },
  receivedBy: {
    type: String,
    required: true,
  },
  ParkingRecord: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "ParkingRecord",
    required: true,
  },
});
module.exports = mongoose.model("Payment", paymentSchema);
