import { useEffect, useState } from "react";
import { Cloud, DollarSign, Database } from "lucide-react";
import api from "../services/api";

const providerInfo = {
  AWS: {
    name: "Amazon Web Services",
    description: "Compute, storage and cloud infrastructure services.",
  },
  Azure: {
    name: "Microsoft Azure",
    description: "Enterprise cloud services and application infrastructure.",
  },
  GCP: {
    name: "Google Cloud Platform",
    description: "Data analytics, computing and machine learning services.",
  },
};

function Providers() {
  const [costs, setCosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProviderCosts = async () => {
      try {
        const response = await api.get("/analytics/provider-cost");
        setCosts(response.data.data || []);
      } catch (err) {
        console.error(err);
        setError("Unable to load cloud provider data.");
      } finally {
        setLoading(false);
      }
    };

    fetchProviderCosts();
  }, []);

  if (loading) {
    return <main className="dashboard">Loading cloud providers...</main>;
  }

  const totalCost = costs.reduce(
    (sum, item) => sum + Number(item.totalCost || 0),
    0
  );

  return (
    <main className="dashboard">
      <header className="dashboard-header">
        <div>
          <p className="dashboard-eyebrow">MULTI-CLOUD MANAGEMENT</p>
          <h1>Cloud Providers</h1>
          <p>Monitor spending across your connected cloud providers.</p>
        </div>

        <div className="dashboard-date">
          <span>Cloud Providers</span>
          <strong>{costs.length} Providers</strong>
        </div>
      </header>

      {error && <div className="error-message">{error}</div>}

      <section className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">
            <Cloud size={20} />
          </div>
          <p>Total Providers</p>
          <h2>{costs.length}</h2>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <DollarSign size={20} />
          </div>
          <p>Total Cloud Spend</p>
          <h2>
            ${totalCost.toLocaleString("en-US", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </h2>
        </div>
      </section>

      <section className="projects-grid">
        {costs.map((item) => {
          const providerKey = item._id || item.provider;
          const info = providerInfo[providerKey] || {
            name: providerKey,
            description: "Cloud infrastructure provider.",
          };

          const percentage =
            totalCost > 0 ? (Number(item.totalCost) / totalCost) * 100 : 0;

          return (
            <div className="project-card provider-card" key={item._id}>
              <div className="project-card-top">
                <div className="project-icon">
                  <Database size={22} />
                </div>
                <span className="project-status">Available</span>
              </div>

                <h3>{info.name || item.provider || item._id}</h3>
                <p className="project-id">{item._id}</p>
                <p className="project-description">{info.description}</p>
              <div className="provider-cost">
                <span>Total Spend</span>
                <strong>
                  ${Number(item.totalCost || 0).toFixed(2)}
                </strong>
              </div>

              <div className="provider-progress">
                <div className="provider-progress-label">
                  <span>Share of total spend</span>
                  <strong>{percentage.toFixed(1)}%</strong>
                </div>
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </section>
    </main>
  );
}

export default Providers;