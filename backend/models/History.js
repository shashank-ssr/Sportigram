const mongoose = require("mongoose");

const historySchema = new mongoose.Schema(
  {
    sport: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Sport",
      required: true,
    },

    period: {
      type: String,
      required: true,
    },

    title: {
      type: String,
      required: true,
    },

    details: {
      type: String,
      required: true,
    },

    image: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("History", historySchema);