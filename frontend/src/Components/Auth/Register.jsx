
import React, { useState } from "react";
import AuthService from "../../services/AuthService";
import { useNavigate, Link } from "react-router-dom";
import "./Register.css";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    username: "",
    password: "",
    role: "CANDIDATE",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      await AuthService.register(formData);

      setSuccess("Registration successful! Redirecting to login...");

      setTimeout(() => {
        navigate("/login");
      }, 1200);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.response?.data ||
        "Registration failed. Try a different username."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <div className="register-wrapper">

        {/* Left Banner */}
        <div className="register-banner">
          <div className="register-brand-row">
            <div className="register-brand-icon">SR</div>
            <span className="register-brand-name">SmartRecruit</span>
          </div>

          <h2>Create your free SmartRecruit account</h2>

          <p>
            Choose whether you're looking for your next career move or hiring
            skilled developers.
          </p>

          <ul className="register-perks">
            <li>🎯 Personalized job discovery dashboard</li>
            <li>📄 Smart candidate profile showcase</li>
            <li>⚡ Instant job posting for recruiters</li>
          </ul>
        </div>

        {/* Right Form */}
        <div className="register-form-panel">
          <h1 className="register-title">Get Started ✨</h1>

          <p className="register-subtitle">
            Register with your details and choose your role
          </p>

          {error && <div className="register-error">{error}</div>}
          {success && <div className="register-success">{success}</div>}

          <form onSubmit={handleSubmit}>

            {/* Full Name */}
            <div className="register-field">
              <label className="register-label">Full Name</label>
              <input
                type="text"
                name="fullName"
                className="register-input"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
              />
            </div>

            {/* Username */}
            <div className="register-field">
              <label className="register-label">Username</label>
              <input
                type="text"
                name="username"
                className="register-input"
                value={formData.username}
                onChange={handleChange}
                placeholder="Choose a username"
                required
              />
            </div>

            {/* Password */}
            <div className="register-field">
              <label className="register-label">Password</label>
              <input
                type="password"
                name="password"
                className="register-input"
                value={formData.password}
                onChange={handleChange}
                placeholder="Create a strong password"
                required
              />
            </div>

            {/* Role */}
            <div className="register-field">
              <label className="register-label">
                I am registering as:
              </label>

              <div className="role-selector">
                <button
                  type="button"
                  className={`role-option ${
                    formData.role === "CANDIDATE" ? "selected" : ""
                  }`}
                  onClick={() =>
                    setFormData({ ...formData, role: "CANDIDATE" })
                  }
                >
                  👩‍💻 Candidate
                </button>

                <button
                  type="button"
                  className={`role-option ${
                    formData.role === "RECRUITER" ? "selected" : ""
                  }`}
                  onClick={() =>
                    setFormData({ ...formData, role: "RECRUITER" })
                  }
                >
                  🏢 Recruiter
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="register-btn"
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>

          </form>

          <p className="register-footer-link">
            Already have an account? <Link to="/login">Login here</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
