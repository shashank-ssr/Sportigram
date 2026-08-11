const express = require("express");
const mongoose = require("mongoose");
const Sport = require("../models/Sport");

const router = express.Router();

// =====================================================
// GET ALL SPORTS
// GET /api/sports
// =====================================================
router.get("/", async (req, res) => {
  try {
    const sports = await Sport.find({
      isActive: true,
    }).sort({ name: 1 });

    res.status(200).json(sports);
  } catch (error) {
    console.error("Get sports error:", error);

    res.status(500).json({
      message: "Failed to fetch sports",
      error: error.message,
    });
  }
});

// =====================================================
// GET SINGLE SPORT BY SLUG
// GET /api/sports/cricket
// =====================================================
router.get("/:slug", async (req, res) => {
  try {
    const slug = req.params.slug.toLowerCase().trim();

    const sport = await Sport.findOne({
      slug,
      isActive: true,
    });

    if (!sport) {
      return res.status(404).json({
        message: "Sport not found",
        slug,
      });
    }

    console.log("Sport loaded:", sport._id);

    res.status(200).json(sport);
  } catch (error) {
    console.error("Get sport error:", error);

    res.status(500).json({
      message: "Failed to fetch sport",
      error: error.message,
    });
  }
});

// =====================================================
// CREATE SPORT
// POST /api/sports
// =====================================================
router.post("/", async (req, res) => {
  try {
    const {
      name,
      slug,
      description,
      icon,
      heroImage,
      sportData,
    } = req.body;

    if (!name || !slug) {
      return res.status(400).json({
        message: "Sport name and slug are required.",
      });
    }

    const cleanName = name.trim();
    const cleanSlug = slug.toLowerCase().trim();

    const existingSport = await Sport.findOne({
      $or: [
        { name: cleanName },
        { slug: cleanSlug },
      ],
    });

    if (existingSport) {
      return res.status(409).json({
        message: "Sport already exists.",
        sport: existingSport,
      });
    }

    const sport = await Sport.create({
      name: cleanName,
      slug: cleanSlug,
      description: description || "",
      icon: icon || "",
      heroImage: heroImage || "",

      sportData: {
        governingBody:
          sportData?.governingBody || "",

        internationalGoverningBody:
          sportData?.internationalGoverningBody || "",

        origin:
          sportData?.origin || "",
      },

      isActive: true,
    });

    console.log("Sport created:", sport._id);

    res.status(201).json(sport);
  } catch (error) {
    console.error("Create sport error:", error);

    res.status(500).json({
      message: "Failed to create sport",
      error: error.message,
    });
  }
});

// =====================================================
// UPDATE SPORT
// PUT /api/sports/:id
// =====================================================
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    console.log("=================================");
    console.log("UPDATE SPORT REQUEST");
    console.log("METHOD:", req.method);
    console.log("URL:", req.originalUrl);
    console.log("ID:", id);
    console.log("BODY:", req.body);
    console.log("=================================");

    // Validate MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid sport ID.",
        id,
      });
    }

    const {
      name,
      slug,
      description,
      icon,
      heroImage,
      sportData,
    } = req.body;

    if (!name || !slug) {
      return res.status(400).json({
        message: "Sport name and slug are required.",
      });
    }

    const cleanName = name.trim();
    const cleanSlug = slug.toLowerCase().trim();

    // Check duplicate name/slug belonging to another sport
    const duplicateSport = await Sport.findOne({
      $and: [
        {
          _id: {
            $ne: id,
          },
        },
        {
          $or: [
            { name: cleanName },
            { slug: cleanSlug },
          ],
        },
      ],
    });

    if (duplicateSport) {
      return res.status(409).json({
        message: "Another sport already uses this name or slug.",
        sport: duplicateSport,
      });
    }

    const sport = await Sport.findByIdAndUpdate(
      id,
      {
        $set: {
          name: cleanName,
          slug: cleanSlug,

          description: description || "",
          icon: icon || "",
          heroImage: heroImage || "",

          sportData: {
            governingBody:
              sportData?.governingBody || "",

            internationalGoverningBody:
              sportData?.internationalGoverningBody || "",

            origin:
              sportData?.origin || "",
          },
        },
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!sport) {
      console.log("Sport NOT FOUND:", id);

      return res.status(404).json({
        message: "Sport not found.",
        id,
      });
    }

    console.log("Sport successfully updated:", sport._id);

    res.status(200).json(sport);
  } catch (error) {
    console.error("Update sport error:", error);

    res.status(500).json({
      message: "Failed to update sport",
      error: error.message,
    });
  }
});

module.exports = router;