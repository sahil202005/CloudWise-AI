import { useEffect, useState } from "react";
import { Wallet, Search } from "lucide-react";
import api from "../services/api";

function Budgets() {
  const [budgets, setBudgets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchBudgets = async () => {
      try {
        const response = await api.get("/analytics/budget-utilization");
        setBudgets(response.data.data || []);
      } catch (err) {
        console.error(err);
        setError("Unable to load budget information.");
      } finally {
        setLoading(false);
      }
    };

    fetchBudgets();
  }, []);

  const filteredBudgets = budgets.filter((budget) =>
    `${budget.projectId} ${budget.provider} ${budget.month}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const totalBudget = filteredBudgets.reduce(
    (sum, item) => sum + Number(item.budgetAmount || 0),
    0
  );

  const totalSpent = filteredBudgets.reduce(
    (sum, item) => sum + Number(item.actualCost || 0),
    0
  );

  const formatCurrency = (value) =>
    `$${Number(value || 0).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  if (loading) {
    return <main className="dashboard">Loading budgets...</main>;
  }

  return (
    <main className="dashboard">
      <header className="dashboard-header">
        <div>
          <p className="dashboard-eyebrow">FINANCIAL MANAGEMENT</p>
          <h1>Budget Management</h1>
          <p>Track allocated budgets and actual cloud expenditure.</p>
        </div>

        <div className="dashboard-date">
          <span>Budget Records</span>
          <strong>{filteredBudgets.length} Records</strong>
        </div>
      </header>

      {error && <div className="error-message">{error}</div>}

      <section className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">
            <Wallet size={20} />
          </div>
          <p>Total Allocated Budget</p>
          <h2>{formatCurrency(totalBudget)}</h2>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <Wallet size={20} />
          </div>
          <p>Actual Spending</p>
          <h2>{formatCurrency(totalSpent)}</h2>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <Wallet size={20} />
          </div>
          <p>Remaining Budget</p>
          <h2>{formatCurrency(totalBudget - totalSpent)}</h2>
        </div>
      </section>

      <div className="billing-toolbar">
        <div className="project-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search project, provider or month..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <section className="chart-card billing-table-card">
        <h3>Budget Utilization</h3>

        {filteredBudgets.length === 0 ? (
          <p>No budget records found.</p>
        ) : (
          <div className="billing-table-wrapper">
            <table className="billing-table">
              <thead>
                <tr>
                  <th>Project ID</th>
                  <th>Provider</th>
                  <th>Month</th>
                  <th>Allocated</th>
                  <th>Actual Cost</th>
                  <th>Remaining</th>
                  <th>Utilization</th>
                </tr>
              </thead>

              <tbody>
                {filteredBudgets.map((budget) => (
                  <tr key={budget.budgetId}>
                    <td>{budget.projectId}</td>
                    <td>
                      <span className="billing-provider">
                        {budget.provider}
                      </span>
                    </td>
                    <td>{budget.month}</td>
                    <td>{formatCurrency(budget.budgetAmount)}</td>
                    <td>{formatCurrency(budget.actualCost)}</td>
                    <td>{formatCurrency(budget.remainingBudget)}</td>
                    <td>
                      <strong>{Number(budget.utilization || 0).toFixed(2)}%</strong>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}

export default Budgets;