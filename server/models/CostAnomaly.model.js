const mongoose = require("mongoose");

const costAnomalySchema = new mongoose.Schema(
  {
    anomalyId: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },

    provider: {
      type: String,
      required: true,
      enum: ["AWS", "Azure", "GCP"]
    },

    projectId: {
      type: String,
      required: true,
      index: true
    },

    resourceId: {
      type: String,
      default: null,
      index: true
    },

    service: {
      type: String,
      default: null
    },

    detectedAt: {
      type: Date,
      required: true
    },

    anomalyType: {
      type: String,
      enum: ["Cost Spike", "Unusual Usage", "Budget Breach"],
      required: true
    },

    severity: {
      type: String,
      enum: ["Low", "Medium", "High", "Critical"],
      default: "Medium"
    },

    actualCost: {
      type: Number,
      required: true,
      min: 0
    },

    expectedCost: {
      type: Number,
      default: null,
      min: 0
    },

    deviationPercentage: {
      type: Number,
      default: null
    },

    explanation: {
      type: String,
      default: ""
    },

    status: {
      type: String,
      enum: ["New", "Investigating", "Resolved", "Ignored"],
      default: "New"
    }
  },
  {
    timestamps: true,
    collection: "cost_anomalies"
  }
);

module.exports = mongoose.model("CostAnomaly", costAnomalySchema);
