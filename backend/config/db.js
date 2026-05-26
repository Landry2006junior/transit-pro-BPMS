const mongoose = require("mongoose");
const connectdb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("connected to the database successfully");
  } catch (error) {
    console.log("error connecting to the database", error);
    process.exit(1);
  }
};
module.exports = connectdb;
