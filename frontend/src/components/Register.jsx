import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import authService from "../services/authService";
import "./Register.css";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    role: "KNOWLEDGE_ARCHITECT",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!formData.username.trim()) {
      setError("Please enter your username.");
      return;
    }

    if (!formData.email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    if (!formData.password) {
      setError("Please enter your password.");
      return;
    }

    setLoading(true);

    try {
      await authService.register({
        username: formData.username.trim(),
        email: formData.email.trim(),
        password: formData.password,
        role: formData.role,
      });

      setSuccess("Registration successful! Redirecting to login...");

      setTimeout(() => {
        navigate("/login");
      }, 1200);
    } catch (err) {
      console.error("Registration error:", err);

      const message =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        err?.message ||
        "Registration failed. Please try again.";

      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">

      {/* ================= BACKGROUND DECORATION ================= */}

      <div className="register-orb register-orb-one"></div>
      <div className="register-orb register-orb-two"></div>
      <div className="register-orb register-orb-three"></div>

      <div className="register-floating-node node-one">
        <span>AI</span>
      </div>

      <div className="register-floating-node node-two">
        <span>DATA</span>
      </div>

      <div className="register-floating-node node-three">
        <span>RESEARCH</span>
      </div>

      <div className="register-floating-node node-four">
        <span>IoT</span>
      </div>

      {/* ================= NAVBAR ================= */}

      <header className="register-navbar">

        <Link to="/" className="register-brand">

          <div className="register-brand-logo">
            M
          </div>

          <div className="register-brand-text">
            <div className="register-brand-name">
              MindMesh
            </div>

            <div className="register-brand-subtitle">
              KNOWLEDGEGRAPH
            </div>
          </div>

        </Link>

        <nav className="register-nav-links">

          <a href="#features">
            Features
          </a>

          <a href="#platform">
            Platform
          </a>

          <a href="#about">
            About
          </a>

        </nav>

        <div className="register-nav-actions">

          <Link
            to="/login"
            className="register-signin"
          >
            Sign in
          </Link>

          <Link
            to="/register"
            className="register-nav-button"
          >
            Get started
          </Link>

        </div>

      </header>

      {/* ================= MAIN CONTENT ================= */}

      <main className="register-main">

        {/* ================= LEFT SECTION ================= */}

        <section className="register-intro">

          <div className="register-eyebrow">

            <span className="eyebrow-dot"></span>

            JOIN THE KNOWLEDGE NETWORK

          </div>

          <h1 className="register-heading">

            Build your
            <span> knowledge.</span>

            <br />

            Connect ideas.

            <br />

            Discover more.

          </h1>

          <p className="register-description">

            Create your MindMesh account and transform
            scattered information into connected knowledge.
            Build meaningful relationships between ideas,
            concepts and data.

          </p>

          <div className="register-benefits">

            <div className="benefit-item">

              <div className="benefit-icon">
                ✦
              </div>

              <div>
                <strong>
                  Connect knowledge
                </strong>

                <span>
                  Link ideas and concepts together.
                </span>
              </div>

            </div>

            <div className="benefit-item">

              <div className="benefit-icon">
                ◈
              </div>

              <div>
                <strong>
                  Organize information
                </strong>

                <span>
                  Build structured knowledge graphs.
                </span>
              </div>

            </div>

            <div className="benefit-item">

              <div className="benefit-icon">
                ◎
              </div>

              <div>
                <strong>
                  Discover relationships
                </strong>

                <span>
                  Explore meaningful connections.
                </span>
              </div>

            </div>

          </div>

        </section>

        {/* ================= REGISTER CARD ================= */}

        <section className="register-card-wrapper">

          <div className="register-card">

            <div className="register-card-header">

              <div className="register-card-eyebrow">
                CREATE ACCOUNT
              </div>

              <h2>
                Join MindMesh
              </h2>

              <p>
                Start building your knowledge network today.
              </p>

            </div>

            <form
              className="register-form"
              onSubmit={handleSubmit}
            >

              {/* USERNAME */}

              <div className="register-field">

                <label htmlFor="username">
                  Username
                </label>

                <div className="register-input-wrapper">

                  <span className="register-input-icon">
                    ◯
                  </span>

                  <input
                    id="username"
                    name="username"
                    type="text"
                    placeholder="Username"
                    value={formData.username}
                    onChange={handleChange}
                    autoComplete="username"
                    required
                  />

                </div>

                <small>
                  Choose a unique username
                </small>

              </div>

              {/* EMAIL */}

              <div className="register-field">

                <label htmlFor="email">
                  Email Address
                </label>

                <div className="register-input-wrapper">

                  <span className="register-input-icon">
                    @
                  </span>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    required
                  />

                </div>

                <small>
                  Enter your email address
                </small>

              </div>

              {/* PASSWORD */}

              <div className="register-field">

                <label htmlFor="password">
                  Password
                </label>

                <div className="register-input-wrapper">

                  <span className="register-input-icon">
                    ◆
                  </span>

                  <input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="Enter Password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="new-password"
                    required
                  />

                </div>

                <small>
                  Create a secure password
                </small>

              </div>

              {/* DOMAIN ROLE */}

              <div className="register-field">

                <label htmlFor="role">
                  Domain Role
                </label>

                <div className="register-input-wrapper">

                  <span className="register-input-icon">
                    ◇
                  </span>

                  <select
                    id="role"
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    required
                  >

                    <option value="KNOWLEDGE_ARCHITECT">
                      Knowledge Architect
                    </option>

                    <option value="RESEARCH_STRATEGIST">
                      Research Strategist
                    </option>

                    <option value="VIEW_ANALYST">
                      View Analyst
                    </option>

                    <option value="ADMIN">
                      Admin
                    </option>

                  </select>

                </div>

                <small>
                  Select your MindMesh domain role
                </small>

              </div>

              {/* ERROR */}

              {error && (
                <div
                  className="error-message"
                  role="alert"
                >
                  {error}
                </div>
              )}

              {/* SUCCESS */}

              {success && (
                <div
                  className="success-message"
                  role="status"
                >
                  {success}
                </div>
              )}

              {/* SUBMIT */}

              <button
                type="submit"
                className="register-submit"
                disabled={loading}
              >

                {loading ? (
                  <>
                    <span className="button-spinner"></span>
                    Creating account...
                  </>
                ) : (
                  <>
                    Create your MindMesh
                    <span className="button-arrow">
                      →
                    </span>
                  </>
                )}

              </button>

            </form>

            <div className="register-login-link">

              Already have an account?

              <Link to="/login">
                Sign in
              </Link>

            </div>

            <div className="register-security">

              <span>✓</span>

              Your account is protected with secure authentication.

            </div>

          </div>

        </section>

        {/* ================= KNOWLEDGE GRAPH VISUAL ================= */}

        <section className="register-visual">

          <div className="visual-glow"></div>

          <div className="knowledge-network">

            {/* CONNECTION LINES */}

            <div className="network-line line-top"></div>
            <div className="network-line line-right"></div>
            <div className="network-line line-bottom"></div>
            <div className="network-line line-left"></div>
            <div className="network-line line-diagonal-one"></div>
            <div className="network-line line-diagonal-two"></div>

            {/* CENTER */}

            <div className="network-center">

              <div className="network-logo">
                M
              </div>

              <strong>
                MindMesh
              </strong>

              <span>
                Knowledge
              </span>

            </div>

            {/* AI */}

            <div className="network-node network-ai">

              <strong>
                AI
              </strong>

              <span>
                Intelligence
              </span>

            </div>

            {/* DATA */}

            <div className="network-node network-data">

              <strong>
                DATA
              </strong>

              <span>
                Information
              </span>

            </div>

            {/* RESEARCH */}

            <div className="network-node network-research">

              <strong>
                RESEARCH
              </strong>

              <span>
                Knowledge
              </span>

            </div>

            {/* IoT */}

            <div className="network-node network-iot">

              <strong>
                IoT
              </strong>

              <span>
                Connected
              </span>

            </div>

            {/* CONCEPT */}

            <div className="network-node network-concept">

              <strong>
                CONCEPT
              </strong>

              <span>
                Relationship
              </span>

            </div>

            {/* CONNECTED */}

            <div className="network-node network-connected">

              <strong>
                ◆ Connected
              </strong>

            </div>

          </div>

          <div className="visual-caption">

            <span>•</span>
            CONNECT
            <span>•</span>
            ORGANIZE
            <span>•</span>
            DISCOVER

          </div>

        </section>

      </main>

    </div>
  );
};

export default Register;