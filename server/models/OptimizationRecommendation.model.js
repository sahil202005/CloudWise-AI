const mongoose = require("mongoose");

const optimizationRecommendationSchema = new mongoose.Schema(
  {
    recommendationId: {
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

    resourceName: {
      type: String,
      default: ""
    },

    recommendationType: {
      type: String,
      enum: [
        "Rightsizing",
        "Idle Resource",
        "Storage Optimization",
        "Cost Optimization"
      ],
      required: true
    },

    priority: {
      type: String,
      enum: ["Low", "Medium", "High", "Critical"],
      default: "Medium"
    },

    title: {
      type: String,
      required: true
    },

    description: {
      type: String,
      required: true
    },

    estimatedMonthlySavings: {
      type: Number,
      default: 0,
      min: 0
    },

    currency: {
      type: String,
      default: "USD"
    },

    status: {
      type: String,
      enum: ["Pending", "Accepted", "Rejected", "Implemented"],
      default: "Pending"
    }
  },
  {
    timestamps: true,
    collection: "optimization_recommendations"
  }
);

module.exports = mongoose.model(
  "OptimizationRecommendation",
  optimizationRecommendationSchema
);