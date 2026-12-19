const Budget = require("../models/Budget.model");
const Billing = require("../models/Billing.model");

// GET /api/budgets
const getBudgets = async (req, res, next) => {
  try {
    const { provider, projectId, month } = req.query;

    const filter = {};

    if (provider) filter.provider = provider;
    if (projectId) filter.projectId = projectId;
    if (month) filter.month = month;

    const budgets = await Budget.find(filter).sort({ month: -1 });

    res.status(200).json({
      success: true,
      count: budgets.length,
      data: budgets
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/budgets/:budgetId
const getBudgetById = async (req, res, next) => {
  try {
    const budget = await Budget.findOne({
      budgetId: req.params.budgetId
    });

    if (!budget) {
      return res.status(404).json({
        success: false,
        message: "Budget not found"
      });
    }

    res.status(200).json({
      success: true,
      data: budget
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/budgets
const createBudget = async (req, res, next) => {
  try {
    const budget = await Budget.create(req.body);

    res.status(201).json({
      success: true,
      message: "Budget created successfully",
      data: budget
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/budgets/:budgetId
const updateBudget = async (req, res, next) => {
  try {
    const budget = await Budget.findOneAndUpdate(
      { budgetId: req.params.budgetId },
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!budget) {
      return res.status(404).json({
        success: false,
        message: "Budget not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Budget updated successfully",
      data: budget
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/budgets/:budgetId/usage
const getBudgetUsage = async (req, res, next) => {
  try {
    const budget = await Budget.findOne({
      budgetId: req.params.budgetId
    });

    if (!budget) {
      return res.status(404).json({
        success: false,
        message: "Budget not found"
      });
    }

    const start = new Date(`${budget.month}-01T00:00:00.000Z`);

    const end = new Date(start);
    end.setUTCMonth(end.getUTCMonth() + 1);

    const result = await Billing.aggregate([
      {
        $match: {
          provider: budget.provider,
          projectId: budget.projectId,
          billingDate: {
            $gte: start,
            $lt: end
          }
        }
      },
      {
        $group: {
          _id: null,
          totalCost: { $sum: "$cost" }
        }
      }
    ]);

    const actualSpend = result[0]?.totalCost || 0;
    const utilization = budget.budgetAmount > 0
      ? (actualSpend / budget.budgetAmount) * 100
      : 0;

    let status = "Within Budget";

    if (utilization >= budget.alertThresholds.exceeded) {
      status = "Exceeded";
    } else if (utilization >= budget.alertThresholds.critical) {
      status = "Critical";
    } else if (utilization >= budget.alertThresholds.warning) {
      status = "Warning";
    }

    res.status(200).json({
      success: true,
      data: {
        budgetId: budget.budgetId,
        budgetAmount: budget.budgetAmount,
        actualSpend: Number(actualSpend.toFixed(2)),
        remainingBudget: Number(
          (budget.budgetAmount - actualSpend).toFixed(2)
        ),
        utilization: Number(utilization.toFixed(2)),
        status,
        currency: budget.currency
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getBudgets,
  getBudgetById,
  createBudget,
  updateBudget,
  getBudgetUsage
};