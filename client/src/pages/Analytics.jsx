
import { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

import {
  getProviderCosts,
  getMonthlyTrends,
  getProjectCosts,
} from "../services/analyticsService";

import api from "../services/api";
import "./Analytics.css";

const COLORS = ["#6258e8", "#16a085", "#f59e0b", "#e76f51", "#64748b"];

function Analytics() {
  const [providerCosts, setProviderCosts] = useState([]);
  const [monthlyTrends, setMonthlyTrends] = useState([]);
  const [projectCosts, setProjectCosts] = useState([]);
  const [anomalies, setAnomalies] = useState([]);

  const [loading, setLoading] = useState(true);
  const [detecting, setDetecting] = useState(false);
  const [error, setError] = useState("");
  const [detectionMessage, setDetectionMessage] = useState("");

  const fetchAnomalies = async () => {
    const response = await api.get("/anomalies");
    setAnomalies(response.data.data || []);
  };

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const [providers, monthly, projects] = await Promise.all([
          getProviderCosts(),
          getMonthlyTrends(),
          getProjectCosts(),
        ]);

        setProviderCosts(providers || []);
        setMonthlyTrends(monthly || []);
        setProjectCosts(projects || []);

        await fetchAnomalies();
      } catch (err) {
        console.error(err);
        setError("Unable to load analytics data. Check backend connection.");
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  const runAnomalyDetection = async () => {
    try {
      setDetecting(true);
      setError("");
      setDetectionMessage("");

      const response = await api.post("/anomalies/detect");

      await fetchAnomalies();

      const result = response.data.data;

      setDetectionMessage(
        `Detection completed: ${result.detected} anomalies found and ${result.created} new anomalies saved.`
      );
    } catch (err) {
      console.error(err);
      setError("Unable to execute anomaly detection. Please try again.");
    } finally {
      setDetecting(false);
    }
  };

  if (loading) {
    return <main className="dashboard">Loading analytics...</main>;
  }

  const totalSpend = providerCosts.reduce(
    (sum, item) => sum + Number(item.totalCost || 0),
    0
  );

  const formatCurrency = (value) =>
    `$${Number(value || 0).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  const providerChartData = providerCosts.map((item) => ({
    name: item._id || item.provider,
    cost: Number(item.totalCost || 0),
  }));

  const monthlyChartData = monthlyTrends.map((item) => ({
    month: item._id || item.month,
    cost: Number(item.totalCost || 0),
  }));

  const projectChartData = projectCosts.map((item) => ({
    project: item._id || item.projectName || item.projectId,
    cost: Number(item.totalCost || 0),
  }));

  const criticalCount = anomalies.filter(
    (item) => item.severity === "Critical"
  ).length;

  const highCount = anomalies.filter(
    (item) => item.severity === "High"
  ).length;

  const mediumCount = anomalies.filter(
    (item) => item.severity === "Medium"
  ).length;

  return (
    <main className="dashboard">
      <header className="dashboard-header">
        <div>
          <p className="dashboard-eyebrow">CLOUD COST INTELLIGENCE</p>
          <h1>Analytics</h1>
          <p>Explore spending patterns across your multi-cloud environment.</p>
        </div>

        <div className="dashboard-date">
          <span>Reporting Period</span>
          <strong>Oct – Nov 2026</strong>
        </div>
      </header>

      {error && <div className="error-message">{error}</div>}

      <section className="stats-grid">
        <div className="stat-card">
          <p>Total Cloud Spend</p>
          <h2>{formatCurrency(totalSpend)}</h2>
        </div>

        <div className="stat-card">
          <p>Cloud Providers</p>
          <h2>{providerCosts.length}</h2>
        </div>

        <div className="stat-card">
          <p>Projects Analyzed</p>
          <h2>{projectCosts.length}</h2>
        </div>
      </section>

      {/* Existing analytics charts */}
      <section className="analytics-grid">
        <div className="chart-card analytics-chart">
          <h3>Provider Cost Comparison</h3>
          <p className="chart-subtitle">Total spending by cloud provider</p>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={providerChartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip formatter={(value) => formatCurrency(value)} />
              <Bar dataKey="cost" fill="#6258e8" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card analytics-chart">
          <h3>Provider Spending Distribution</h3>
          <p className="chart-subtitle">Share of total cloud expenditure</p>

          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={providerChartData}
                dataKey="cost"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={95}
                label
              >
                {providerChartData.map((entry, index) => (
                  <Cell
                    key={entry.name}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip formatter={(value) => formatCurrency(value)} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card analytics-chart">
          <h3>Monthly Cost Trends</h3>
          <p className="chart-subtitle">Cloud spending over time</p>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyChartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => formatCurrency(value)} />
              <Line
                type="monotone"
                dataKey="cost"
                stroke="#16a085"
                strokeWidth={3}
                dot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card analytics-chart">
          <h3>Project Cost Analysis</h3>
          <p className="chart-subtitle">Spending breakdown by project</p>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={projectChartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="project" hide />
              <YAxis />
              <Tooltip
                labelFormatter={(label) => `Project: ${label}`}
                formatter={(value) => formatCurrency(value)}
              />
              <Bar dataKey="cost" fill="#f59e0b" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>

          <div className="analytics-project-list">
            {projectChartData.map((project) => (
              <div key={project.project}>
                <span>{project.project}</span>
                <strong>{formatCurrency(project.cost)}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cost anomaly detection */}
      <section className="anomaly-section">
        <div className="anomaly-section-header">
          <div>
            <p className="dashboard-eyebrow">COST MONITORING</p>
            <h2>Cost Anomaly Detection</h2>
            <p>
              Identify unusual resource spending and monthly budget threshold alerts.
            </p>
          </div>

          <button
            className="detect-button"
            onClick={runAnomalyDetection}
            disabled={detecting}
          >
            {detecting ? "Analyzing..." : "Run Detection"}
          </button>
        </div>

        {detectionMessage && (
          <div className="anomaly-success">{detectionMessage}</div>
        )}

        <div className="anomaly-stats-grid">
          <div className="anomaly-stat-card">
            <span>Total Anomalies</span>
            <h2>{anomalies.length}</h2>
          </div>

          <div className="anomaly-stat-card">
            <span>Critical</span>
            <h2>{criticalCount}</h2>
          </div>

          <div className="anomaly-stat-card">
            <span>High</span>
            <h2>{highCount}</h2>
          </div>

          <div className="anomaly-stat-card">
            <span>Medium</span>
            <h2>{mediumCount}</h2>
          </div>
        </div>

        <div className="anomaly-table-card">
          <h3>Detected Anomalies</h3>

          {anomalies.length === 0 ? (
            <div className="anomaly-empty">
              <h3>No anomalies detected</h3>
              <p>
                No unusual spending or budget threshold alerts were found
                in the available billing data.
              </p>
            </div>
          ) : (
            <div className="anomaly-table-wrapper">
              <table className="anomaly-table">
                <thead>
                  <tr>
                    <th>Provider</th>
                    <th>Project</th>
                    <th>Service</th>
                    <th>Type</th>
                    <th>Actual Cost</th>
                    <th>Expected Cost</th>
                    <th>Deviation</th>
                    <th>Severity</th>
                    <th>Date</th>
                  </tr>
                </thead>

                <tbody>
                  {anomalies.map((item) => (
                    <tr key={item.anomalyId}>
                      <td>{item.provider}</td>
                      <td>{item.projectId}</td>
                      <td>{item.service || "—"}</td>
                      <td>{item.anomalyType}</td>
                      <td>{formatCurrency(item.actualCost)}</td>
                      <td>
                        {item.expectedCost == null
                          ? "—"
                          : formatCurrency(item.expectedCost)}
                      </td>
                      <td>
                        {item.deviationPercentage == null
                          ? "—"
                          : `${item.deviationPercentage}%`}
                      </td>
                      <td>
                        <span
                          className={`severity-badge ${item.severity?.toLowerCase()}`}
                        >
                          {item.severity}
                        </span>
                      </td>
                      <td>
                        {new Date(item.detectedAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default Analytics;
