
const path = require("path");
const fs = require("fs");
require("dotenv").config({ path: path.join(__dirname, "../.env") });

const mongoose = require("mongoose");

const connectDB = require("../config/db.config");
const Project = require("../models/Project.model");
const Resource = require("../models/Resource.model");
const ResourceMetric = require("../models/ResourceMetric.model");
const Billing = require("../models/Billing.model");
const Budget = require("../models/Budget.model");

const DATASET_DIR = path.join(__dirname, "../../datasets");

const readJSON = (filename) => {
  const filePath = path.join(DATASET_DIR, filename);

  if (!fs.existsSync(filePath)) {
    throw new Error(`Dataset file not found: ${filePath}`);
  }

  return JSON.parse(fs.readFileSync(filePath, "utf8"));
};

async function seedDatabase() {
  try {
    await connectDB();

    console.log("Reading CloudWise AI datasets...");

    const projects = readJSON("projects.json");
    const budgets = readJSON("budgets.json");

    const providers = ["aws", "azure", "gcp"];

    let billingRecords = [];
    let resourceRecords = [];

    for (const provider of providers) {
      billingRecords.push(
        ...readJSON(`${provider}_billing.json`)
      );

      resourceRecords.push(
        ...readJSON(`${provider}_resources.json`)
      );
    }

    // Prepare resource identity and time-series metrics separately.
    const resources = resourceRecords.map((item) => ({
      provider: item.provider,
      projectId: item.projectId,
      resourceId: item.resourceId,
      resourceName: item.resourceName,
      resourceType: item.resourceType,
      region: item.region,
    }));

    const metrics = resourceRecords.map((item) => ({
      provider: item.provider,
      projectId: item.projectId,
      resourceId: item.resourceId,
      resourceName: item.resourceName,
      resourceType: item.resourceType,
      region: item.region,
      timestamp: item.timestamp,
      metrics: item.metrics,
    }));

    // Prevent duplicate resources in the identity collection.
    const uniqueResources = [
      ...new Map(
        resources.map((item) => [
          `${item.provider}_${item.resourceId}`,
          item,
        ])
      ).values(),
    ];

    console.log("Clearing existing demo dataset records...");

    // WARNING: This clears these collections before importing.
    // Use this only for your dedicated CloudWise AI demo database.
    await Promise.all([
      Project.deleteMany({}),
      Resource.deleteMany({}),
      ResourceMetric.deleteMany({}),
      Billing.deleteMany({}),
      Budget.deleteMany({}),
    ]);

    console.log("Importing projects...");
    await Project.insertMany(projects);

    console.log("Importing resources...");
    await Resource.insertMany(uniqueResources);

    console.log("Importing resource metrics...");
    await ResourceMetric.insertMany(metrics);

    console.log("Importing billing records...");
    await Billing.insertMany(billingRecords);

    console.log("Importing budgets...");
    await Budget.insertMany(budgets);

    console.log("\nCloudWise AI dataset import completed!");
    console.log({
      projects: projects.length,
      resources: uniqueResources.length,
      resourceMetrics: metrics.length,
      billingRecords: billingRecords.length,
      budgets: budgets.length,
    });
  } catch (error) {
    console.error("Dataset import failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
}

seedDatabase();
