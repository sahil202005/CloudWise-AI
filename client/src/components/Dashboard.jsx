import api from "../services/api";
import { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";

import {
  getOverview,
  getProviderCosts,
  getMonthlyTrends,
  getProjectCosts,
  getBudgetUtilization,
} from "../services/analyticsService";

const COLORS = ["#635bdb", "#16a085", "#f59e0b"];

function Dashboard() {
  const [overview, setOverview] = useState({});
  const [providerCosts, setProviderCosts] = useState([]);
  const [monthlyTrends, setMonthlyTrends] = useState([]);
  const [projectCosts, setProjectCosts] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [projectNames, setProjectNames] = useState({});

  useEffect(() => {
    async function loadDashboard() {
      try {
        setLoading(true);
        setError("");

        const [
          overviewData,
          providerData,
          monthlyData,
          projectData,
          budgetData,
        ] = await Promise.all([
          getOverview(),
          getProviderCosts(),
          getMonthlyTrends(),
          getProjectCosts(),
          getBudgetUtilization(),
        ]);

        setOverview(overviewData || {});
        setProviderCosts(Array.isArray(providerData) ? providerData : []);
        setMonthlyTrends(Array.isArray(monthlyData) ? monthlyData : []);
        setProjectCosts(Array.isArray(projectData) ? projectData : []);
        setBudgets(Array.isArray(budgetData) ? budgetData : []);
      } catch (err) {
        console.error("Dashboard API error:", err);
        setError(
          err.response?.data?.message ||
          "Unable to load dashboard data. Check your backend connection."
        );
      } finally {
        setLoading(false);
      }
    }

    loadDashboard();
  }, []);

  const totalCost =
    overview.totalCost ?? overview.totalCloudCost ?? 0;

  const totalProjects =
    overview.totalProjects ?? overview.projectCount ?? 0;

  const totalRecords =
    overview.totalBillingRecords ?? overview.totalRecords ?? 0;

  const formatCurrency = (value) =>
    `$${Number(value || 0).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  if (loading) {
    return (
      <main className="dashboard">
        <h2>Loading CloudWise dashboard...</h2>
      </main>
    );
  }

  return (
    <main className="dashboard">
      <header className="dashboard-header">
        <div>
          <p className="dashboard-eyebrow">CLOUD MANAGEMENT</p>
          <h1>Cloud Overview</h1>
          <p>Monitor your multi-cloud spending and performance.</p>
        </div>

        <div className="dashboard-date">
          <span>Reporting Period</span>
          <strong>October – November 2026</strong>
        </div>
      </header>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      <section className="stats-grid">
        <div className="stat-card">
          <span>Total Cloud Cost</span>
          <h2>{formatCurrency(totalCost)}</h2>
          <small>Across all cloud providers</small>
        </div>

        <div className="stat-card">
          <span>Active Projects</span>
          <h2>{totalProjects}</h2>
          <small>Projects tracked</small>
        </div>

        <div className="stat-card">
          <span>Billing Records</span>
          <h2>{totalRecords}</h2>
          <small>Imported billing entries</small>
        </div>

        <div className="stat-card">
          <span>Cloud Providers</span>
          <h2>3</h2>
          <small>AWS · Azure · GCP</small>
        </div>
      </section>

      <section className="charts-grid">
        <div className="chart-card">
          <h3>Cloud Provider Costs</h3>
          <p>Spending by cloud platform</p>

          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={providerCosts}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="provider"
                tick={{ fontSize: 12 }}
              />
              <YAxis />
              <Tooltip formatter={(value) => formatCurrency(value)} />
              <Bar dataKey="totalCost" fill="#635bdb" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Provider Distribution</h3>
          <p>Share of total cloud expenditure</p>

          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={providerCosts}
                dataKey="totalCost"
                nameKey="provider"
                cx="50%"
                cy="50%"
                outerRadius={95}
                label
              >
                {providerCosts.map((item, index) => (
                  <Cell
                    key={item.provider || index}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip formatter={(value) => formatCurrency(value)} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Monthly Spending Trend</h3>
          <p>Cloud expenditure over time</p>

          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={monthlyTrends}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => formatCurrency(value)} />
              <Line
                type="monotone"
                dataKey="totalCost"
                stroke="#16a085"
                strokeWidth={3}
                dot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Project-wise Costs</h3>
          <p>Spending across projects</p>

          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={projectCosts} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis
                dataKey="projectName"
                type="category"
                width={130}
                tick={{ fontSize: 11 }}
              />
              <Tooltip formatter={(value) => formatCurrency(value)} />
              <Bar
                dataKey="totalCost"
                fill="#f59e0b"
                radius={[0, 6, 6, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="budget-section">
        <h3>Budget Utilization</h3>
        <p>Track spending against allocated budgets.</p>

        {budgets.length === 0 ? (
          <p>No budget data available.</p>
        ) : (
          budgets.map((budget, index) => {
            const percentage = Math.min(
              Number(budget.utilization || 0),
              100
            );

            return (
              <div className="budget-item" key={budget._id || index}>
                <div className="budget-heading">
                  <strong>{projectNames[budget.projectId] || budget.projectId}</strong>
                  <span>{percentage.toFixed(2)}%</span>
                </div>

                <div className="budget-progress">
                  <div
                    className="budget-progress-fill"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })
        )}
      </section>
    </main>
  );
}

export default Dashboard;
