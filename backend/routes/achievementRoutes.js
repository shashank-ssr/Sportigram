const express = require("express");
const Achievement = require("../models/Achievement");

const router = express.Router();

// GET ALL ACHIEVEMENTS
router.get("/", async (req, res) => {
  try {
    const filter = {};

    if (req.query.sport) {
      filter.sport = req.query.sport;
    }

    const achievements = await Achievement.find(filter)
      .populate("sport", "name slug")
      .sort({ year: -1, createdAt: -1 });

    res.json(achievements);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch achievements",
      error: error.message,
    });
  }
});

// GET SINGLE ACHIEVEMENT
router.get("/:id", async (req, res) => {
  try {
    const achievement = await Achievement.findById(req.params.id)
      .populate("sport", "name slug");

    if (!achievement) {
      return res.status(404).json({
        message: "Achievement not found",
      });
    }

    res.json(achievement);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch achievement",
      error: error.message,
    });
  }
});

// CREATE ACHIEVEMENT
router.post("/", async (req, res) => {
  try {
    const achievement = await Achievement.create({
      sport: req.body.sport,
      title: req.body.title,
      year: req.body.year,
      teamOrPlayer: req.body.teamOrPlayer,
      description: req.body.description,
      image: req.body.image,
    });

    res.status(201).json(achievement);
  } catch (error) {
    res.status(500).json({
      message: "Failed to create achievement",
      error: error.message,
    });
  }
});

// UPDATE ACHIEVEMENT
router.put("/:id", async (req, res) => {
  try {
    const achievement = await Achievement.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!achievement) {
      return res.status(404).json({
        message: "Achievement not found",
      });
    }

    res.json(achievement);
  } catch (error) {
    res.status(500).json({
      message: "Failed to update achievement",
      error: error.message,
    });
  }
});

// DELETE ACHIEVEMENT
router.delete("/:id", async (req, res) => {
  try {
    const achievement = await Achievement.findByIdAndDelete(req.params.id);

    if (!achievement) {
      return res.status(404).json({
        message: "Achievement not found",
      });
    }

    res.json({
      message: "Achievement deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete achievement",
      error: error.message,
    });
  }
});

module.exports = router;