
const Billing = require("../models/Billing.model");
const CostAnomaly = require("../models/CostAnomaly.model");
const Budget = require("../models/Budget.model");

const getSeverity = (deviation) => {
  if (deviation >= 200) return "Critical";
  if (deviation >= 100) return "High";
  if (deviation >= 50) return "Medium";
  return "Low";
};

const generateAnomalyId = (provider, projectId, service, resourceId, date) => {
  const dateKey = date.toISOString().slice(0, 10);
  const safeService = String(service || "unknown").replace(/[^a-zA-Z0-9]/g, "-");
  const safeResource = String(resourceId || "unknown").replace(/[^a-zA-Z0-9]/g, "-");

  return `ANM-${provider}-${projectId}-${safeService}-${safeResource}-${dateKey}`;
};

async function detectCostAnomalies() {
  const billingRecords = await Billing.find().lean();
  const budgets = await Budget.find().lean();

  const groups = {};

  // Group billing line items by provider, project, service, resource and day.
  for (const record of billingRecords) {
    const date = new Date(record.billingDate);

    if (Number.isNaN(date.getTime())) continue;

    const dateKey = date.toISOString().slice(0, 10);

    const key = [
      record.provider,
      record.projectId,
      record.service,
      record.resourceId,
      dateKey,
    ].join("-");

    if (!groups[key]) {
      groups[key] = {
        provider: record.provider,
        projectId: record.projectId,
        service: record.service,
        resourceId: record.resourceId,
        date,
        actualCost: 0,
      };
    }

    groups[key].actualCost += Number(record.cost || 0);
  }

  const dailyGroups = Object.values(groups);
  const anomalies = [];

  // Detect resource-level daily cost spikes.
  for (const current of dailyGroups) {
    const historical = dailyGroups.filter(
      (item) =>
        item.provider === current.provider &&
        item.projectId === current.projectId &&
        item.service === current.service &&
        item.resourceId === current.resourceId &&
        item.date < current.date
    );

    // Require at least two previous daily observations.
    if (historical.length < 2) continue;

    const averageCost =
      historical.reduce((sum, item) => sum + item.actualCost, 0) /
      historical.length;

    if (averageCost <= 0) continue;

    const deviation =
      ((current.actualCost - averageCost) / averageCost) * 100;

    if (deviation < 50) continue;

    anomalies.push({
      anomalyId: generateAnomalyId(
        current.provider,
        current.projectId,
        current.service,
        current.resourceId,
        current.date
      ),
      provider: current.provider,
      projectId: current.projectId,
      resourceId: current.resourceId,
      service: current.service,
      detectedAt: current.date,
      anomalyType: "Cost Spike",
      severity: getSeverity(deviation),
      actualCost: Number(current.actualCost.toFixed(2)),
      expectedCost: Number(averageCost.toFixed(2)),
      deviationPercentage: Number(deviation.toFixed(2)),
      explanation: `Resource cost increased by ${deviation.toFixed(2)}% compared with its historical daily average.`,
    });
  }

  // Detect budget threshold warnings and breaches.
  for (const budget of budgets) {
    const matchingCosts = billingRecords.filter((record) => {
      const billingDate = new Date(record.billingDate);

      return (
        record.projectId === budget.projectId &&
        record.provider === budget.provider &&
        !Number.isNaN(billingDate.getTime()) &&
        billingDate.toISOString().slice(0, 7) === budget.month
      );
    });

    const actualCost = matchingCosts.reduce(
      (sum, record) => sum + Number(record.cost || 0),
      0
    );

    const budgetAmount = Number(budget.budgetAmount || 0);

    if (budgetAmount <= 0) continue;

    const utilization = (actualCost / budgetAmount) * 100;

    const warningThreshold = budget.alertThresholds?.warning ?? 70;
    const criticalThreshold = budget.alertThresholds?.critical ?? 90;
    const exceededThreshold = budget.alertThresholds?.exceeded ?? 100;

    if (utilization < warningThreshold) continue;

    const isExceeded = utilization >= exceededThreshold;

    const detectedAt = new Date(
      `${budget.month}-01T00:00:00.000Z`
    );

    anomalies.push({
      anomalyId: `BUD-${budget.budgetId}`,
      provider: budget.provider,
      projectId: budget.projectId,
      detectedAt,
      anomalyType: isExceeded ? "Budget Breach" : "Unusual Usage",
      severity: isExceeded
        ? "Critical"
        : utilization >= criticalThreshold
          ? "High"
          : "Medium",
      actualCost: Number(actualCost.toFixed(2)),
      expectedCost: Number(budgetAmount.toFixed(2)),
      deviationPercentage: Number(
        (utilization - 100).toFixed(2)
      ),
      explanation: isExceeded
        ? `Monthly cloud spending exceeded the allocated budget. Utilization: ${utilization.toFixed(2)}%.`
        : `Monthly cloud spending reached ${utilization.toFixed(2)}% of the allocated budget, crossing the warning threshold of ${warningThreshold}%.`,
    });
  }

  // Insert only new anomalies; repeated scans do not create duplicates.
  let created = 0;

  for (const anomaly of anomalies) {
    const result = await CostAnomaly.updateOne(
      { anomalyId: anomaly.anomalyId },
      { $setOnInsert: anomaly },
      { upsert: true }
    );

    if (result.upsertedCount > 0) {
      created++;
    }
  }

  return {
    detected: anomalies.length,
    created,
    message: "Cost anomaly detection completed.",
  };
}

module.exports = { detectCostAnomalies };
