const express = require("express");
const router = express.Router();
const { createbus, getbuses, getthebus, deletethebus } = require("../controllers/buscontroller");
const auth = require("../middleware/auth");

router.post("/", auth, createbus);
router.get("/", auth, getbuses);
router.get("/:Id", auth, getthebus);
router.delete("/:Id", auth, deletethebus);

module.exports = router;
