const express = require("express");
const Sport = require("../models/Sport");

const router = express.Router();


// GET ALL SPORTS
router.get("/", async (req, res) => {
  try {
    const sports = await Sport.find({
      isActive: true,
    }).sort({ name: 1 });

    res.json(sports);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch sports",
      error: error.message,
    });
  }
});


// GET SINGLE SPORT
router.get("/:slug", async (req, res) => {
  try {
    const sport = await Sport.findOne({
      slug: req.params.slug,
      isActive: true,
    });

    if (!sport) {
      return res.status(404).json({
        message: "Sport not found",
      });
    }

    res.json(sport);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch sport",
      error: error.message,
    });
  }
});


// CREATE SPORT
router.post("/", async (req, res) => {
  try {
    const { name, slug, description, icon, heroImage } = req.body;

    const sport = await Sport.create({
      name,
      slug,
      description,
      icon,
      heroImage,
    });

    res.status(201).json(sport);
  } catch (error) {
    res.status(500).json({
      message: "Failed to create sport",
      error: error.message,
    });
  }
});


module.exports = router;