const express = require("express");

const {
  getBillingRecords,
  getBillingById
} = require("../controllers/billing.controller");

const router = express.Router();

router.get("/", getBillingRecords);
router.get("/:id", getBillingById);

module.exports = router;