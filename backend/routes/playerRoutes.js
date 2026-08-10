const express = require("express");
const Player = require("../models/Player");

const router = express.Router();


// GET PLAYERS
router.get("/", async (req, res) => {
  try {
    const filter = {};

    if (req.query.sport) {
      filter.sport = req.query.sport;
    }

    const players = await Player.find(filter)
      .populate("sport", "name slug")
      .sort({ createdAt: -1 });

    res.json(players);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch players",
      error: error.message,
    });
  }
});


// GET SINGLE PLAYER
router.get("/:id", async (req, res) => {
  try {
    const player = await Player.findById(req.params.id)
      .populate("sport", "name slug");

    if (!player) {
      return res.status(404).json({
        message: "Player not found",
      });
    }

    res.json(player);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch player",
      error: error.message,
    });
  }
});


// CREATE PLAYER
router.post("/", async (req, res) => {
  try {
    const player = await Player.create({
      sport: req.body.sport,
      name: req.body.name,
      country: req.body.country,
      role: req.body.role,
      biography: req.body.biography,
      sportData: req.body.sportData || {},
    });

    res.status(201).json(player);
  } catch (error) {
    res.status(500).json({
      message: "Failed to create player",
      error: error.message,
    });
  }
});


// UPDATE PLAYER
router.put("/:id", async (req, res) => {
  try {
    const player = await Player.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!player) {
      return res.status(404).json({
        message: "Player not found",
      });
    }

    res.json(player);
  } catch (error) {
    res.status(500).json({
      message: "Failed to update player",
      error: error.message,
    });
  }
});


// DELETE PLAYER
router.delete("/:id", async (req, res) => {
  try {
    const player = await Player.findByIdAndDelete(
      req.params.id
    );

    if (!player) {
      return res.status(404).json({
        message: "Player not found",
      });
    }

    res.json({
      message: "Player deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete player",
      error: error.message,
    });
  }
});


module.exports = router;