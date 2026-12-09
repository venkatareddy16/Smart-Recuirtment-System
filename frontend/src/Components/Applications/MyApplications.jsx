import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  getCandidateApplications,
  updateApplication,
  deleteApplication,
} from "../../services/ApplicationService";
import "./Applications.css";

export default function MyApplications() {
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");
  const username = localStorage.getItem("username") || "Candidate";

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Edit Modal State
  const [editingApp, setEditingApp] = useState(null);
  const [editCoverNote, setEditCoverNote] = useState("");
  const [editFile, setEditFile] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (userId) {
      fetchMyApplications();
    } else {
      setLoading(false);
      setError("User ID not found. Please log in again.");
    }
  }, [userId]);

  const fetchMyApplications = async () => {
    try {
      const res = await getCandidateApplications(userId);
      setApplications(res.data || []);
    } catch (err) {
      console.error(err);
      setError("Failed to load your applications.");
    } finally {
      setLoading(false);
    }
  };

  const openEditModal = (app) => {
    setEditingApp(app);
    setEditCoverNote(app.coverNote || "");
    setEditFile(null);
  };

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    setError("");
    try {
      const res = await updateApplication(editingApp.id, editFile, editCoverNote);
      setApplications((prev) =>
        prev.map((a) => (a.id === editingApp.id ? res.data : a))
      );
      setEditingApp(null);
      setMessage("Application updated successfully!");
    } catch (err) {
      console.error(err);
      setError("Failed to update application.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id, jobTitle) => {
    if (!window.confirm(`Withdraw application for "${jobTitle}"?`)) return;
    try {
      await deleteApplication(id);
      setApplications((prev) => prev.filter((a) => a.id !== id));
      setMessage("Application withdrawn successfully.");
    } catch (err) {
      console.error(err);
      setError("Failed to withdraw application.");
    }
  };

  return (
    <div className="app-page">
      <nav className="app-navbar">
        <Link to="/candprofile" className="app-brand">
          <div className="app-logo">SR</div>
          <span className="app-brand-text">SmartRecruit</span>
        </Link>
        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          <button
            className="btn-app-outline"
            onClick={() => navigate("/candprofile")}
          >
            ← Back to Jobs
          </button>
        </div>
      </nav>

      <header className="app-hero">
        <h1>My Job Applications</h1>
        <p>Track status, update cover note, or replace resume for @{username}</p>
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
          <p style={{ padding: "20px" }}>Loading your applications...</p>
        ) : applications.length === 0 ? (
          <div className="app-card" style={{ textAlign: "center", padding: "40px" }}>
            <h3>You haven't applied to any jobs yet</h3>
            <p style={{ color: "#64748b", marginBottom: "16px" }}>
              Browse open jobs on your dashboard and submit your first application.
            </p>
            <Link to="/candprofile" className="btn-app-primary">
              Explore Jobs
            </Link>
          </div>
        ) : (
          <div className="app-grid">
            {applications.map((app) => (
              <div key={app.id} className="app-card">
                <div className="app-card-top">
                  <div>
                    <h3 style={{ margin: "0 0 4px", fontSize: "19px" }}>
                      {app.job?.title || "Job"}
                    </h3>
                    <div className="app-meta">
                      <span>📍 {app.job?.location}</span>
                      <span>💼 {app.job?.experienceLevel}</span>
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

                {app.resumeUrl && (
                  <p style={{ fontSize: "13.5px", color: "#1d4ed8", margin: "6px 0" }}>
                    📄 Resume: <strong>{app.resumeUrl}</strong>
                  </p>
                )}

                {app.coverNote && (
                  <div className="app-note-box">
                    <strong>Cover Note:</strong> {app.coverNote}
                  </div>
                )}

    
<div className="app-actions">

  {/* POST - Generate AI Resume Analysis */}
  <button
    className="btn-app-primary"
    onClick={() =>
      navigate(`/resume-analysis/${app.id}`, {
        state: { mode: "analyze" }
      })
    }
    disabled={!app.resumeUrl}
  >
    🤖 Analyze Resume
  </button>

  {/* GET - View Existing Resume Analysis */}
  <button
    className="btn-app-success"
    onClick={() =>
      navigate(`/resume-analysis/${app.id}`, {
        state: { mode: "view" }
      })
    }
  >
    📊 View Analysis
  </button>

  <button
    className="btn-app-warn"
    onClick={() => openEditModal(app)}
  >
    ✏️ Edit Application
  </button>

  <button
    className="btn-app-danger"
    onClick={() => handleDelete(app.id, app.job?.title)}
  >
    🗑️ Withdraw
  </button>

</div>

              </div>
            ))}
          </div>
        )}
      </main>

      {/* EDIT APPLICATION MODAL */}
      {editingApp && (
        <div
          onClick={() => setEditingApp(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(15, 23, 42, 0.55)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: "20px",
            zIndex: 100,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#fff",
              borderRadius: "16px",
              padding: "26px",
              maxWidth: "500px",
              width: "100%",
            }}
          >
            <h3 style={{ marginTop: 0 }}>
              Edit Application — {editingApp.job?.title}
            </h3>
            <form onSubmit={handleUpdateSubmit} style={{ display: "grid", gap: "14px" }}>
              <div>
                <label style={{ fontWeight: 700, fontSize: "13.5px", display: "block", marginBottom: "6px" }}>
                  Update Cover Note
                </label>
                <textarea
                  rows="4"
                  value={editCoverNote}
                  onChange={(e) => setEditCoverNote(e.target.value)}
                  style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #cbd5e1", boxSizing: "border-box" }}
                />
              </div>

              <div>
                <label style={{ fontWeight: 700, fontSize: "13.5px", display: "block", marginBottom: "6px" }}>
                  Replace Resume PDF (Optional)
                </label>
                <input
                  type="file"
                  accept=".pdf"
                  onChange={(e) => setEditFile(e.target.files[0])}
                />
              </div>

              <div style={{ display: "flex", gap: "10px" }}>
                <button type="submit" disabled={saving} className="btn-app-primary">
                  {saving ? "Saving..." : "💾 Save Changes"}
                </button>
                <button
                  type="button"
                  className="btn-app-outline"
                  onClick={() => setEditingApp(null)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}