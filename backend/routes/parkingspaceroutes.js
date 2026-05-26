const express = require("express");
const router = express.Router();
const { createspace, getspaces, getthespace, deletespace } = require("../controllers/parkingspacecontroller");
const auth = require("../middleware/auth");

router.post("/", auth, createspace);
router.get("/", auth, getspaces);
router.get("/:Id", auth, getthespace);
router.delete("/:Id", auth, deletespace);

module.exports = router;
