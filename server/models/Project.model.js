
const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
    projectId: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },

    projectName: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      default: ""
    },

    department: {
      type: String,
      required: true
    },

    owner: {
      type: String,
      required: true
    },

    providers: {
      type: [String],
      enum: ["AWS", "Azure", "GCP"],
      required: true
    },

    environment: {
      type: String,
      enum: ["Production", "Development", "Testing", "Staging"],
      default: "Development"
    },

    status: {
      type: String,
      enum: ["Active", "Inactive", "Archived"],
      default: "Active"
    },

    createdAt: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true,
    collection: "projects"
  }
);

module.exports = mongoose.model("Project", projectSchema);
