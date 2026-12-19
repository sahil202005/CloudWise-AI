
const express = require("express");
const router = express.Router();

const {
  getOverview,
  getProviderCosts,
  getMonthlyTrends,
  getProjectCosts,
  getBudgetUtilization,
} = require("../controllers/analytics.controller");

router.get("/overview", getOverview);
router.get("/provider-cost", getProviderCosts);
router.get("/monthly-trends", getMonthlyTrends);
router.get("/project-cost", getProjectCosts);
router.get("/budget-utilization", getBudgetUtilization);

module.exports = router;
