const Resource = require("../models/Resource.model");
const ResourceMetric = require("../models/ResourceMetric.model");

// GET /api/resources
const getResources = async (req, res, next) => {
  try {
    const {
      provider,
      projectId,
      resourceType,
      region,
      page = 1,
      limit = 20
    } = req.query;

    const filter = {};

    if (provider) filter.provider = provider;
    if (projectId) filter.projectId = projectId;
    if (resourceType) filter.resourceType = resourceType;
    if (region) filter.region = region;

    const currentPage = Math.max(1, Number(page) || 1);
    const pageLimit = Math.min(100, Math.max(1, Number(limit) || 20));
    const skip = (currentPage - 1) * pageLimit;

    const [resources, total] = await Promise.all([
      Resource.find(filter)
        .sort({ resourceName: 1 })
        .skip(skip)
        .limit(pageLimit),

      Resource.countDocuments(filter)
    ]);

    res.status(200).json({
      success: true,
      count: resources.length,
      total,
      pagination: {
        page: currentPage,
        limit: pageLimit,
        totalPages: Math.ceil(total / pageLimit)
      },
      data: resources
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/resources/:resourceId
const getResourceById = async (req, res, next) => {
  try {
    const resource = await Resource.findOne({
      resourceId: req.params.resourceId
    });

    if (!resource) {
      return res.status(404).json({
        success: false,
        message: "Resource not found"
      });
    }

    res.status(200).json({
      success: true,
      data: resource
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/resources/:resourceId/metrics
const getResourceMetrics = async (req, res, next) => {
  try {
    const { provider, startDate, endDate } = req.query;

    const filter = {
      resourceId: req.params.resourceId
    };

    if (provider) filter.provider = provider;

    if (startDate || endDate) {
      filter.timestamp = {};

      if (startDate) filter.timestamp.$gte = new Date(startDate);
      if (endDate) filter.timestamp.$lte = new Date(endDate);
    }

    const metrics = await ResourceMetric.find(filter)
      .sort({ timestamp: 1 });

    res.status(200).json({
      success: true,
      count: metrics.length,
      data: metrics
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getResources,
  getResourceById,
  getResourceMetrics
};