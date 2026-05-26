const mongoose = require("mongoose");
const busSchema = new mongoose.Schema({
  PlateNumber: {
    type: String,
    required: true,
    unique: true,
  },
  BusType: {
    type: String,
    required: true,
  },
  Owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Owner",
    required: true,
  },
});
module.exports = mongoose.model("Bus", busSchema);
