const Billing = require("../models/Billing.model");

// GET /api/billing
const getBillingRecords = async (req, res, next) => {
  try {
    const {
      provider,
      projectId,
      service,
      startDate,
      endDate,
      page = 1,
      limit = 20
    } = req.query;

    const filter = {};

    if (provider) filter.provider = provider;
    if (projectId) filter.projectId = projectId;
    if (service) filter.service = service;

    if (startDate || endDate) {
      filter.billingDate = {};

      if (startDate) {
        filter.billingDate.$gte = new Date(startDate);
      }

      if (endDate) {
        filter.billingDate.$lte = new Date(endDate);
      }
    }

    const currentPage = Math.max(1, Number(page) || 1);
    const pageLimit = Math.min(100, Math.max(1, Number(limit) || 20));
    const skip = (currentPage - 1) * pageLimit;

    const [records, total] = await Promise.all([
      Billing.find(filter)
        .sort({ billingDate: -1 })
        .skip(skip)
        .limit(pageLimit),

      Billing.countDocuments(filter)
    ]);

    res.status(200).json({
      success: true,
      count: records.length,
      total,
      pagination: {
        page: currentPage,
        limit: pageLimit,
        totalPages: Math.ceil(total / pageLimit)
      },
      data: records
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/billing/:id
const getBillingById = async (req, res, next) => {
  try {
    const billing = await Billing.findById(req.params.id);

    if (!billing) {
      return res.status(404).json({
        success: false,
        message: "Billing record not found"
      });
    }

    res.status(200).json({
      success: true,
      data: billing
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getBillingRecords,
  getBillingById
};