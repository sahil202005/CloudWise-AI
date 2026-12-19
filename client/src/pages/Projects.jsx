
import { useEffect, useState } from "react";
import { Search, FolderKanban } from "lucide-react";
import api from "../services/api";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await api.get("/projects");
        setProjects(response.data.data || []);
      } catch (err) {
        console.error(err);
        setError("Unable to load projects. Check backend connection.");
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const filteredProjects = projects.filter((project) =>
    `${project.projectName} ${project.projectId} ${project.department}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  if (loading) {
    return <main className="dashboard">Loading projects...</main>;
  }

  return (
    <main className="dashboard">
      <header className="dashboard-header">
        <div>
          <p className="dashboard-eyebrow">WORKSPACE MANAGEMENT</p>
          <h1>Projects</h1>
          <p>Manage and monitor your cloud projects.</p>
        </div>

        <div className="dashboard-date">
          <span>Total Projects</span>
          <strong>{projects.length} Projects</strong>
        </div>
      </header>

      {error && <div className="error-message">{error}</div>}

      <div className="project-toolbar">
        <div className="project-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <section className="projects-grid">
        {filteredProjects.length === 0 ? (
          <div className="chart-card">No projects found.</div>
        ) : (
          filteredProjects.map((project) => (
            <div className="project-card" key={project.projectId}>
              <div className="project-card-top">
                <div className="project-icon">
                  <FolderKanban size={22} />
                </div>
                <span className="project-status">{project.status}</span>
              </div>

              <h3>{project.projectName}</h3>
              <p className="project-id">{project.projectId}</p>
              <p className="project-description">
                {project.description}
              </p>

              <div className="project-info">
                <div>
                  <span>Department</span>
                  <strong>{project.department}</strong>
                </div>

                <div>
                  <span>Owner</span>
                  <strong>{project.owner}</strong>
                </div>

                <div>
                  <span>Environment</span>
                  <strong>{project.environment}</strong>
                </div>
              </div>

              <div className="project-providers">
                {project.providers?.map((provider) => (
                  <span key={provider}>{provider}</span>
                ))}
              </div>
            </div>
          ))
        )}
      </section>
    </main>
  );
}

export default Projects;
