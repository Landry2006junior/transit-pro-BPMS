const ParkingRecord = require("../models/ParkingRecord");
const ParkingSpace = require("../models/ParkingSpace");

const createparkingrecord = async (req, res) => {
  try {
    const { ParkingDate, DurationDays, BusRecorded, SpaceUsed } = req.body;
    if (!DurationDays || !BusRecorded || !SpaceUsed) {
      return res.status(400).json({ message: "all fields are required" });
    }
    const space = await ParkingSpace.findById(SpaceUsed);
    if (!space) {
      return res.status(404).json({ message: "parking space not found" });
    }
    if (space.Status === "OCCUPIED") {
      return res.status(400).json({ message: "parking space is already occupied" });
    }
    const TotalAmount = DurationDays * space.PriceperDay;
    const newrecord = new ParkingRecord({
      ParkingDate: ParkingDate || Date.now(),
      DurationDays,
      TotalAmount,
      BusRecorded,
      SpaceUsed,
    });
    await newrecord.save();
    space.Status = "OCCUPIED";
    space.BusParked = BusRecorded;
    await space.save();
    res.status(201).json({ message: "parking record created successfully", data: newrecord });
  } catch (error) {
    res.status(500).json({ message: "error creating parking record", error });
  }
};

const getparkingrecords = async (req, res) => {
  try {
    const records = await ParkingRecord.find().populate("BusRecorded").populate("SpaceUsed");
    res.status(200).json({ message: "records retrieved successfully", data: records });
  } catch (error) {
    res.status(500).json({ message: "error retrieving records", error });
  }
};

const gettheparkingrecord = async (req, res) => {
  try {
    const record = await ParkingRecord.findById(req.params.Id).populate("BusRecorded").populate("SpaceUsed");
    if (!record) {
      return res.status(404).json({ message: "record not found" });
    }
    res.status(200).json({ message: "record retrieved successfully", data: record });
  } catch (error) {
    res.status(500).json({ message: "error retrieving record", error });
  }
};

const deleteparkingrecord = async (req, res) => {
  try {
    const record = await ParkingRecord.findByIdAndDelete(req.params.Id);
    if (!record) {
      return res.status(404).json({ message: "record not found" });
    }
    const space = await ParkingSpace.findById(record.SpaceUsed);
    if (space) {
      space.Status = "AVAILABLE";
      space.BusParked = null;
      await space.save();
    }
    res.status(200).json({ message: "record deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "error deleting record", error });
  }
};

module.exports = { createparkingrecord, getparkingrecords, gettheparkingrecord, deleteparkingrecord };
