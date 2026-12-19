
const mongoose = require("mongoose");

const resourceSchema = new mongoose.Schema(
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
      required: true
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
    }
  },
  {
    timestamps: true,
    collection: "resources"
  }
);

resourceSchema.index(
  { provider: 1, resourceId: 1 },
  { unique: true }
);

module.exports = mongoose.model("Resource", resourceSchema);
