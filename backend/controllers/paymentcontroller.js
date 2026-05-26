const Payment = require("../models/Payment");
const ParkingRecord = require("../models/ParkingRecord");
const ParkingSpace = require("../models/ParkingSpace");

const createpayment = async (req, res) => {
  try {
    const { receivedBy, ParkingRecord: RecordId } = req.body;
    if (!receivedBy || !RecordId) {
      return res.status(400).json({ message: "all fields are required" });
    }
    const record = await ParkingRecord.findById(RecordId);
    if (!record) {
      return res.status(404).json({ message: "parking record not found" });
    }
    if (record.PaymentStatus === "PAID") {
      return res
        .status(400)
        .json({ message: "this parking record is already paid" });
    }
    const newpayment = new Payment({ receivedBy, ParkingRecord: RecordId });
    await newpayment.save();
    record.PaymentStatus = "PAID";
    await record.save();
    const space = await ParkingSpace.findById(record.SpaceUsed);
    if (space) {
      space.Status = "AVAILABLE";
      space.BusParked = null;
      await space.save();
    }
    const populatedPayment = await newpayment.populate({
      path: "ParkingRecord",
      populate: [{ path: "BusRecorded" }, { path: "SpaceUsed" }],
    });
    res.status(201).json({
      message: "payment recorded successfully",
      data: populatedPayment,
    });
  } catch (error) {
    res.status(500).json({ message: "error recording payment", error });
  }
};

const getpayments = async (req, res) => {
  try {
    const payments = await Payment.find()
      .populate({
        path: "ParkingRecord",
        populate: [
          { path: "BusRecorded" },
          { path: "SpaceUsed" }
        ]
      })
      .exec();
    
    res
      .status(200)
      .json({ message: "payments retrieved successfully", data: payments });
  } catch (error) {
    res.status(500).json({ message: "error retrieving payments", error: error.message });
  }
};

const getthepayment = async (req, res) => {
  try {
    const payment = await Payment.findById(req.params.Id)
      .populate("ParkingRecord")
      .exec();
    
    if (!payment) {
      return res.status(404).json({ message: "payment not found" });
    }

    // Now populate the nested references in ParkingRecord
    await payment.populate({
      path: "ParkingRecord.BusRecorded"
    });
    await payment.populate({
      path: "ParkingRecord.SpaceUsed"
    });

    res
      .status(200)
      .json({ message: "payment retrieved successfully", data: payment });
  } catch (error) {
    res.status(500).json({ message: "error retrieving payment", error: error.message });
  }
};

const getdailyreport = async (req, res) => {
  try {
    const { date } = req.query;
    const reportDate = date ? new Date(date) : new Date();
    const startOfDay = new Date(reportDate.setHours(0, 0, 0, 0));
    const endOfDay = new Date(reportDate.setHours(23, 59, 59, 999));
    const payments = await Payment.find({
      paymentDate: { $gte: startOfDay, $lte: endOfDay },
    }).populate({
      path: "ParkingRecord",
      populate: [{ path: "BusRecorded" }, { path: "SpaceUsed" }],
    });
    const totalRevenue = payments.reduce((sum, p) => {
      return sum + (p.ParkingRecord ? p.ParkingRecord.TotalAmount : 0);
    }, 0);
    res.status(200).json({
      message: "daily report generated",
      data: {
        date: startOfDay,
        payments,
        totalRevenue,
        count: payments.length,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "error generating daily report", error });
  }
};

const getreceipt = async (req, res) => {
  try {
    const payment = await Payment.findById(req.params.Id)
      .populate("ParkingRecord")
      .exec();

    if (!payment) {
      return res.status(404).json({ message: "payment not found" });
    }

    // Now populate the nested references in ParkingRecord
    await payment.populate({
      path: "ParkingRecord.BusRecorded",
    });
    await payment.populate({
      path: "ParkingRecord.SpaceUsed",
    });

    res.status(200).json({ message: "receipt generated", data: payment });
  } catch (error) {
    res
      .status(500)
      .json({ message: "error generating receipt", error: error.message });
  }
};

module.exports = {
  createpayment,
  getpayments,
  getthepayment,
  getdailyreport,
  getreceipt,
};
