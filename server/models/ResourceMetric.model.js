
const mongoose = require("mongoose");

const resourceMetricSchema = new mongoose.Schema(
  {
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
      required: true,
      index: true
    },

    resourceName: {
      type: String,
      required: true
    },

    resourceType: {
      type: String,
      required: true
    },

    region: {
      type: String,
      required: true
    },

    timestamp: {
      type: Date,
      required: true
    },

    metrics: {
      cpu: {
        average: { type: Number, default: null },
        peak: { type: Number, default: null }
      },

      memory: {
        used: { type: Number, default: null },
        total: { type: Number, default: null },
        utilization: { type: Number, default: null }
      },

      storage: {
        used: { type: Number, default: null },
        total: { type: Number, default: null },
        utilization: { type: Number, default: null }
      }
    }
  },
  {
    timestamps: true,
    collection: "resource_metrics"
  }
);

resourceMetricSchema.index(
  { provider: 1, resourceId: 1, timestamp: 1 },
  { unique: true }
);

module.exports = mongoose.model(
  "ResourceMetric",
  resourceMetricSchema
);
