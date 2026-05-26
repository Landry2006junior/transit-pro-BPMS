const Bus = require("../models/Bus");

const createbus = async (req, res) => {
  try {
    const { PlateNumber, BusType, Owner } = req.body;
    if (!PlateNumber || !BusType || !Owner) {
      return res.status(400).json({ message: "all fields are required" });
    }
    const existingbus = await Bus.findOne({ PlateNumber });
    if (existingbus) {
      return res.status(400).json({ message: "the bus is already registered" });
    }
    const newbus = new Bus({ PlateNumber, BusType, Owner });
    await newbus.save();
    res.status(201).json({ message: "bus registered successfully", data: newbus });
  } catch (error) {
    res.status(500).json({ message: "error registering the bus", error });
  }
};

const getbuses = async (req, res) => {
  try {
    const findbuses = await Bus.find().populate("Owner");
    res.status(200).json({ message: "buses retrieved successfully", data: findbuses });
  } catch (error) {
    res.status(500).json({ message: "error retrieving the buses", error });
  }
};

const getthebus = async (req, res) => {
  try {
    const findthebus = await Bus.findById(req.params.Id).populate("Owner");
    if (!findthebus) {
      return res.status(404).json({ message: "bus not found" });
    }
    res.status(200).json({ message: "bus retrieved successfully", data: findthebus });
  } catch (error) {
    res.status(500).json({ message: "error occured when retrieving the bus", error });
  }
};

const deletethebus = async (req, res) => {
  try {
    const deletebus = await Bus.findByIdAndDelete(req.params.Id);
    if (!deletebus) {
      return res.status(404).json({ message: "bus not found" });
    }
    res.status(200).json({ message: "bus deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "error occured when deleting the bus", error });
  }
};

module.exports = { createbus, getbuses, getthebus, deletethebus };
