import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  getJobsByRecruiter,
  getJobById,
  deleteJob,
} from "../../services/JobService";
import "./RecruiterPages.css";

export default function RecruiterJobs() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [selectedJob, setSelectedJob] = useState(null);
  const navigate = useNavigate();

  const getRecruiterId = () => {
    const id = localStorage.getItem("userId");
    if (id) return id;
    try {
      return JSON.parse(localStorage.getItem("user") || "{}").id || "";
    } catch {
      return "";
    }
  };

  const recruiterId = getRecruiterId();
  const username = localStorage.getItem("username") || "Recruiter";

  useEffect(() => {
    if (recruiterId) {
      fetchRecruiterJobs();
    } else {
      setLoading(false);
      setError("Recruiter ID not found. Please log in as a recruiter.");
    }
  }, [recruiterId]);

  const fetchRecruiterJobs = async () => {
    try {
      const response = await getJobsByRecruiter(recruiterId);
      setJobs(response.data || []);
    } catch (err) {
      setError("Failed to load your posted jobs.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleViewJob = async (id) => {
    setError("");
    try {
      const response = await getJobById(id);
      if (response.data) {
        setSelectedJob(response.data);
      } else {
        setError("Job details came back empty.");
      }
    } catch (err) {
      setError("Failed to load job details.");
      console.error(err);
    }
  };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Are you sure you want to delete "${title}"?`)) return;

    setDeletingId(id);
    setMessage("");
    setError("");

    try {
      await deleteJob(id);
      setJobs((prev) => prev.filter((job) => job.id !== id));
      setMessage(`Job "${title}" deleted successfully!`);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to delete job. Make sure you are logged in as a Recruiter."
      );
      console.error(err);
    } finally {
      setDeletingId(null);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const filteredJobs = jobs.filter((job) => {
    const q = search.toLowerCase();
    return (
      job.title?.toLowerCase().includes(q) ||
      job.requiredSkills?.toLowerCase().includes(q) ||
      job.location?.toLowerCase().includes(q)
    );
  });

  const openJobsCount = jobs.filter(
    (j) => (j.status || "OPEN").toUpperCase() === "OPEN"
  ).length;

  return (
    <div className="recruiter-page">
      {/* NAVBAR */}
      <nav className="recruiter-navbar">
        <Link to="/recruiter/jobs" className="recruiter-brand">
          <div className="recruiter-logo">SR</div>
          <span className="recruiter-brand-text">SmartRecruit Hire</span>
        </Link>

        <div className="recruiter-nav-actions">
          <span className="recruiter-user-pill">🏢 @{username}</span>
          <Link to="/post-job" className="post-job-nav-btn">
            + Post New Job
          </Link>
          <button className="recruiter-logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </nav>

      {/* HERO BANNER */}
      <header className="recruiter-hero">
        <div className="recruiter-hero-inner">
          <div>
            <h1>Recruiter Dashboard</h1>
            <p>
              Manage your job postings, view applicants, edit, or delete jobs
            </p>
          </div>
          <div className="recruiter-stats-row">
            <div className="stat-box">
              <div className="stat-number">{jobs.length}</div>
              <div className="stat-label">Total Posted</div>
            </div>
            <div className="stat-box">
              <div className="stat-number">{openJobsCount}</div>
              <div className="stat-label">Open Jobs</div>
            </div>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="recruiter-container">
        <div className="recruiter-toolbar">
          <h2 style={{ margin: 0, fontSize: "18px" }}>
            My Posted Jobs ({filteredJobs.length})
          </h2>
          <input
            type="text"
            className="recruiter-search"
            placeholder="Filter your jobs by title, skill, location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {message && (
          <div
            style={{
              background: "#dcfce7",
              color: "#166534",
              padding: "12px 16px",
              borderRadius: "10px",
              marginBottom: "16px",
              fontWeight: 600,
            }}
          >
            ✅ {message}
          </div>
        )}

        {error && (
          <div
            style={{
              background: "#fee2e2",
              color: "#b91c1c",
              padding: "12px 16px",
              borderRadius: "10px",
              marginBottom: "16px",
              fontWeight: 600,
            }}
          >
            ❌ {error}
          </div>
        )}

        {loading ? (
          <p style={{ padding: "20px" }}>Loading your posted jobs...</p>
        ) : filteredJobs.length === 0 ? (
          <div
            style={{
              background: "#fff",
              borderRadius: "14px",
              padding: "44px 20px",
              textAlign: "center",
              boxShadow: "0 4px 16px rgba(0,0,0,0.05)",
            }}
          >
            <h3>No jobs posted yet</h3>
            <p style={{ color: "#64748b", marginBottom: "18px" }}>
              Create your first job opening to start receiving candidate applications.
            </p>
            <Link to="/post-job" className="post-job-nav-btn">
              + Post Your First Job
            </Link>
          </div>
        ) : (
          <div className="recruiter-jobs-grid">
            {filteredJobs.map((job) => {
              const skills = job.requiredSkills
                ? job.requiredSkills.split(",").map((s) => s.trim())
                : [];

              return (
                <article key={job.id} className="recruiter-job-card">
                  <div>
                    <div className="recruiter-card-head">
                      <h3 className="recruiter-card-title">{job.title}</h3>
                      <span className="open-pill">{job.status || "OPEN"}</span>
                    </div>

                    <div className="recruiter-meta" style={{ marginTop: "10px" }}>
                      <span>📍 {job.location}</span>
                      <span>💼 {job.experienceLevel}</span>
                      {job.createdAt && (
                        <span>
                          📅 Posted {new Date(job.createdAt).toLocaleDateString()}
                        </span>
                      )}
                    </div>

                    <p
                      style={{
                        fontSize: "13.5px",
                        color: "#475569",
                        margin: "10px 0",
                        lineHeight: 1.5,
                      }}
                    >
                      {job.description?.slice(0, 110)}
                      {job.description?.length > 110 ? "..." : ""}
                    </p>

                    <div className="recruiter-skills">
                      {skills.map((s, idx) => (
                        <span key={idx} className="recruiter-skill-tag">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="recruiter-card-actions">
                    <button
                      type="button"
                      className="btn-view"
                      style={{ cursor: "pointer" }}
                      onClick={() => handleViewJob(job.id)}
                    >
                      👁 View
                    </button>

                    <button
                      type="button"
                      className="btn-view"
                      style={{
                        background: "#f5f3ff",
                        color: "#6d28d9",
                        borderColor: "#ddd6fe",
                        cursor: "pointer",
                      }}
                      onClick={() =>
                        navigate(`/recruiter/jobs/${job.id}/applicants`)
                      }
                    >
                      👥 Applicants
                    </button>

                    <button
                      type="button"
                      className="btn-edit"
                      onClick={() => navigate(`/edit-job/${job.id}`)}
                    >
                      ✏️ Edit
                    </button>

                    <button
                      type="button"
                      className="btn-delete"
                      disabled={deletingId === job.id}
                      onClick={() => handleDelete(job.id, job.title)}
                    >
                      {deletingId === job.id ? "Deleting..." : "🗑️ Delete"}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>

      {/* JOB VIEW MODAL */}
      {selectedJob && (
        <div
          onClick={() => setSelectedJob(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(15, 23, 42, 0.55)",
            backdropFilter: "blur(3px)",
            zIndex: 100,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: "20px",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#fff",
              borderRadius: "16px",
              maxWidth: "640px",
              width: "100%",
              maxHeight: "88vh",
              overflowY: "auto",
              padding: "28px",
              position: "relative",
              boxShadow: "0 20px 50px rgba(0, 0, 0, 0.25)",
            }}
          >
            <button
              onClick={() => setSelectedJob(null)}
              style={{
                position: "absolute",
                top: "16px",
                right: "16px",
                border: "none",
                background: "#f1f5f9",
                width: "34px",
                height: "34px",
                borderRadius: "50%",
                fontSize: "18px",
                cursor: "pointer",
              }}
            >
              ×
            </button>

            <span className="open-pill">{selectedJob.status || "OPEN"}</span>
            <h2 style={{ margin: "10px 0 8px" }}>{selectedJob.title}</h2>
            <p style={{ color: "#475569", fontSize: "14px" }}>
              📍 {selectedJob.location} &nbsp;|&nbsp; 💼{" "}
              {selectedJob.experienceLevel}
            </p>

            <h4>Required Skills</h4>
            <div className="recruiter-skills" style={{ marginBottom: "14px" }}>
              {(selectedJob.requiredSkills || "")
                .split(",")
                .filter(Boolean)
                .map((s, idx) => (
                  <span key={idx} className="recruiter-skill-tag">
                    {s.trim()}
                  </span>
                ))}
            </div>

            <h4>Job Description</h4>
            <p
              style={{
                lineHeight: 1.6,
                whiteSpace: "pre-line",
                color: "#334155",
              }}
            >
              {selectedJob.description}
            </p>

            <div style={{ display: "flex", gap: "10px", marginTop: "20px", flexWrap: "wrap" }}>
              <button
                className="btn-view"
                style={{
                  background: "#f5f3ff",
                  color: "#6d28d9",
                  borderColor: "#ddd6fe",
                  cursor: "pointer",
                }}
                onClick={() =>
                  navigate(`/recruiter/jobs/${selectedJob.id}/applicants`)
                }
              >
                👥 View Applicants
              </button>
              <button
                className="btn-edit"
                onClick={() => navigate(`/edit-job/${selectedJob.id}`)}
              >
                ✏️ Edit Job
              </button>
              <button
                className="btn-delete"
                onClick={() => {
                  const jobToDelete = selectedJob;
                  setSelectedJob(null);
                  handleDelete(jobToDelete.id, jobToDelete.title);
                }}
              >
                🗑️ Delete Job
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}