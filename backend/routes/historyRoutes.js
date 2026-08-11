const express = require("express");
const History = require("../models/History");

const router = express.Router();

// GET ALL HISTORY
router.get("/", async (req, res) => {
  try {
    const filter = {};

    if (req.query.sport) {
      filter.sport = req.query.sport;
    }

    const history = await History.find(filter)
      .populate("sport", "name slug")
      .sort({ createdAt: -1 });

    res.json(history);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch history",
      error: error.message,
    });
  }
});

// GET SINGLE HISTORY
router.get("/:id", async (req, res) => {
  try {
    const history = await History.findById(req.params.id)
      .populate("sport", "name slug");

    if (!history) {
      return res.status(404).json({
        message: "History not found",
      });
    }

    res.json(history);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch history",
      error: error.message,
    });
  }
});

// CREATE HISTORY
router.post("/", async (req, res) => {
  try {
    const history = await History.create({
      sport: req.body.sport,
      period: req.body.period,
      title: req.body.title,
      details: req.body.details,
      image: req.body.image,
    });

    res.status(201).json(history);
  } catch (error) {
    res.status(500).json({
      message: "Failed to create history",
      error: error.message,
    });
  }
});

// UPDATE HISTORY
router.put("/:id", async (req, res) => {
  try {
    const history = await History.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!history) {
      return res.status(404).json({
        message: "History not found",
      });
    }

    res.json(history);
  } catch (error) {
    res.status(500).json({
      message: "Failed to update history",
      error: error.message,
    });
  }
});

// DELETE HISTORY
router.delete("/:id", async (req, res) => {
  try {
    const history = await History.findByIdAndDelete(req.params.id);

    if (!history) {
      return res.status(404).json({
        message: "History not found",
      });
    }

    res.json({
      message: "History deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete history",
      error: error.message,
    });
  }
});

module.exports = router;