const express = require("express");

const {
  getResources,
  getResourceById,
  getResourceMetrics
} = require("../controllers/resource.controller");

const router = express.Router();

router.get("/", getResources);

router.get("/:resourceId/metrics", getResourceMetrics);

router.get("/:resourceId", getResourceById);

module.exports = router;