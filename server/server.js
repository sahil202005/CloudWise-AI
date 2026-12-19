require("dotenv").config();
const aiRoutes = require("./routes/ai.routes");
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db.config");
const anomalyRoutes = require("./routes/anomaly.routes");
const {
  notFound,
  errorHandler
} = require("./middleware/errorHandler");

const projectRoutes = require("./routes/project.routes");
const billingRoutes = require("./routes/billing.routes");
const resourceRoutes = require("./routes/resource.routes");
const budgetRoutes = require("./routes/budget.routes");
const analyticsRoutes = require("./routes/analytics.routes");
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "CloudWise AI API is running",
    timestamp: new Date().toISOString()
  });
});

// API routes
app.use("/api/projects", projectRoutes);
app.use("/api/billing", billingRoutes);
app.use("/api/resources", resourceRoutes);
app.use("/api/budgets", budgetRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/anomalies", anomalyRoutes);
app.use("/api/ai", aiRoutes);
// Error handling (must come after API routes)
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`CloudWise AI server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();