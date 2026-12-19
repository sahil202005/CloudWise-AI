
const Billing = require("../models/Billing.model");
const Budget = require("../models/Budget.model");
const Project = require("../models/Project.model");

// GET /api/analytics/overview
const getOverview = async (req, res, next) => {
  try {
    const result = await Billing.aggregate([
      {
        $group: {
          _id: null,
          totalCost: { $sum: "$cost" },
          totalRecords: { $sum: 1 },
        },
      },
    ]);

    const projectCount = await Project.countDocuments();

    res.status(200).json({
      success: true,
      data: {
        totalCloudCost: result[0]?.totalCost || 0,
        totalBillingRecords: result[0]?.totalRecords || 0,
        totalProjects: projectCount,
      },
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/analytics/provider-cost
const getProviderCosts = async (req, res, next) => {
  try {
    const data = await Billing.aggregate([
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

    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

// GET /api/analytics/monthly-trends
const getMonthlyTrends = async (req, res, next) => {
  try {
    const data = await Billing.aggregate([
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

    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

// GET /api/analytics/project-cost
const getProjectCosts = async (req, res, next) => {
  try {
    const data = await Billing.aggregate([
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

    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

// GET /api/analytics/budget-utilization
const getBudgetUtilization = async (req, res, next) => {
  try {
    const budgets = await Budget.find().lean();

    const data = await Promise.all(
      budgets.map(async (budget) => {
        const [year, month] = budget.month.split("-").map(Number);

        const startDate = new Date(Date.UTC(year, month - 1, 1));
        const endDate = new Date(Date.UTC(year, month, 1));

        const result = await Billing.aggregate([
          {
            $match: {
              projectId: budget.projectId,
              provider: budget.provider,
              billingDate: {
                $gte: startDate,
                $lt: endDate,
              },
            },
          },
          {
            $group: {
              _id: null,
              actualCost: { $sum: "$cost" },
            },
          },
        ]);

        const actualCost = result[0]?.actualCost || 0;
        const utilization =
          budget.budgetAmount > 0
            ? (actualCost / budget.budgetAmount) * 100
            : 0;

        return {
          budgetId: budget.budgetId,
          projectId: budget.projectId,
          provider: budget.provider,
          month: budget.month,
          budgetAmount: budget.budgetAmount,
          actualCost,
          utilization: Number(utilization.toFixed(2)),
          remainingBudget: budget.budgetAmount - actualCost,
        };
      })
    );

    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getOverview,
  getProviderCosts,
  getMonthlyTrends,
  getProjectCosts,
  getBudgetUtilization,
};
