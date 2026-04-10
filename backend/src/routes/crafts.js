const express = require("express");
const router = express.Router();
const Craft = require("../models/craft");
const { auth, requireRole } = require("../middleware/auth");

// Get crafts
router.get("/", async (req, res) => {
  try {
    const crafts = await Craft.find().populate("craftsman", "name email");
    res.json(crafts);
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
});

// Get single craft
router.get("/:id", async (req, res) => {
  try {
    const craft = await Craft.findById(req.params.id).populate("craftsman");
    res.json(craft);
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
});

// Create craft (craftsman only)
router.post("/", auth, requireRole("craftsman"), async (req, res) => {
  try {
    const craft = new Craft({
      ...req.body,
      craftsman: req.user._id,
    });

    await craft.save();
    res.json(craft);

  } catch (err) {
    res.status(500).json({ msg: "Error creating craft" });
  }
});

// Update craft
router.put("/:id", auth, requireRole("craftsman"), async (req, res) => {
  try {
    const craft = await Craft.findById(req.params.id);

    if (!craft) return res.status(404).json({ msg: "Craft not found" });
    if (craft.craftsman.toString() !== req.user._id.toString())
      return res.status(403).json({ msg: "Not allowed" });

    Object.assign(craft, req.body);

    await craft.save();
    res.json(craft);

  } catch (err) {
    res.status(500).json({ msg: "Error updating craft" });
  }
});

// Delete craft
router.delete("/:id", auth, requireRole("craftsman"), async (req, res) => {
  try {
    const craft = await Craft.findById(req.params.id);

    if (!craft) return res.status(404).json({ msg: "Craft not found" });
    if (craft.craftsman.toString() !== req.user._id.toString())
      return res.status(403).json({ msg: "Not allowed" });

    await craft.deleteOne();
    res.json({ msg: "Craft deleted" });

  } catch (err) {
    res.status(500).json({ msg: "Error deleting craft" });
  }
});

module.exports = router;
