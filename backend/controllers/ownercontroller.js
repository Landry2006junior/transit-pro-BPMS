const Owner = require("../models/Owner");

const createowner = async (req, res) => {
  try {
    const { ownerName, ownerPhone } = req.body;
    if (!ownerName || !ownerPhone) {
      return res.status(400).json({ message: "all fields are required" });
    }
    const phoneRegex = /^(078|079)\d{7}$/;
    if (!phoneRegex.test(ownerPhone)) {
      return res.status(400).json({ message: "enter a valid Rwandan phone number starting with 078 or 079" });
    }
    const newowner = new Owner({ ownerName, ownerPhone });
    await newowner.save();
    res.status(201).json({ message: "owner registered successfully", data: newowner });
  } catch (error) {
    res.status(500).json({ message: "error registering the owner", error });
  }
};

const getowners = async (req, res) => {
  try {
    const getowners = await Owner.find();
    res.status(200).json({ message: "owners retrieved successfully", data: getowners });
  } catch (err) {
    res.status(500).json({ message: "error retrieving the owners", error: err });
  }
};

const gettheowner = async (req, res) => {
  try {
    const getowner = await Owner.findById(req.params.Id);
    if (!getowner) {
      return res.status(404).json({ message: "owner not found" });
    }
    res.status(200).json({ message: "owner retrieved successfully", data: getowner });
  } catch (error) {
    res.status(500).json({ message: "error retrieving the owner", error });
  }
};

const deleteowner = async (req, res) => {
  try {
    const deleteowner = await Owner.findByIdAndDelete(req.params.Id);
    if (!deleteowner) {
      return res.status(404).json({ message: "owner not found" });
    }
    res.status(200).json({ message: "owner deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "error occured when deleting the owner", error });
  }
};

module.exports = { createowner, getowners, gettheowner, deleteowner };
