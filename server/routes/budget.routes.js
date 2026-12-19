const express = require("express");

const {
  getBudgets,
  getBudgetById,
  createBudget,
  updateBudget,
  getBudgetUsage
} = require("../controllers/budget.controller");

const router = express.Router();

router.get("/", getBudgets);
router.post("/", createBudget);

router.get("/:budgetId/usage", getBudgetUsage);
router.get("/:budgetId", getBudgetById);
router.put("/:budgetId", updateBudget);

module.exports = router;