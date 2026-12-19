import { useEffect, useState } from "react";
import { Receipt, Search } from "lucide-react";
import api from "../services/api";

function Billing() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchBilling = async () => {
      try {
        const response = await api.get("/billing");
        setRecords(response.data.data || []);
      } catch (err) {
        console.error(err);
        setError("Unable to load billing records. Check backend connection.");
      } finally {
        setLoading(false);
      }
    };

    fetchBilling();
  }, []);

  const filteredRecords = records.filter((record) =>
    `${record.provider} ${record.projectId} ${record.service} ${record.month}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const totalCost = filteredRecords.reduce(
    (sum, record) => sum + Number(record.cost || 0),
    0
  );

  if (loading) {
    return <main className="dashboard">Loading billing records...</main>;
  }

  return (
    <main className="dashboard">
      <header className="dashboard-header">
        <div>
          <p className="dashboard-eyebrow">COST MANAGEMENT</p>
          <h1>Billing</h1>
          <p>Review cloud spending across projects and providers.</p>
        </div>

        <div className="dashboard-date">
          <span>Records Found</span>
          <strong>{filteredRecords.length} Records</strong>
        </div>
      </header>

      {error && <div className="error-message">{error}</div>}

      <section className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">
            <Receipt size={20} />
          </div>
          <p>Filtered Cloud Cost</p>
          <h2>${totalCost.toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}</h2>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <Receipt size={20} />
          </div>
          <p>Billing Records</p>
          <h2>{filteredRecords.length}</h2>
        </div>
      </section>

      <div className="billing-toolbar">
        <div className="project-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search provider, project, service or month..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <section className="chart-card billing-table-card">
        <h3>Billing Transactions</h3>

        {filteredRecords.length === 0 ? (
          <p>No billing records found.</p>
        ) : (
          <div className="billing-table-wrapper">
            <table className="billing-table">
              <thead>
                <tr>
                  <th>Project ID</th>
                  <th>Provider</th>
                  <th>Service</th>
                  <th>Region</th>
                  <th>Month</th>
                  <th>Cost (USD)</th>
                </tr>
              </thead>

              <tbody>
                {filteredRecords.map((record) => (
                  <tr key={record._id}>
                    <td>{record.projectId}</td>
                    <td>
                      <span className="billing-provider">
                        {record.provider}
                      </span>
                    </td>
                    <td>{record.service}</td>
                    <td>{record.region || "—"}</td>
                    <td>{record.month}</td>
                    <td className="billing-cost">
                      ${Number(record.cost || 0).toFixed(2)}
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

export default Billing;