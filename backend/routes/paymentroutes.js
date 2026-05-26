const express = require("express");
const router = express.Router();
const {
  createpayment,
  getpayments,
  getthepayment,
  getdailyreport,
  getreceipt,
} = require("../controllers/paymentcontroller");
const auth = require("../middleware/auth");

router.post("/", auth, createpayment);
router.get("/", auth, getpayments);
router.get("/dailyreport", auth, getdailyreport);
router.get("/receipt/:Id", auth, getreceipt);
router.get("/:Id", auth, getthepayment);

module.exports = router;
