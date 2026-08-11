const express = require("express");
const Competition = require("../models/Competition");

const router = express.Router();

// GET ALL COMPETITIONS
router.get("/", async (req, res) => {
  try {
    const filter = {};

    if (req.query.sport) {
      filter.sport = req.query.sport;
    }

    const competitions = await Competition.find(filter)
      .populate("sport", "name slug")
      .sort({ createdAt: -1 });

    res.json(competitions);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch competitions",
      error: error.message,
    });
  }
});

// GET SINGLE COMPETITION
router.get("/:id", async (req, res) => {
  try {
    const competition = await Competition.findById(req.params.id)
      .populate("sport", "name slug");

    if (!competition) {
      return res.status(404).json({
        message: "Competition not found",
      });
    }

    res.json(competition);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch competition",
      error: error.message,
    });
  }
});

// CREATE COMPETITION
router.post("/", async (req, res) => {
  try {
    const competition = await Competition.create({
      sport: req.body.sport,
      name: req.body.name,
      country: req.body.country,
      founded: req.body.founded,
      format: req.body.format,
      description: req.body.description,
      logo: req.body.logo,
      sportData: req.body.sportData || {},
    });

    res.status(201).json(competition);
  } catch (error) {
    res.status(500).json({
      message: "Failed to create competition",
      error: error.message,
    });
  }
});

// UPDATE COMPETITION
router.put("/:id", async (req, res) => {
  try {
    const competition = await Competition.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!competition) {
      return res.status(404).json({
        message: "Competition not found",
      });
    }

    res.json(competition);
  } catch (error) {
    res.status(500).json({
      message: "Failed to update competition",
      error: error.message,
    });
  }
});

// DELETE COMPETITION
router.delete("/:id", async (req, res) => {
  try {
    const competition = await Competition.findByIdAndDelete(req.params.id);

    if (!competition) {
      return res.status(404).json({
        message: "Competition not found",
      });
    }

    res.json({
      message: "Competition deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete competition",
      error: error.message,
    });
  }
});

module.exports = router;