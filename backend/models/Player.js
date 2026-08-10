const mongoose = require("mongoose");

const playerSchema = new mongoose.Schema(
  {
    sport: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Sport",
      required: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    country: {
      type: String,
      required: true,
      trim: true,
    },

    role: {
      type: String,
      trim: true,
    },

    profileImage: {
      type: String,
      default: "",
    },

    biography: {
      type: String,
      default: "",
    },

    sportData: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Player", playerSchema);