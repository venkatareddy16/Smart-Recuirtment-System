import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getAllJobs } from "../services/JobService";
import "./Home.css";

export default function Home() {
  const navigate = useNavigate();
  const [recentJobs, setRecentJobs] = useState([]);

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role") || "";

  useEffect(() => {
    const fetchLatestJobs = async () => {
      try {
        const res = await getAllJobs();
        setRecentJobs((res.data || []).slice(0, 3));
      } catch (err) {
        // Silently ignore if backend is not started yet
      }
    };
    fetchLatestJobs();
  }, []);

  const handleDashboardRedirect = () => {
    if (String(role).toUpperCase().includes("RECRUITER")) {
      navigate("/recruiter/jobs");
    } else {
      navigate("/candprofile");
    }
  };

  return (
    <div className="home-page">
      {/* NAVBAR */}
      <nav className="home-navbar">
        <Link to="/" className="home-brand">
          <div className="home-logo">SR</div>
          <span className="home-brand-text">SmartRecruit</span>
        </Link>

        <div className="home-nav-links">
          {token ? (
            <button onClick={handleDashboardRedirect} className="nav-btn-fill" style={{ border: "none", cursor: "pointer" }}>
              Go to Dashboard →
            </button>
          ) : (
            <>
              <Link to="/login" className="nav-btn-outline">
                Login
              </Link>
              <Link to="/register" className="nav-btn-fill">
                Register Free
              </Link>
            </>
          )}
        </div>
      </nav>

      {/* HERO BANNER */}
      <header className="home-hero">
        <div className="home-hero-badge">
          🚀 AI-Powered Smart Recruitment & Talent Portal
        </div>
        <h1>Find Your Dream Job or Hire Top Talent Smarter</h1>
        <p>
          Explore verified tech openings, showcase your skills, and connect
          candidates with recruiters on one intelligent platform.
        </p>

        <div className="home-hero-actions">
          <button
            className="hero-cta-primary"
            onClick={() => navigate(token ? "/candprofile" : "/register")}
          >
            🔍 Explore Open Jobs
          </button>
          <button
            className="hero-cta-secondary"
            onClick={() => navigate(token ? "/recruiter/jobs" : "/login")}
          >
            🏢 Recruiter Portal
          </button>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="home-container">
        {/* Dual Role Cards */}
        <section className="role-cards-grid">
          <div className="role-card candidate">
            <div>
              <h3>👩‍💻 For Job Seekers (Candidates)</h3>
              <p>
                Create your profile with headline, experience, and skills.
                Search open jobs, filter by recruiter, and view job details in
                one Naukri-style dashboard.
              </p>
            </div>
            <div>
              <Link to="/register" className="nav-btn-fill">
                Join as Candidate
              </Link>
            </div>
          </div>

          <div className="role-card recruiter">
            <div>
              <h3>🏢 For Hiring Teams (Recruiters)</h3>
              <p>
                Post new job openings, manage active listings, update job
                requirements anytime, and discover top matched talent.
              </p>
            </div>
            <div>
              <Link to="/register" className="nav-btn-outline">
                Join as Recruiter
              </Link>
            </div>
          </div>
        </section>

        {/* Latest Open Jobs Preview */}
        {recentJobs.length > 0 && (
          <section>
            <div className="section-heading">
              <h2>🔥 Latest Open Jobs</h2>
              <button
                onClick={() => navigate(token ? "/candprofile" : "/login")}
                className="nav-btn-outline"
                style={{ background: "#fff", cursor: "pointer" }}
              >
                View All Jobs →
              </button>
            </div>

            <div className="home-jobs-grid">
              {recentJobs.map((job) => (
                <div key={job.id} className="home-job-card">
                  <h4>{job.title}</h4>
                  <div className="home-job-meta">
                    📍 {job.location} &nbsp;|&nbsp; 💼 {job.experienceLevel}
                  </div>
                  <div className="home-skill-row">
                    {(job.requiredSkills || "")
                      .split(",")
                      .filter(Boolean)
                      .slice(0, 4)
                      .map((skill, idx) => (
                        <span key={idx} className="home-skill-pill">
                          {skill.trim()}
                        </span>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Platform Highlights */}
        <section>
          <div className="section-heading">
            <h2>✨ Why SmartRecruit?</h2>
          </div>
          <div className="features-grid">
            <div className="feature-box">
              <div className="feature-icon">📄</div>
              <h4>Smart Resume Analysis</h4>
              <p>Extract skills and experience automatically from resumes.</p>
            </div>
            <div className="feature-box">
              <div className="feature-icon">🎯</div>
              <h4>AI Job Matching</h4>
              <p>Instant match scores comparing skills against job roles.</p>
            </div>
            <div className="feature-box">
              <div className="feature-icon">⚡</div>
              <h4>Fast Job Filtering</h4>
              <p>Filter jobs by skills, location, experience, or recruiter.</p>
            </div>
            <div className="feature-box">
              <div className="feature-icon">🔒</div>
              <h4>Role-Based Security</h4>
              <p>Protected JWT dashboards for Candidates and Recruiters.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="home-footer">
        © {new Date().getFullYear()} SmartRecruit • AI-Powered Smart Recruitment
        System
      </footer>
    </div>
  );
}