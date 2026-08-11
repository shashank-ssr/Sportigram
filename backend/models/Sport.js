const mongoose = require("mongoose");

const sportSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    description: {
      type: String,
      default: "",
    },

    icon: {
      type: String,
      default: "",
    },

    heroImage: {
      type: String,
      default: "",
    },

    // ADD THIS
    sportData: {
      governingBody: {
        type: String,
        default: "",
        trim: true,
      },

      internationalGoverningBody: {
        type: String,
        default: "",
        trim: true,
      },

      origin: {
        type: String,
        default: "",
        trim: true,
      },
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Sport", sportSchema);