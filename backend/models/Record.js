const mongoose = require("mongoose");

const recordSchema = new mongoose.Schema(
  {
    sport: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Sport",
      required: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    recordHolder: {
      type: String,
      required: true,
      trim: true,
    },

    value: {
      type: String,
      required: true,
    },

    year: {
      type: Number,
    },

    description: {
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

module.exports = mongoose.model("Record", recordSchema);