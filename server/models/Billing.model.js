
const mongoose = require("mongoose");

const billingSchema = new mongoose.Schema(
  {
    provider: {
      type: String,
      required: true,
      enum: ["AWS", "Azure", "GCP"]
    },

    accountId: {
      type: String,
      required: true
    },

    projectId: {
      type: String,
      required: true,
      index: true
    },

    projectName: {
      type: String,
      required: true
    },

    service: {
      type: String,
      required: true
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

    region: {
      type: String,
      required: true
    },

    billingDate: {
      type: Date,
      required: true
    },

    usage: {
      type: Number,
      required: true
    },

    usageUnit: {
      type: String,
      required: true
    },

    cost: {
      type: Number,
      required: true,
      min: 0
    },

    currency: {
      type: String,
      default: "USD"
    },

    dataSource: {
      type: String,
      default: "Sample Dataset"
    }
  },
  {
    timestamps: true,
    collection: "billing"
  }
);

// Do not add a simplistic unique index here.
// Multiple billing line items can exist for the same resource and date.

module.exports = mongoose.model("Billing", billingSchema);
