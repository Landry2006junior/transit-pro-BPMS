require("dotenv").config();
const express = require("express");
const cors = require("cors");
const port = process.env.PORT || 5000;
const connect = require("./config/db");
const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./routes/authroutes"));
app.use("/api/owners", require("./routes/ownerroutes"));
app.use("/api/buses", require("./routes/busroutes"));
app.use("/api/spaces", require("./routes/parkingspaceroutes"));
app.use("/api/parkingrecords", require("./routes/parkingrecordroutes"));
app.use("/api/payments", require("./routes/paymentroutes"));

const startserver = async () => {
  try {
    await connect();
    app.listen(port, () => {
      console.log(`server is running on port ${port}`);
    });
  } catch (error) {
    console.log("error starting the server ", error);
    process.exit(1);
  }
};
startserver();
