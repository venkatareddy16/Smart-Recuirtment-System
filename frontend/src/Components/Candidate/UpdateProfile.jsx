import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import * as CandidateServiceModule from "../../services/CandidateService";
import api from "../../services/api";
import "./UpdateProfile.css";

export default function UpdateProfile() {
  const navigate = useNavigate();

  const userId =
    localStorage.getItem("userId") ||
    JSON.parse(localStorage.getItem("user") || "{}").id;
  const username = localStorage.getItem("username") || "Candidate";

  const [formData, setFormData] = useState({
    title: "",
    phone: "",
    experienceYears: "",
    skills: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    loadCurrentProfile();
  }, []);

  const loadCurrentProfile = async () => {
    setLoading(true);
    try {
      const service = CandidateServiceModule.default || CandidateServiceModule;
      let res;

      if (typeof service.getProfile === "function") {
        res = await service.getProfile(userId);
      } else if (typeof service.getCandidateProfile === "function") {
        res = await service.getCandidateProfile(userId);
      } else if (typeof service.getCandidateById === "function") {
        res = await service.getCandidateById(userId);
      } else {
        res = await api.get("/candidates/profile");
      }

      const data = res.data || {};
      setFormData({
        title: data.title || "",
        phone: data.phone || "",
        experienceYears:
          data.experienceYears !== null && data.experienceYears !== undefined
            ? String(data.experienceYears)
            : "",
        skills: data.skills || "",
      });
    } catch (err) {
      console.error("Failed to pre-fill profile:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSuccessMsg("");
    setErrorMsg("");

    try {
      const service = CandidateServiceModule.default || CandidateServiceModule;
      const payload = {
        phone: formData.phone,
        title: formData.title,
        experienceYears:
          formData.experienceYears === ""
            ? 0
            : Number(formData.experienceYears),
        skills: formData.skills,
      };

      if (typeof service.updateProfile === "function") {
        await service.updateProfile(payload, userId);
      } else if (typeof service.updateCandidateProfile === "function") {
        await service.updateCandidateProfile(userId, payload);
      } else {
        await api.put("/candidates/update", payload);
      }

      setSuccessMsg("Profile updated successfully! Redirecting...");
      setTimeout(() => {
        navigate("/candprofile");
      }, 1200);
    } catch (err) {
      console.error("Update error:", err);
      setErrorMsg(
        err.response?.data?.message ||
          "Failed to update profile. Check your backend endpoint."
      );
    } finally {
      setSaving(false);
    }
  };

  const parsedSkills = formData.skills
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  return (
    <div className="update-profile-page">
      {/* HERO BANNER */}
      <header className="update-hero">
        <div className="update-hero-user">👤 @{username}</div>
        <h1>Update Your Profile</h1>
        <p>Keep your headline, experience, and skills up to date</p>
      </header>

      {/* FORM CARD */}
      <div className="update-card">
        <div className="update-top-bar">
          <button
            type="button"
            className="back-btn"
            onClick={() => navigate("/candprofile")}
          >
            ← Back to Job Dashboard
          </button>
          <span style={{ fontSize: "13px", color: "#64748b", fontWeight: 600 }}>
            Username: @{username}
          </span>
        </div>

        {successMsg && <div className="alert-success">✅ {successMsg}</div>}
        {errorMsg && <div className="alert-error">❌ {errorMsg}</div>}

        {loading ? (
          <p style={{ textAlign: "center", padding: "30px" }}>
            Loading your profile data...
          </p>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-group full-width">
                <label className="form-label">Professional Headline (Title)</label>
                <input
                  type="text"
                  name="title"
                  className="form-control"
                  placeholder="e.g. Full Stack Java Developer"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input
                  type="text"
                  name="phone"
                  className="form-control"
                  placeholder="e.g. 9876543210"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Experience (Years)</label>
                <input
                  type="number"
                  name="experienceYears"
                  min="0"
                  max="50"
                  className="form-control"
                  placeholder="e.g. 2"
                  value={formData.experienceYears}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group full-width">
                <label className="form-label">
                  Skills (comma-separated)
                </label>
                <textarea
                  name="skills"
                  rows="3"
                  className="form-control"
                  placeholder="e.g. Java, Spring Boot, MySQL, React"
                  value={formData.skills}
                  onChange={handleChange}
                  required
                />
                {parsedSkills.length > 0 && (
                  <div className="skills-preview">
                    {parsedSkills.map((skill, idx) => (
                      <span key={idx} className="skill-tag-preview">
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="update-actions">
              <button
                type="submit"
                className="save-profile-btn"
                disabled={saving}
              >
                {saving ? "Saving Changes..." : "💾 Save Profile"}
              </button>
              <button
                type="button"
                className="cancel-profile-btn"
                onClick={() => navigate("/candprofile")}
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}