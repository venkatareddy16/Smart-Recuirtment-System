import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { createJob } from "../../services/JobService";
import "./RecruiterPages.css";

export default function PostJob() {
  const navigate = useNavigate();

  const recruiterId =
    localStorage.getItem("userId") ||
    JSON.parse(localStorage.getItem("user") || "{}").id;
  const username = localStorage.getItem("username") || "Recruiter";

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    requiredSkills: "",
    location: "",
    experienceLevel: "",
    recruiterId: recruiterId || "",
  });

  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const payload = {
        ...formData,
        recruiterId: Number(formData.recruiterId || recruiterId),
      };

      await createJob(payload);
      alert("Job posted successfully!");
      navigate("/recruiter/jobs");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to post job. Make sure you are logged in as a RECRUITER."
      );
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const previewSkills = formData.requiredSkills
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  return (
    <div className="recruiter-page">
      <nav className="recruiter-navbar">
        <Link to="/recruiter/jobs" className="recruiter-brand">
          <div className="recruiter-logo">SR</div>
          <span className="recruiter-brand-text">SmartRecruit Hire</span>
        </Link>
        <div className="recruiter-nav-actions">
          <span className="recruiter-user-pill">🏢 @{username}</span>
          <Link to="/recruiter/jobs" className="btn-view">
            ← My Jobs
          </Link>
        </div>
      </nav>

      <header className="recruiter-hero" style={{ textAlign: "center" }}>
        <h1>Post a New Job Opening</h1>
        <p>Reach qualified candidates matched by AI</p>
      </header>

      <div className="job-form-card">
        {error && (
          <div
            style={{
              background: "#fee2e2",
              color: "#b91c1c",
              padding: "12px",
              borderRadius: "10px",
              marginBottom: "16px",
              fontWeight: 600,
            }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="job-form-grid">
            <div className="job-form-group full">
              <label className="job-form-label">Job Title</label>
              <input
                type="text"
                name="title"
                className="job-form-input"
                placeholder="e.g. Senior Java Full Stack Developer"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="job-form-group">
              <label className="job-form-label">Location</label>
              <input
                type="text"
                name="location"
                className="job-form-input"
                placeholder="e.g. Hyderabad / Remote"
                value={formData.location}
                onChange={handleChange}
                required
              />
            </div>

            <div className="job-form-group">
              <label className="job-form-label">Experience Level</label>
              <input
                type="text"
                name="experienceLevel"
                className="job-form-input"
                placeholder="e.g. 2-4 years"
                value={formData.experienceLevel}
                onChange={handleChange}
                required
              />
            </div>

            <div className="job-form-group full">
              <label className="job-form-label">
                Required Skills (comma-separated)
              </label>
              <input
                type="text"
                name="requiredSkills"
                className="job-form-input"
                placeholder="e.g. Java, Spring Boot, MySQL, React"
                value={formData.requiredSkills}
                onChange={handleChange}
                required
              />
              {previewSkills.length > 0 && (
                <div className="recruiter-skills" style={{ marginTop: "6px" }}>
                  {previewSkills.map((s, idx) => (
                    <span key={idx} className="recruiter-skill-tag">
                      {s}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="job-form-group full">
              <label className="job-form-label">Job Description</label>
              <textarea
                name="description"
                rows="5"
                className="job-form-input"
                placeholder="Describe roles, responsibilities, and expectations..."
                value={formData.description}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div style={{ display: "flex", gap: "12px", marginTop: "22px", flexWrap: "wrap" }}>
            <button
              type="submit"
              disabled={submitting}
              className="job-submit-btn"
            >
              {submitting ? "Publishing..." : "🚀 Publish Job"}
            </button>
            <button
              type="button"
              onClick={() => navigate("/recruiter/jobs")}
              className="job-cancel-btn"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}