import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import * as CandidateServiceModule from "../../services/CandidateService";
import api from "../../services/api";
import {
  getAllJobs,
  getJobById,
  getJobsByRecruiter,
} from "../../services/JobService";
import { applyForJob } from "../../services/ApplicationService";
import "./CandidateProfile.css";

export default function CandidateProfile() {
  const navigate = useNavigate();
  const userId =
    localStorage.getItem("userId") ||
    JSON.parse(localStorage.getItem("user") || "{}").id;
  const storedUsername = localStorage.getItem("username") || "";

  // Profile Drawer State
  const [showProfile, setShowProfile] = useState(false);
  const [profile, setProfile] = useState(null);
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileError, setProfileError] = useState("");

  // Jobs State (All 3 Candidate GET Routes)
  const [allJobs, setAllJobs] = useState([]);
  const [displayedJobs, setDisplayedJobs] = useState([]);
  const [jobsLoading, setJobsLoading] = useState(true);
  const [jobsError, setJobsError] = useState("");

  // Search & Filters
  const [keyword, setKeyword] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [experienceFilter, setExperienceFilter] = useState("");
  const [selectedSkill, setSelectedSkill] = useState("");
  const [recruiterInput, setRecruiterInput] = useState("");
  const [activeRecruiterFilter, setActiveRecruiterFilter] = useState(null);

  // Single Job Modal (GET /jobs/{id})
  const [selectedJob, setSelectedJob] = useState(null);
  const [jobModalLoading, setJobModalLoading] = useState(false);

  // Apply Job Modal (POST /applications/apply/{jobId})
  const [applyJobTarget, setApplyJobTarget] = useState(null);
  const [resumeFile, setResumeFile] = useState(null);
  const [coverNote, setCoverNote] = useState("");
  const [applying, setApplying] = useState(false);

  useEffect(() => {
    fetchAllOpenJobs();
    fetchCandidateProfile();
  }, []);

  const fetchCandidateProfile = async () => {
    setProfileLoading(true);
    setProfileError("");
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

      setProfile(res.data);
    } catch (err) {
      console.error("Profile fetch error:", err);
      setProfileError(
        "Profile details not loaded yet. Click 'Update Profile' to fill your details."
      );
    } finally {
      setProfileLoading(false);
    }
  };

  const handleOpenProfile = () => {
    setShowProfile(true);
    fetchCandidateProfile();
  };

  // ROUTE 1: GET /api/jobs/all
  const fetchAllOpenJobs = async () => {
    setJobsLoading(true);
    setJobsError("");
    setActiveRecruiterFilter(null);
    setRecruiterInput("");
    try {
      const response = await getAllJobs();
      setAllJobs(response.data || []);
      setDisplayedJobs(response.data || []);
    } catch (err) {
      console.error(err);
      setJobsError(
        "Unable to load jobs. Ensure backend is running on port 8080."
      );
    } finally {
      setJobsLoading(false);
    }
  };

  // ROUTE 2: GET /api/jobs/{id}
  const handleViewJobDetails = async (jobId) => {
    setJobModalLoading(true);
    try {
      const response = await getJobById(jobId);
      setSelectedJob(response.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load job details.");
    } finally {
      setJobModalLoading(false);
    }
  };

  // ROUTE 3: GET /api/jobs/recruiter/{recruiterId}
  const handleFilterByRecruiter = async (recruiterId) => {
    if (!recruiterId) return;
    setJobsLoading(true);
    setJobsError("");
    try {
      const response = await getJobsByRecruiter(recruiterId);
      setDisplayedJobs(response.data || []);
      setActiveRecruiterFilter(recruiterId);
    } catch (err) {
      console.error(err);
      setJobsError(`Could not find jobs for Recruiter ID ${recruiterId}.`);
    } finally {
      setJobsLoading(false);
    }
  };

  const openApplyModal = (job) => {
    setApplyJobTarget(job);
    setResumeFile(null);
    setCoverNote("");
  };

  const handleApplySubmit = async (e) => {
    e.preventDefault();
    if (!userId) {
      alert("User ID missing. Please log in again.");
      return;
    }
    setApplying(true);
    try {
      await applyForJob(applyJobTarget.id, userId, resumeFile, coverNote);
      alert(`Applied to "${applyJobTarget.title}" successfully!`);
      setApplyJobTarget(null);
      navigate("/my-applications");
    } catch (err) {
      alert(
        err.response?.data?.message ||
          err.response?.data ||
          "Failed to apply (you may have already applied to this job)."
      );
      console.error(err);
    } finally {
      setApplying(false);
    }
  };

  const applySearchFilters = (e) => {
    if (e) e.preventDefault();
    const filtered = allJobs.filter((job) => {
      const matchKeyword =
        !keyword ||
        job.title?.toLowerCase().includes(keyword.toLowerCase()) ||
        job.requiredSkills?.toLowerCase().includes(keyword.toLowerCase()) ||
        job.description?.toLowerCase().includes(keyword.toLowerCase());

      const matchLocation =
        !locationFilter ||
        job.location?.toLowerCase().includes(locationFilter.toLowerCase());

      const matchExperience =
        !experienceFilter ||
        job.experienceLevel
          ?.toLowerCase()
          .includes(experienceFilter.toLowerCase());

      const matchSkill =
        !selectedSkill ||
        job.requiredSkills
          ?.toLowerCase()
          .includes(selectedSkill.toLowerCase());

      return matchKeyword && matchLocation && matchExperience && matchSkill;
    });

    setActiveRecruiterFilter(null);
    setDisplayedJobs(filtered);
  };

  const handleSkillChipClick = (skill) => {
    const nextSkill = selectedSkill === skill ? "" : skill;
    setSelectedSkill(nextSkill);
    const filtered = allJobs.filter((job) => {
      const matchSkill =
        !nextSkill ||
        job.requiredSkills?.toLowerCase().includes(nextSkill.toLowerCase());
      const matchKeyword =
        !keyword ||
        job.title?.toLowerCase().includes(keyword.toLowerCase()) ||
        job.requiredSkills?.toLowerCase().includes(keyword.toLowerCase());
      return matchSkill && matchKeyword;
    });
    setActiveRecruiterFilter(null);
    setDisplayedJobs(filtered);
  };

  const handleResetAll = () => {
    setKeyword("");
    setLocationFilter("");
    setExperienceFilter("");
    setSelectedSkill("");
    setRecruiterInput("");
    fetchAllOpenJobs();
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const topSkills = Array.from(
    new Set(
      allJobs
        .flatMap((j) => (j.requiredSkills ? j.requiredSkills.split(",") : []))
        .map((s) => s.trim())
        .filter(Boolean)
    )
  ).slice(0, 12);

  const username = storedUsername || profile?.user?.username || "Candidate";

  return (
    <div className="naukri-page">
      {/* TOP STICKY NAVBAR */}
      <nav className="naukri-navbar">
        <Link to="/candprofile" className="naukri-brand">
          <div className="brand-logo">SR</div>
          <span className="brand-text">SmartRecruit</span>
        </Link>

        <div className="nav-actions">
          <button
            type="button"
            className="nav-link-btn"
            style={{ background: "none", border: "none", cursor: "pointer" }}
            onClick={handleResetAll}
          >
            All Jobs
          </button>

          <Link to="/my-applications" className="nav-link-btn">
            My Applications
          </Link>

          <button className="my-profile-btn" onClick={handleOpenProfile}>
            <span>👤</span>
            <span>My Profile</span>
          </button>

          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </nav>

      {/* NAUKRI-STYLE COLORFUL HERO & SEARCH */}
      <header className="naukri-hero">
        <div className="hero-badge">✨ AI-Powered Smart Recruitment Portal</div>
        <h1 className="hero-title">Find your dream job now</h1>
        <p className="hero-subtitle">
          Welcome, <strong>@{username}</strong> — explore jobs matched to your skills
        </p>

        <form className="search-bar-wrapper" onSubmit={applySearchFilters}>
          <input
            type="text"
            className="search-input"
            placeholder="Skills, designations, or keywords..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
          <input
            type="text"
            className="search-input"
            placeholder="Location (e.g. Hyderabad, Remote)"
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
          />
          <input
            type="text"
            className="search-input"
            placeholder="Experience (e.g. 0-2, 3-5)"
            value={experienceFilter}
            onChange={(e) => setExperienceFilter(e.target.value)}
          />
          <button type="submit" className="search-btn">
            Search
          </button>
          <button type="button" className="reset-btn" onClick={handleResetAll}>
            Reset
          </button>
        </form>
      </header>

      {/* MAIN RESPONSIVE BODY */}
      <main className="naukri-main">
        {/* LEFT SIDEBAR: RECRUITER ROUTE + SKILL TAGS */}
        <aside>
          <div className="sidebar-card">
            <h3 className="sidebar-title">🏢 Jobs by Recruiter</h3>
            <form
              className="recruiter-filter-form"
              onSubmit={(e) => {
                e.preventDefault();
                handleFilterByRecruiter(recruiterInput);
              }}
            >
              <input
                type="number"
                className="search-input"
                placeholder="Enter Recruiter ID (e.g. 5)"
                value={recruiterInput}
                onChange={(e) => setRecruiterInput(e.target.value)}
                required
              />
              <button type="submit" className="btn-secondary">
                View Recruiter Jobs
              </button>
              <button
                type="button"
                className="btn-outline"
                onClick={handleResetAll}
              >
                Show All Open Jobs
              </button>
            </form>
          </div>

          {topSkills.length > 0 && (
            <div className="sidebar-card">
              <h3 className="sidebar-title">🔥 Top Skills</h3>
              <div className="skill-chip-cloud">
                {topSkills.map((skill) => (
                  <button
                    key={skill}
                    type="button"
                    className={`filter-chip ${
                      selectedSkill === skill ? "active" : ""
                    }`}
                    onClick={() => handleSkillChipClick(skill)}
                  >
                    {skill}
                  </button>
                ))}
              </div>
            </div>
          )}
        </aside>

        {/* RIGHT FEED: ALL JOBS LIST */}
        <section>
          <div className="feed-header">
            <span className="feed-count">
              {jobsLoading
                ? "Loading jobs..."
                : `Showing ${displayedJobs.length} Open Job${
                    displayedJobs.length === 1 ? "" : "s"
                  }`}
            </span>

            {activeRecruiterFilter && (
              <span className="active-filter-tag">
                Recruiter ID: #{activeRecruiterFilter}
                <button
                  onClick={handleResetAll}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    fontWeight: 700,
                    color: "#6d28d9",
                  }}
                >
                  ✕
                </button>
              </span>
            )}
          </div>

          {jobsError && (
            <div className="sidebar-card" style={{ color: "#dc2626" }}>
              {jobsError}
            </div>
          )}

          {!jobsLoading && displayedJobs.length === 0 ? (
            <div
              className="sidebar-card"
              style={{ textAlign: "center", padding: "40px" }}
            >
              <h3>No matching jobs found</h3>
              <p style={{ color: "#64748b" }}>
                Try clearing your filters or reload all open jobs.
              </p>
              <button className="btn-primary-sm" onClick={handleResetAll}>
                View All Jobs
              </button>
            </div>
          ) : (
            <div className="jobs-grid">
              {displayedJobs.map((job) => {
                const jobRecruiterId = job.postedBy?.id || job.recruiterId;
                const skills = job.requiredSkills
                  ? job.requiredSkills.split(",").map((s) => s.trim())
                  : [];

                return (
                  <article key={job.id} className="job-card">
                    <div className="job-card-top">
                      <h3
                        className="job-card-title"
                        onClick={() => handleViewJobDetails(job.id)}
                      >
                        {job.title}
                      </h3>
                      <span className="status-badge">
                        {job.status || "OPEN"}
                      </span>
                    </div>

                    <div className="job-meta">
                      <span>📍 {job.location || "Not specified"}</span>
                      <span>💼 {job.experienceLevel || "Any experience"}</span>
                      {job.postedBy?.username && (
                        <span>🏢 @{job.postedBy.username}</span>
                      )}
                      {job.createdAt && (
                        <span>
                          📅 {new Date(job.createdAt).toLocaleDateString()}
                        </span>
                      )}
                    </div>

                    <p className="job-desc">{job.description}</p>

                    <div className="skill-tags">
                      {skills.map((skill, idx) => (
                        <span key={idx} className="skill-pill">
                          {skill}
                        </span>
                      ))}
                    </div>

                    <div className="job-card-actions">
                      <button
                        className="btn-primary-sm"
                        style={{
                          background: "linear-gradient(135deg, #16a34a, #059669)",
                        }}
                        onClick={() => openApplyModal(job)}
                      >
                        🚀 Apply Now
                      </button>

                      <button
                        className="btn-primary-sm"
                        onClick={() => handleViewJobDetails(job.id)}
                      >
                        View Details
                      </button>

                      {jobRecruiterId && (
                        <button
                          className="btn-purple-sm"
                          onClick={() => handleFilterByRecruiter(jobRecruiterId)}
                        >
                          More from Recruiter #{jobRecruiterId}
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>

      {/* MY PROFILE SLIDE-OVER DRAWER */}
      {showProfile && (
        <div
          className="overlay-backdrop"
          onClick={() => setShowProfile(false)}
        >
          <div
            className="profile-drawer"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="profile-drawer-header">
              <button
                className="close-icon-btn"
                onClick={() => setShowProfile(false)}
              >
                ×
              </button>
              <div className="avatar-circle">
                {username.charAt(0).toUpperCase()}
              </div>
              <h2 style={{ margin: "0 0 4px" }}>@{username}</h2>
              <p style={{ margin: 0, opacity: 0.9, fontSize: "14px" }}>
                {profile?.title || "Candidate Profile"}
              </p>
            </div>

            <div className="profile-drawer-body">
              {profileLoading ? (
                <p>Loading your profile...</p>
              ) : profileError ? (
                <p style={{ color: "#dc2626" }}>{profileError}</p>
              ) : (
                <>
                  <div className="profile-info-box">
                    <div className="profile-info-label">Username</div>
                    <div className="profile-info-value">@{username}</div>
                  </div>

                  <div className="profile-info-box">
                    <div className="profile-info-label">Headline (Title)</div>
                    <div className="profile-info-value">
                      {profile?.title || "Not updated yet"}
                    </div>
                  </div>

                  <div className="profile-info-box">
                    <div className="profile-info-label">Phone</div>
                    <div className="profile-info-value">
                      {profile?.phone || "Not updated yet"}
                    </div>
                  </div>

                  <div className="profile-info-box">
                    <div className="profile-info-label">Total Experience</div>
                    <div className="profile-info-value">
                      {profile?.experienceYears !== null &&
                      profile?.experienceYears !== undefined
                        ? `${profile.experienceYears} year${
                            profile.experienceYears === 1 ? "" : "s"
                          }`
                        : "Not updated yet"}
                    </div>
                  </div>

                  <div className="profile-info-box">
                    <div className="profile-info-label">Skills</div>
                    <div className="profile-info-value">
                      {profile?.skills ? (
                        <div className="skill-tags" style={{ margin: "6px 0 0" }}>
                          {profile.skills.split(",").map((skill, idx) => (
                            <span key={idx} className="skill-pill">
                              {skill.trim()}
                            </span>
                          ))}
                        </div>
                      ) : (
                        "Not updated yet"
                      )}
                    </div>
                  </div>
                </>
              )}

              <button
                className="btn-primary-sm"
                style={{ padding: "12px", fontSize: "15px", marginTop: "8px" }}
                onClick={() => navigate("/update-profile")}
              >
                ✏️ Update Profile
              </button>
            </div>
          </div>
        </div>
      )}

      {/* JOB DETAILS MODAL (GET /api/jobs/{id}) */}
      {(selectedJob || jobModalLoading) && (
        <div
          className="overlay-backdrop overlay-center"
          onClick={() => setSelectedJob(null)}
        >
          <div className="job-modal" onClick={(e) => e.stopPropagation()}>
            {jobModalLoading ? (
              <p>Loading job details...</p>
            ) : (
              <>
                <button
                  onClick={() => setSelectedJob(null)}
                  style={{
                    position: "absolute",
                    top: "18px",
                    right: "18px",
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

                <span className="status-badge">
                  {selectedJob.status || "OPEN"}
                </span>
                <h2 style={{ margin: "10px 0 8px" }}>{selectedJob.title}</h2>

                <div className="job-meta">
                  <span>📍 {selectedJob.location}</span>
                  <span>💼 {selectedJob.experienceLevel}</span>
                  {selectedJob.postedBy?.username && (
                    <span>🏢 Posted by @{selectedJob.postedBy.username}</span>
                  )}
                  {selectedJob.createdAt && (
                    <span>
                      📅 {new Date(selectedJob.createdAt).toLocaleDateString()}
                    </span>
                  )}
                </div>

                <h4>Required Skills</h4>
                <div className="skill-tags">
                  {(selectedJob.requiredSkills || "")
                    .split(",")
                    .filter(Boolean)
                    .map((s, idx) => (
                      <span key={idx} className="skill-pill">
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

                <div
                  style={{
                    display: "flex",
                    gap: "10px",
                    marginTop: "20px",
                    flexWrap: "wrap",
                  }}
                >
                  <button
                    className="btn-primary-sm"
                    style={{
                      background: "linear-gradient(135deg, #16a34a, #059669)",
                    }}
                    onClick={() => {
                      const jobToApply = selectedJob;
                      setSelectedJob(null);
                      openApplyModal(jobToApply);
                    }}
                  >
                    🚀 Apply Now
                  </button>

                  {(selectedJob.postedBy?.id || selectedJob.recruiterId) && (
                    <button
                      className="btn-purple-sm"
                      onClick={() => {
                        const rId =
                          selectedJob.postedBy?.id || selectedJob.recruiterId;
                        setSelectedJob(null);
                        handleFilterByRecruiter(rId);
                      }}
                    >
                      View All Jobs from This Recruiter
                    </button>
                  )}
                  <button
                    className="btn-outline"
                    onClick={() => setSelectedJob(null)}
                  >
                    Close
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* APPLY JOB MODAL (POST /api/applications/apply/{jobId}) */}
      {applyJobTarget && (
        <div
          className="overlay-backdrop overlay-center"
          onClick={() => setApplyJobTarget(null)}
        >
          <div className="job-modal" onClick={(e) => e.stopPropagation()}>
            <h2 style={{ marginTop: 0 }}>Apply for {applyJobTarget.title}</h2>
            <p style={{ color: "#64748b", fontSize: "14px" }}>
              📍 {applyJobTarget.location} • 💼 {applyJobTarget.experienceLevel}
            </p>
            <form
              onSubmit={handleApplySubmit}
              style={{ display: "grid", gap: "14px", marginTop: "14px" }}
            >
              <div>
                <label
                  style={{
                    fontWeight: 700,
                    display: "block",
                    marginBottom: "6px",
                  }}
                >
                  Upload Resume (.pdf)
                </label>
                <input
                  type="file"
                  accept=".pdf"
                  onChange={(e) => setResumeFile(e.target.files[0])}
                />
              </div>

              <div>
                <label
                  style={{
                    fontWeight: 700,
                    display: "block",
                    marginBottom: "6px",
                  }}
                >
                  Cover Note (Optional)
                </label>
                <textarea
                  rows="4"
                  placeholder="Write a short note to the recruiter..."
                  value={coverNote}
                  onChange={(e) => setCoverNote(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "10px",
                    borderRadius: "8px",
                    border: "1px solid #cbd5e1",
                    boxSizing: "border-box",
                  }}
                />
              </div>

              <div style={{ display: "flex", gap: "10px" }}>
                <button
                  type="submit"
                  disabled={applying}
                  className="btn-primary-sm"
                  style={{
                    background: "linear-gradient(135deg, #16a34a, #059669)",
                  }}
                >
                  {applying ? "Submitting..." : "🚀 Submit Application"}
                </button>
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => setApplyJobTarget(null)}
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