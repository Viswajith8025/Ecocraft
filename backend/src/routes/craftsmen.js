const express = require("express");
const router = express.Router();
const User = require("../models/user");

// List all craftsmen
router.get("/", async (req, res) => {
  try {
    const craftsmen = await User.find({ role: "craftsman" }).select("-passwordHash");
    res.json(craftsmen);
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
});

// Craftsman profile
router.get("/:id", async (req, res) => {
  try {
    const craftsman = await User.findById(req.params.id).select("-passwordHash");
    res.json(craftsman);
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
});

module.exports = router;
