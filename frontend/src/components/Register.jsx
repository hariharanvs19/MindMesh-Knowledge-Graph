// Register.jsx

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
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
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.username || !formData.email || !formData.password) {
      setError("Please fill in all required fields.");
      return;
    }

    try {
      setLoading(true);

      await authService.register(formData);

      navigate("/login");
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
    
      {/* Header */}
      <header className="register-header">
        <div className="brand">
          <div className="brand-icon">M</div>

          <div className="brand-text">
            <h2>MindMesh</h2>
            <span>KNOWLEDGEGRAPH</span>
          </div>
        </div>

        <div className="header-login">
          Already have an account?
          <button onClick={() => navigate("/login")}>
            Sign in
          </button>
        </div>
      </header>

      {/* Main */}
      <main className="register-main">

        {/* Left Form */}
        <section className="register-card">

          <div className="card-top-line"></div>

          <div className="welcome-icon">◇</div>

          <div className="form-heading">
            <span>GET STARTED</span>
            <h1>Create your MindMesh</h1>
            <p>
              Build your intelligent knowledge workspace.
            </p>
          </div>

          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            <div className="form-group">
              <label htmlFor="username">
                Username
              </label>

              <input
                id="username"
                name="username"
                type="text"
                placeholder="MindMesh Username"
                value={formData.username}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">
                Email Address
              </label>

              <input
                id="email"
                name="email"
                type="email"
                placeholder="Enter Email Address"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">
                Password
              </label>

              <input
                id="password"
                name="password"
                type="password"
                placeholder="Enter Password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="role">
                Domain Role
              </label>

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

            <button
              className="create-account-btn"
              type="submit"
              disabled={loading}
            >
              {loading
                ? "Creating account..."
                : "Create your MindMesh  →"}
            </button>

          </form>

          <div className="secure-line">
            <span></span>
            SECURE KNOWLEDGE ACCESS
            <span></span>
          </div>

          <p className="signin-text">
            Already part of MindMesh?
            <button onClick={() => navigate("/login")}>
              Sign in to your account
            </button>
          </p>

          <div className="protected-text">
            <span>◆</span>
            Protected access to your KnowledgeGraph workspace.
          </div>

        </section>

        {/* Right Content */}
        <section className="register-content">

          <div className="content-badge">
            <span>●</span>
            YOUR KNOWLEDGE. CONNECTED.
          </div>

          <h1>
            Think.
            <strong>Connect.</strong>
            Discover.
          </h1>

          <p className="content-description">
            MindMesh transforms scattered information into
            an intelligent network of connected knowledge.
          </p>

          {/* Knowledge Illustration */}
          <div className="knowledge-visual">

            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>
            <div className="orbit orbit-three"></div>

            <div className="connection connection-one"></div>
            <div className="connection connection-two"></div>
            <div className="connection connection-three"></div>
            <div className="connection connection-four"></div>

            <div className="knowledge-center">
              <div className="center-icon">M</div>
              <h3>MindMesh</h3>
              <span>KnowledgeGraph</span>
            </div>

            <div className="knowledge-node node-ai">
              <div>AI</div>
              <span>Intelligence</span>
            </div>

            <div className="knowledge-node node-concept">
              <div>◇</div>
              <span>Concepts</span>
            </div>

            <div className="knowledge-node node-research">
              <div>◆</div>
              <span>Research</span>
            </div>

            <div className="knowledge-node node-collaboration">
              <div>+</div>
              <span>Collaboration</span>
            </div>

          </div>

          <div className="feature-row">

            <div className="feature-box">
              <span>✓</span>
              Intelligent knowledge mapping
            </div>

            <div className="feature-box">
              <span>✓</span>
              Collaborative research workspace
            </div>

            <div className="feature-box">
              <span>✓</span>
              Secure role-based access
            </div>

          </div>

        </section>

      </main>
    </div>
  );
};

export default Register;