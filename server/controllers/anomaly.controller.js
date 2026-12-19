
const CostAnomaly = require("../models/CostAnomaly.model");
const {
  detectCostAnomalies,
} = require("../services/anomalyDetection.service");

// Run anomaly detection
exports.runDetection = async (req, res, next) => {
  try {
    const result = await detectCostAnomalies();

    res.status(200).json({
      success: true,
      message: "Anomaly detection executed successfully.",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

// Get detected anomalies
exports.getAnomalies = async (req, res, next) => {
  try {
    const anomalies = await CostAnomaly.find()
      .sort({ detectedAt: -1 })
      .lean();

    res.status(200).json({
      success: true,
      count: anomalies.length,
      data: anomalies,
    });
  } catch (error) {
    next(error);
  }
};
