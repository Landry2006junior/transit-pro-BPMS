const mongoose = require("mongoose");
const ownerSchema = new mongoose.Schema({
  ownerName: {
    type: String,
    required: true,
  },
  ownerPhone: {
    type: String,
    required: true,
  },
});
module.exports = mongoose.model("Owner", ownerSchema);
