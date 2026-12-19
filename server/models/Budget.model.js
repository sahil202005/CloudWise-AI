const mongoose = require("mongoose");

const budgetSchema = new mongoose.Schema(
  {
    budgetId: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },

    projectId: {
      type: String,
      required: true,
      index: true
    },

    provider: {
      type: String,
      required: true,
      enum: ["AWS", "Azure", "GCP"]
    },

    budgetPeriod: {
      type: String,
      required: true
    },

    month: {
      type: String,
      required: true
    },

    budgetAmount: {
      type: Number,
      required: true,
      min: 0
    },

    currency: {
      type: String,
      default: "USD"
    },

    alertThresholds: {
      warning: {
        type: Number,
        default: 70
      },

      critical: {
        type: Number,
        default: 90
      },

      exceeded: {
        type: Number,
        default: 100
      }
    }
  },
  {
    timestamps: true,
    collection: "budgets"
  }
);

module.exports = mongoose.model("Budget", budgetSchema);