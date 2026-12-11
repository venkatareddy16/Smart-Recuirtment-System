import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  getJobApplications,
  updateApplicationStatus,
} from "../../services/ApplicationService";
import { getJobById } from "../../services/JobService";
import "./Applications.css";

export default function JobApplicants() {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const username = localStorage.getItem("username") || "Recruiter";

  const [job, setJob] = useState(null);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetchData();
  }, [jobId]);

  const fetchData = async () => {
    try {
      const [jobRes, appsRes] = await Promise.all([
        getJobById(jobId),
        getJobApplications(jobId),
      ]);
      setJob(jobRes.data);
      setApplications(appsRes.data || []);
    } catch (err) {
      console.error(err);
      setError("Failed to load applicants for this job.");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (applicationId, newStatus) => {
    setMessage("");
    setError("");
    try {
      const res = await updateApplicationStatus(applicationId, newStatus);
      setApplications((prev) =>
        prev.map((a) => (a.id === applicationId ? res.data : a))
      );
      setMessage(`Application #${applicationId} marked as ${newStatus}!`);
    } catch (err) {
      console.error(err);
      setError("Failed to update status.");
    }
  };

  return (
    <div className="app-page">
      <nav className="app-navbar">
        <Link to="/recruiter/jobs" className="app-brand">
          <div className="app-logo">SR</div>
          <span className="app-brand-text">SmartRecruit Hire</span>
        </Link>
        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          <span style={{ fontWeight: 700, color: "#1d4ed8", fontSize: "14px" }}>
            🏢 @{username}
          </span>
          <button
            className="btn-app-outline"
            onClick={() => navigate("/recruiter/jobs")}
          >
            ← Back to My Jobs
          </button>
        </div>
      </nav>

      <header className="app-hero">
        <h1>Applicants for {job?.title || `Job #${jobId}`}</h1>
        <p>
          {job ? `📍 ${job.location} • 💼 ${job.experienceLevel}` : "Review candidates"}
        </p>
      </header>

      <main className="app-container">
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
          <p style={{ padding: "20px" }}>Loading applicants...</p>
        ) : applications.length === 0 ? (
          <div className="app-card" style={{ textAlign: "center", padding: "40px" }}>
            <h3>No applicants yet</h3>
            <p style={{ color: "#64748b" }}>
              Candidates who apply to this job will appear here.
            </p>
          </div>
        ) : (
          <div className="app-grid">
            {applications.map((app) => {
              const cand = app.candidate || {};
              const candUsername = cand.user?.username || `Candidate #${cand.id}`;
              const candSkills = cand.skills
                ? cand.skills.split(",").map((s) => s.trim())
                : [];

              return (
                <div key={app.id} className="app-card">
                  <div className="app-card-top">
                    <div>
                      <h3 style={{ margin: "0 0 4px", fontSize: "19px" }}>
                        @{candUsername} — {cand.title || "Candidate"}
                      </h3>
                      <div className="app-meta">
                        {cand.phone && <span>📞 {cand.phone}</span>}
                        {cand.experienceYears !== null &&
                          cand.experienceYears !== undefined && (
                            <span>💼 {cand.experienceYears} yrs experience</span>
                          )}
                        {app.appliedAt && (
                          <span>
                            📅 Applied {new Date(app.appliedAt).toLocaleDateString()}
                          </span>
                        )}
                      </div>
                    </div>

                    <span className={`status-pill ${app.status || "APPLIED"}`}>
                      {app.status || "APPLIED"}
                    </span>
                  </div>

                  {candSkills.length > 0 && (
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", margin: "8px 0" }}>
                      {candSkills.map((skill, idx) => (
                        <span
                          key={idx}
                          style={{
                            background: "#eff6ff",
                            color: "#1d4ed8",
                            padding: "4px 10px",
                            borderRadius: "6px",
                            fontSize: "12px",
                            fontWeight: 600,
                          }}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}

                  {app.resumeUrl && (
                    <p style={{ fontSize: "13.5px", color: "#1d4ed8", margin: "8px 0" }}>
                      📄 Uploaded Resume: <strong>{app.resumeUrl}</strong>
                    </p>
                  )}

                  {app.coverNote && (
                    <div className="app-note-box">
                      <strong>Cover Note:</strong> {app.coverNote}
                    </div>
                  )}

                  <div className="app-actions">

                     {/* GET - View Previously Generated AI Analysis */}
  <button
    className="btn-app-primary"
    onClick={() =>
      navigate(`/recruiter/resume-analysis/${app.id}`)
    }
    disabled={!app.resumeUrl}
  >
    📊 View AI Analysis
  </button>

                    <button
                      className="btn-app-success"
                      onClick={() => handleStatusChange(app.id, "SHORTLISTED")}
                    >
                      ✅ Shortlist
                    </button>
                    <button
                      className="btn-app-danger"
                      onClick={() => handleStatusChange(app.id, "REJECTED")}
                    >
                      ❌ Reject
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}