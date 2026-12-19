
const express = require("express");
const router = express.Router();

const {
  runDetection,
  getAnomalies,
} = require("../controllers/anomaly.controller");

// POST /api/anomalies/detect
router.post("/detect", runDetection);

// GET /api/anomalies
router.get("/", getAnomalies);

module.exports = router;
