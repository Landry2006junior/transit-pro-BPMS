const express = require("express");
const router = express.Router();
const { createowner, getowners, gettheowner, deleteowner } = require("../controllers/ownercontroller");
const auth = require("../middleware/auth");

router.post("/", auth, createowner);
router.get("/", auth, getowners);
router.get("/:Id", auth, gettheowner);
router.delete("/:Id", auth, deleteowner);

module.exports = router;
