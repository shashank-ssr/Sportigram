const express = require("express");
const Record = require("../models/Record");

const router = express.Router();

// GET ALL RECORDS
router.get("/", async (req, res) => {
  try {
    const filter = {};

    if (req.query.sport) {
      filter.sport = req.query.sport;
    }

    const records = await Record.find(filter)
      .populate("sport", "name slug")
      .sort({ year: -1, createdAt: -1 });

    res.json(records);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch records",
      error: error.message,
    });
  }
});

// GET SINGLE RECORD
router.get("/:id", async (req, res) => {
  try {
    const record = await Record.findById(req.params.id)
      .populate("sport", "name slug");

    if (!record) {
      return res.status(404).json({
        message: "Record not found",
      });
    }

    res.json(record);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch record",
      error: error.message,
    });
  }
});

// CREATE RECORD
router.post("/", async (req, res) => {
  try {
    const record = await Record.create({
      sport: req.body.sport,
      title: req.body.title,
      recordHolder: req.body.recordHolder,
      value: req.body.value,
      year: req.body.year,
      description: req.body.description,
      sportData: req.body.sportData || {},
    });

    res.status(201).json(record);
  } catch (error) {
    res.status(500).json({
      message: "Failed to create record",
      error: error.message,
    });
  }
});

// UPDATE RECORD
router.put("/:id", async (req, res) => {
  try {
    const record = await Record.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!record) {
      return res.status(404).json({
        message: "Record not found",
      });
    }

    res.json(record);
  } catch (error) {
    res.status(500).json({
      message: "Failed to update record",
      error: error.message,
    });
  }
});

// DELETE RECORD
router.delete("/:id", async (req, res) => {
  try {
    const record = await Record.findByIdAndDelete(req.params.id);

    if (!record) {
      return res.status(404).json({
        message: "Record not found",
      });
    }

    res.json({
      message: "Record deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete record",
      error: error.message,
    });
  }
});

module.exports = router;