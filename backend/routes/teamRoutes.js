const express = require("express");
const Team = require("../models/Team");

const router = express.Router();

// GET ALL TEAMS
router.get("/", async (req, res) => {
  try {
    const filter = {};

    if (req.query.sport) {
      filter.sport = req.query.sport;
    }

    const teams = await Team.find(filter)
      .populate("sport", "name slug")
      .sort({ createdAt: -1 });

    res.json(teams);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch teams",
      error: error.message,
    });
  }
});

// GET SINGLE TEAM
router.get("/:id", async (req, res) => {
  try {
    const team = await Team.findById(req.params.id)
      .populate("sport", "name slug");

    if (!team) {
      return res.status(404).json({
        message: "Team not found",
      });
    }

    res.json(team);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch team",
      error: error.message,
    });
  }
});

// CREATE TEAM
router.post("/", async (req, res) => {
  try {
    const team = await Team.create({
      sport: req.body.sport,
      name: req.body.name,
      country: req.body.country,
      founded: req.body.founded,
      homeGround: req.body.homeGround,
      logo: req.body.logo,
      description: req.body.description,
      sportData: req.body.sportData || {},
    });

    res.status(201).json(team);
  } catch (error) {
    res.status(500).json({
      message: "Failed to create team",
      error: error.message,
    });
  }
});

// UPDATE TEAM
router.put("/:id", async (req, res) => {
  try {
    const team = await Team.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!team) {
      return res.status(404).json({
        message: "Team not found",
      });
    }

    res.json(team);
  } catch (error) {
    res.status(500).json({
      message: "Failed to update team",
      error: error.message,
    });
  }
});

// DELETE TEAM
router.delete("/:id", async (req, res) => {
  try {
    const team = await Team.findByIdAndDelete(req.params.id);

    if (!team) {
      return res.status(404).json({
        message: "Team not found",
      });
    }

    res.json({
      message: "Team deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete team",
      error: error.message,
    });
  }
});

module.exports = router;