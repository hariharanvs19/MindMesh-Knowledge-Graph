import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import authService from "../services/authService";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    domainRole: "KNOWLEDGE_ARCHITECT",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setSuccess("");
    setLoading(true);

    try {
      await authService.register(formData);

      setSuccess("Account created successfully!");

      setTimeout(() => {
        navigate("/login");
      }, 1200);

    } catch (err) {
      setError(
        err?.response?.data?.message ||
        err?.response?.data ||
        "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mm-auth-page">

      {/* =========================================
          BACKGROUND
      ========================================= */}

      <div className="mm-auth-background">
        <div className="mm-auth-glow glow-a"></div>
        <div className="mm-auth-glow glow-b"></div>
        <div className="mm-auth-grid"></div>
      </div>


      {/* =========================================
          TOP BRAND
      ========================================= */}

      <header className="mm-auth-navbar">

        <Link to="/" className="mm-brand">

          <div className="mm-logo">
            M
          </div>

          <div className="mm-brand-text">
            <strong>MindMesh</strong>
            <span>KNOWLEDGEGRAPH</span>
          </div>

        </Link>

        <div className="mm-auth-nav-text">

          Already have an account?

          <Link to="/login">
            Sign in
          </Link>

        </div>

      </header>


      {/* =========================================
          REGISTER CONTENT
      ========================================= */}

      <main className="mm-register-wrapper">


        {/* =====================================
            LEFT INFORMATION PANEL
        ===================================== */}

        <section className="mm-register-intro">

          <div className="mm-intro-badge">
            <span></span>
            JOIN THE KNOWLEDGE NETWORK
          </div>


          <h1>
            Build your
            <br />

            <span>knowledge universe.</span>
          </h1>


          <p>
            Create your MindMesh account and start connecting
            ideas, concepts and information in one intelligent
            KnowledgeGraph workspace.
          </p>


          {/* GRAPH VISUAL */}

          <div className="mm-register-graph">

            <div className="register-line r-line-1"></div>
            <div className="register-line r-line-2"></div>
            <div className="register-line r-line-3"></div>
            <div className="register-line r-line-4"></div>
            <div className="register-line r-line-5"></div>


            <div className="register-node register-center">
              <strong>M</strong>
              <small>MindMesh</small>
            </div>


            <div className="register-node register-ai">
              <strong>AI</strong>
              <small>Intelligence</small>
            </div>


            <div className="register-node register-data">
              <strong>DATA</strong>
              <small>Information</small>
            </div>


            <div className="register-node register-iot">
              <strong>IoT</strong>
              <small>Connected</small>
            </div>


            <div className="register-node register-research">
              <strong>RESEARCH</strong>
              <small>Knowledge</small>
            </div>


            <div className="register-particle rp1"></div>
            <div className="register-particle rp2"></div>
            <div className="register-particle rp3"></div>

          </div>


          <div className="mm-register-benefits">

            <div>
              <span>✓</span>
              Build intelligent knowledge graphs
            </div>

            <div>
              <span>✓</span>
              Connect concepts and relationships
            </div>

            <div>
              <span>✓</span>
              Collaborate with your knowledge team
            </div>

          </div>

        </section>


        {/* =====================================
            REGISTER CARD
        ===================================== */}

        <section className="mm-register-card">

          <div className="mm-register-card-header">

            <div className="mm-card-icon">
              ✦
            </div>

            <div>

              <div className="mm-card-eyebrow">
                CREATE ACCOUNT
              </div>

              <h2>
                Join MindMesh
              </h2>

              <p>
                Start building your knowledge network.
              </p>

            </div>

          </div>


          {/* ERROR */}

          {error && (
            <div className="mm-auth-error">
              <span>!</span>
              {String(error)}
            </div>
          )}


          {/* SUCCESS */}

          {success && (
            <div className="mm-auth-success">
              <span>✓</span>
              {success}
            </div>
          )}


          <form
            className="mm-register-form"
            onSubmit={handleSubmit}
          >


            {/* USERNAME */}

            <div className="mm-form-group">

              <label htmlFor="username">
                Username
              </label>

              <div className="mm-input-wrapper">

                <span className="mm-input-icon">
                  ◉
                </span>

                <input
                  id="username"
                  name="username"
                  type="text"
                  placeholder="Choose a username"
                  value={formData.username}
                  onChange={handleChange}
                  required
                />

              </div>

            </div>


            {/* EMAIL */}

            <div className="mm-form-group">

              <label htmlFor="email">
                Email Address
              </label>

              <div className="mm-input-wrapper">

                <span className="mm-input-icon">
                  @
                </span>

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />

              </div>

            </div>


            {/* PASSWORD */}

            <div className="mm-form-group">

              <label htmlFor="password">
                Password
              </label>

              <div className="mm-input-wrapper">

                <span className="mm-input-icon">
                  ◆
                </span>

                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a secure password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />

                <button
                  type="button"
                  className="mm-password-toggle"
                  onClick={() =>
                    setShowPassword((previous) => !previous)
                  }
                  aria-label={
                    showPassword
                      ? "Hide password"
                      : "Show password"
                  }
                >
                  {showPassword ? "◉" : "○"}
                </button>

              </div>

            </div>


            {/* ROLE */}

            <div className="mm-form-group">

              <label htmlFor="domainRole">
                Domain Role
              </label>

              <div className="mm-input-wrapper">

                <span className="mm-input-icon">
                  ◈
                </span>

                <select
                  id="domainRole"
                  name="domainRole"
                  value={formData.domainRole}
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
                    Administrator
                  </option>

                </select>

              </div>

            </div>


            {/* TERMS */}

            <div className="mm-terms">

              <span className="mm-check-mark">
                ✓
              </span>

              <span>
                By creating an account, you agree to use
                MindMesh responsibly and securely.
              </span>

            </div>


            {/* SUBMIT */}

            <button
              type="submit"
              className="mm-register-button"
              disabled={loading}
            >

              {loading ? (
                <>
                  <span className="mm-spinner"></span>
                  Creating account...
                </>
              ) : (
                <>
                  Create MindMesh Account
                  <span>→</span>
                </>
              )}

            </button>


          </form>


          {/* LOGIN */}

          <div className="mm-register-login">

            Already registered?

            <Link to="/login">
              Sign in to MindMesh
            </Link>

          </div>


          {/* SECURITY */}

          <div className="mm-security">

            <span>◆</span>

            Your account information is securely handled.

          </div>

        </section>

      </main>


      {/* =========================================
          FOOTER
      ========================================= */}

      <footer className="mm-auth-footer">

        <span>
          © 2026 MindMesh KnowledgeGraph
        </span>

        <span>
          Intelligent • Connected • Collaborative
        </span>

      </footer>

    </div>
  );
}

export default Register;