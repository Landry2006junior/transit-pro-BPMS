const express = require("express");
const router = express.Router();
const { createparkingrecord, getparkingrecords, gettheparkingrecord, deleteparkingrecord } = require("../controllers/parkingrecordcontroller");
const auth = require("../middleware/auth");

router.post("/", auth, createparkingrecord);
router.get("/", auth, getparkingrecords);
router.get("/:Id", auth, gettheparkingrecord);
router.delete("/:Id", auth, deleteparkingrecord);

module.exports = router;
