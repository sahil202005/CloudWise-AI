
const Billing = require("../models/Billing.model");
const Budget = require("../models/Budget.model");
const Project = require("../models/Project.model");
const Resource = require("../models/Resource.model");
const CostAnomaly = require("../models/CostAnomaly.model");

const getAIContext = async () => {
  // Overall cloud expenditure
  const overviewResult = await Billing.aggregate([
    {
      $group: {
        _id: null,
        totalCost: { $sum: "$cost" },
        totalBillingRecords: { $sum: 1 },
      },
    },
  ]);

  const overview = {
    totalCloudCost: overviewResult[0]?.totalCost || 0,
    totalBillingRecords: overviewResult[0]?.totalBillingRecords || 0,
    totalProjects: await Project.countDocuments(),
  };

  // Provider-wise expenditure
  const providerCosts = await Billing.aggregate([
    {
      $group: {
        _id: "$provider",
        totalCost: { $sum: "$cost" },
      },
    },
    {
      $project: {
        _id: 0,
        provider: "$_id",
        totalCost: 1,
      },
    },
    { $sort: { totalCost: -1 } },
  ]);

  // Project-wise expenditure
  const projectCosts = await Billing.aggregate([
    {
      $group: {
        _id: "$projectId",
        projectName: { $first: "$projectName" },
        totalCost: { $sum: "$cost" },
      },
    },
    {
      $project: {
        _id: 0,
        projectId: "$_id",
        projectName: 1,
        totalCost: 1,
      },
    },
    { $sort: { totalCost: -1 } },
  ]);

  // Monthly expenditure
  const monthlyTrends = await Billing.aggregate([
    {
      $group: {
        _id: {
          year: { $year: "$billingDate" },
          month: { $month: "$billingDate" },
        },
        totalCost: { $sum: "$cost" },
      },
    },
    {
      $project: {
        _id: 0,
        month: {
          $dateToString: {
            format: "%Y-%m",
            date: {
              $dateFromParts: {
                year: "$_id.year",
                month: "$_id.month",
                day: 1,
              },
            },
          },
        },
        totalCost: 1,
      },
    },
    { $sort: { month: 1 } },
  ]);

  // Budgets
  const budgets = await Budget.find().lean();

  // Resources
  const resources = await Resource.find()
    .select("-__v")
    .lean();

  // Detected anomalies
  const anomalies = await CostAnomaly.find()
    .sort({ detectedAt: -1 })
    .limit(50)
    .lean();

  return {
    overview,
    providerCosts,
    projectCosts,
    monthlyTrends,
    budgets,
    resources,
    anomalies,
  };
};

module.exports = { getAIContext };

