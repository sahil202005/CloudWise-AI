import { useEffect, useState } from "react";
import { Server, Search } from "lucide-react";
import api from "../services/api";

function Resources() {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchResources = async () => {
      try {
        const response = await api.get("/resources");
        setResources(response.data.data || []);
      } catch (err) {
        console.error(err);
        setError("Unable to load cloud resources.");
      } finally {
        setLoading(false);
      }
    };

    fetchResources();
  }, []);

  const filteredResources = resources.filter((resource) =>
    `${resource.resourceId} ${resource.resourceName} ${resource.provider} ${resource.service} ${resource.projectId}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  if (loading) {
    return <main className="dashboard">Loading resources...</main>;
  }

  return (
    <main className="dashboard">
      <header className="dashboard-header">
        <div>
          <p className="dashboard-eyebrow">INFRASTRUCTURE MANAGEMENT</p>
          <h1>Cloud Resources</h1>
          <p>Monitor resources across your multi-cloud environment.</p>
        </div>

        <div className="dashboard-date">
          <span>Total Resources</span>
          <strong>{resources.length} Resources</strong>
        </div>
      </header>

      {error && <div className="error-message">{error}</div>}

      <div className="billing-toolbar">
        <div className="project-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search resources..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <section className="chart-card billing-table-card">
        <h3>Resource Inventory</h3>

        {filteredResources.length === 0 ? (
          <p>No resources found.</p>
        ) : (
          <div className="billing-table-wrapper">
            <table className="billing-table">
              <thead>
                <tr>
                  <th>Resource ID</th>
                  <th>Resource Name</th>
                  <th>Provider</th>
                  <th>Service</th>
                  <th>Project ID</th>
                  <th>Region</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredResources.map((resource) => (
                  <tr key={resource._id || resource.resourceId}>
                    <td>{resource.resourceId}</td>
                    <td>{resource.resourceName || "—"}</td>
                    <td>
                      <span className="billing-provider">
                        {resource.provider}
                      </span>
                    </td>
                    <td>{resource.service || "—"}</td>
                    <td>{resource.projectId}</td>
                    <td>{resource.region || "—"}</td>
                    <td>{resource.status || "—"}</td>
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

export default Resources;