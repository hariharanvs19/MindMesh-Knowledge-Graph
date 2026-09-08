import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import authService from "../services/authService";
import "./Register.css";

function Register() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [domainRole, setDomainRole] = useState(
    "KNOWLEDGE_ARCHITECT"
  );

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    setMessage("");
    setError("");
    setLoading(true);

    const registrationData = {
      username: username.trim(),
      email: email.trim(),
      password: password,
      role: domainRole
    };

    try {
      await authService.register(registrationData);

      setMessage("Registration successful!");

      setUsername("");
      setEmail("");
      setPassword("");
      setDomainRole("KNOWLEDGE_ARCHITECT");

      setTimeout(() => {
        navigate("/login");
      }, 1000);

    } catch (err) {
      console.error("Registration error:", err);

      const backendMessage =
        err?.response?.data?.message ||
        err?.response?.data ||
        "Registration failed. Please try again.";

      setError(
        typeof backendMessage === "string"
          ? backendMessage
          : "Registration failed. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">

      {/* ================= NAVBAR ================= */}

      <nav className="register-navbar">

        <Link to="/" className="register-logo">

          <div className="logo-box">
            M
          </div>

          <div className="logo-text">
            <span className="logo-name">
              MindMesh
            </span>

            <span className="logo-subtitle">
              KNOWLEDGEGRAPH
            </span>
          </div>

        </Link>

        <div className="register-nav-links">
          <a href="#features">Features</a>
          <a href="#platform">Platform</a>
          <a href="#about">About</a>
        </div>

        <div className="register-nav-actions">

          <Link
            to="/login"
            className="nav-signin"
          >
            Sign in
          </Link>

          <Link
            to="/register"
            className="nav-get-started"
          >
            Get started
          </Link>

        </div>

      </nav>


      {/* ================= HERO ================= */}

      <main className="register-hero">

        {/* LEFT CONTENT */}

        <section className="register-content">

          <div className="register-eyebrow">
            <span className="eyebrow-dot"></span>
            JOIN THE KNOWLEDGE NETWORK
          </div>

          <h1>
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


          {/* ================= FORM CARD ================= */}

          <div className="register-form-card">

            <div className="form-card-heading">
              <h2>
                Create your MindMesh
              </h2>

              <p>
                Start building your knowledge network today.
              </p>
            </div>


            {message && (
              <div className="success-message">
                <span>✓</span>
                {message}
              </div>
            )}


            {error && (
              <div className="error-message">
                <span>!</span>
                {error}
              </div>
            )}


            <form onSubmit={handleSubmit}>

              {/* USERNAME */}

              <div className="register-field">

                <label htmlFor="username">
                  Username
                </label>

                <input
                  id="username"
                  name="username"
                  type="text"
                  placeholder="MindMesh Username"
                  value={username}
                  onChange={(e) =>
                    setUsername(e.target.value)
                  }
                  required
                  autoComplete="username"
                />

              </div>


              {/* EMAIL */}

              <div className="register-field">

                <label htmlFor="email">
                  Email Address
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="MindMesh Email Address"
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                  required
                  autoComplete="email"
                />

              </div>


              {/* PASSWORD */}

              <div className="register-field">

                <label htmlFor="password">
                  Password
                </label>

                <input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="Enter Password"
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  required
                  autoComplete="new-password"
                />

              </div>


              {/* ROLE */}

              <div className="register-field">

                <label htmlFor="domainRole">
                  Domain Role
                </label>

                <select
                  id="domainRole"
                  name="domainRole"
                  value={domainRole}
                  onChange={(e) =>
                    setDomainRole(e.target.value)
                  }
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


              {/* BUTTON */}

              <button
                type="submit"
                className="create-account-button"
                disabled={loading}
              >

                {loading ? (
                  <>
                    <span className="button-spinner"></span>
                    Creating Account...
                  </>
                ) : (
                  <>
                    Create your MindMesh
                    <span>→</span>
                  </>
                )}

              </button>

            </form>


            <div className="already-account">

              <span>
                Already have an account?
              </span>

              <Link to="/login">
                Sign in
              </Link>

            </div>

          </div>

        </section>


        {/* ================= RIGHT GRAPH ================= */}

        <section className="register-visual">

          <div className="visual-glow"></div>

          {/* floating labels */}

          <div className="floating-label label-top">
            <span>✦</span>
            Intelligent
          </div>

          <div className="floating-label label-right">
            <span>◆</span>
            Knowledge connected
          </div>

          <div className="floating-label label-bottom">
            <span>✓</span>
            100% organized
          </div>


          {/* GRAPH WINDOW */}

          <div className="graph-window">

            <div className="window-header">

              <div className="window-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>

              <span>
                MindMesh KnowledgeGraph
              </span>

            </div>


            <div className="graph-area">

              {/* CONNECTION LINES */}

              <div className="graph-line line-1"></div>
              <div className="graph-line line-2"></div>
              <div className="graph-line line-3"></div>
              <div className="graph-line line-4"></div>
              <div className="graph-line line-5"></div>


              {/* NODE: AI */}

              <div className="graph-node node-ai">
                <strong>AI</strong>
                <small>Intelligence</small>
              </div>


              {/* NODE: DATA */}

              <div className="graph-node node-data">
                <strong>DATA</strong>
                <small>Information</small>
              </div>


              {/* NODE: IOT */}

              <div className="graph-node node-iot">
                <strong>IoT</strong>
                <small>Connected</small>
              </div>


              {/* NODE: RESEARCH */}

              <div className="graph-node node-research">
                <strong>RESEARCH</strong>
                <small>Knowledge</small>
              </div>


              {/* NODE: CONCEPT */}

              <div className="graph-node node-concept">
                <strong>CONCEPT</strong>
                <small>Relationship</small>
              </div>


              {/* CENTER NODE */}

              <div className="center-node">

                <div className="center-logo">
                  M
                </div>

                <strong>
                  MindMesh
                </strong>

                <small>
                  Knowledge
                </small>

              </div>

            </div>

          </div>


          {/* bottom text */}

          <div className="visual-caption">
            <span className="caption-dot"></span>
            CONNECT • ORGANIZE • DISCOVER
          </div>

        </section>

      </main>

    </div>
  );
}

export default Register;