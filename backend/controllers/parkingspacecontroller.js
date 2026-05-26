const ParkingSpace = require("../models/ParkingSpace");

const createspace = async (req, res) => {
  try {
    const { SpaceNumber, Location, PriceperDay } = req.body;
    if (!SpaceNumber || !Location || !PriceperDay) {
      return res.status(400).json({ message: "all fields are required" });
    }
    const existing = await ParkingSpace.findOne({ SpaceNumber });
    if (existing) {
      return res.status(400).json({ message: "space number already exists" });
    }
    const newspace = new ParkingSpace({ SpaceNumber, Location, PriceperDay });
    await newspace.save();
    res.status(201).json({ message: "parking space created successfully", data: newspace });
  } catch (error) {
    res.status(500).json({ message: "error creating parking space", error });
  }
};

const getspaces = async (req, res) => {
  try {
    const spaces = await ParkingSpace.find().populate("BusParked");
    res.status(200).json({ message: "spaces retrieved successfully", data: spaces });
  } catch (error) {
    res.status(500).json({ message: "error retrieving spaces", error });
  }
};

const getthespace = async (req, res) => {
  try {
    const space = await ParkingSpace.findById(req.params.Id).populate("BusParked");
    if (!space) {
      return res.status(404).json({ message: "space not found" });
    }
    res.status(200).json({ message: "space retrieved successfully", data: space });
  } catch (error) {
    res.status(500).json({ message: "error retrieving space", error });
  }
};

const deletespace = async (req, res) => {
  try {
    const deleted = await ParkingSpace.findByIdAndDelete(req.params.Id);
    if (!deleted) {
      return res.status(404).json({ message: "space not found" });
    }
    res.status(200).json({ message: "space deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "error deleting space", error });
  }
};

module.exports = { createspace, getspaces, getthespace, deletespace };
