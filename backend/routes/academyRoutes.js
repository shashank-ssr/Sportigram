const express = require("express");
const Academy = require("../models/Academy");

const router = express.Router();

// GET ALL ACADEMIES
router.get("/", async (req, res) => {
  try {
    const filter = {};

    if (req.query.sport) {
      filter.sport = req.query.sport;
    }

    const academies = await Academy.find(filter)
      .populate("sport", "name slug")
      .sort({ createdAt: -1 });

    res.json(academies);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch academies",
      error: error.message,
    });
  }
});

// GET SINGLE ACADEMY
router.get("/:id", async (req, res) => {
  try {
    const academy = await Academy.findById(req.params.id)
      .populate("sport", "name slug");

    if (!academy) {
      return res.status(404).json({
        message: "Academy not found",
      });
    }

    res.json(academy);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch academy",
      error: error.message,
    });
  }
});

// CREATE ACADEMY
router.post("/", async (req, res) => {
  try {
    const academy = await Academy.create({
      sport: req.body.sport,
      name: req.body.name,
      city: req.body.city,
      country: req.body.country,
      founded: req.body.founded,
      image: req.body.image,
      description: req.body.description,
      sportData: req.body.sportData || {},
    });

    res.status(201).json(academy);
  } catch (error) {
    res.status(500).json({
      message: "Failed to create academy",
      error: error.message,
    });
  }
});

// UPDATE ACADEMY
router.put("/:id", async (req, res) => {
  try {
    const academy = await Academy.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!academy) {
      return res.status(404).json({
        message: "Academy not found",
      });
    }

    res.json(academy);
  } catch (error) {
    res.status(500).json({
      message: "Failed to update academy",
      error: error.message,
    });
  }
});

// DELETE ACADEMY
router.delete("/:id", async (req, res) => {
  try {
    const academy = await Academy.findByIdAndDelete(req.params.id);

    if (!academy) {
      return res.status(404).json({
        message: "Academy not found",
      });
    }

    res.json({
      message: "Academy deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete academy",
      error: error.message,
    });
  }
});

module.exports = router;