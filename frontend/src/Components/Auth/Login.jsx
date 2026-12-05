import React, { useState } from "react";
import AuthService from "../../services/AuthService";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";

const Login = () => {
  const navigate = useNavigate();

  const [credentials, setCredentials] = useState({
    username: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await AuthService.login(credentials);

      // 1. Save JWT token
      const token =
        response.data.token || response.data.jwt || response.data.accessToken;
      if (token) {
        AuthService.saveToken(token);
      }

      // 2. Save userId
      const userId = response.data.userId || response.data.id;
      if (userId) {
        localStorage.setItem("userId", userId);
      }

      // 3. Extract username & role (with JWT payload fallback)
      let username = response.data.username || credentials.username;
      let role = response.data.role || "";

      if (
        !role &&
        Array.isArray(response.data.roles) &&
        response.data.roles.length > 0
      ) {
        role =
          typeof response.data.roles[0] === "string"
            ? response.data.roles[0]
            : response.data.roles[0]?.authority || "";
      }

      if (token) {
        try {
          const payload = JSON.parse(atob(token.split(".")[1]));
          if (!username && payload.sub) username = payload.sub;
          if (!role) {
            role =
              payload.role ||
              payload.roles?.[0] ||
              payload.authorities?.[0] ||
              "";
          }
        } catch (err) {
          console.error("Could not decode JWT payload:", err);
        }
      }

      if (username) localStorage.setItem("username", username);
      if (role) localStorage.setItem("role", role);

      alert("Login successful!");

      // 4. Redirect based on role
      if (String(role).toUpperCase().includes("RECRUITER")) {
        navigate("/recruiter/jobs");
      } else {
        navigate("/candprofile");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data ||
          "Login failed. Check your username and password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-wrapper">
        {/* Left Naukri-style Feature Banner */}
        <div className="login-banner">
          <div className="login-brand-row">
            <div className="login-brand-icon">SR</div>
            <span className="login-brand-name">SmartRecruit</span>
          </div>
          <h2>Build your career or hire top talent faster</h2>
          <p>
            AI-powered recruitment portal connecting skilled candidates with
            verified recruiters.
          </p>
          <ul className="login-perks">
            <li>✅ Explore open jobs with instant skill filtering</li>
            <li>✅ Manage candidate profile & headline effortlessly</li>
            <li>✅ Recruiter dashboard to post, edit & track jobs</li>
          </ul>
        </div>

        {/* Right Login Form */}
        <div className="login-form-panel">
          <h1 className="login-title">Welcome back 👋</h1>
          <p className="login-subtitle">
            Sign in with your username to continue
          </p>

          {error && <div className="login-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="login-field">
              <label className="login-label">Username</label>
              <input
                type="text"
                name="username"
                className="login-input"
                value={credentials.username}
                onChange={handleChange}
                placeholder="Enter your username"
                required
              />
            </div>

            <div className="login-field">
              <label className="login-label">Password</label>
              <input
                type="password"
                name="password"
                className="login-input"
                value={credentials.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
              />
            </div>

            <button type="submit" disabled={loading} className="login-btn">
              {loading ? "Logging in..." : "Login to SmartRecruit"}
            </button>
          </form>

          <p className="login-footer-link">
            New to SmartRecruit? <Link to="/register">Create an account</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;