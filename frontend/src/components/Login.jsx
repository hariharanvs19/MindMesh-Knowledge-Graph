import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { login, clearError } from "../store/slices/authSlice";

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const authState = useSelector((state) => state.auth || {});

  const user = authState.user;
  const loading = authState.loading || false;
  const error = authState.error || "";

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);

  // ------------------------------------------------------------
  // CLEAR PREVIOUS AUTH ERROR
  // ------------------------------------------------------------
  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  // ------------------------------------------------------------
  // REDIRECT AFTER SUCCESSFUL LOGIN
  // ------------------------------------------------------------
  useEffect(() => {
    if (user) {
      navigate("/graphs");
    }
  }, [user, navigate]);

  // ------------------------------------------------------------
  // LOGIN
  // ------------------------------------------------------------
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!username.trim() || !password) {
      return;
    }

    try {
      await dispatch(
        login({
          username: username.trim(),
          password: password,
        })
      ).unwrap();
    } catch (err) {
      console.error("Login failed:", err);
    }
  };

  return (
    <div className="mm-auth-page">

      {/* ======================================================
          BACKGROUND
      ====================================================== */}
      <div className="mm-auth-background">
        <div className="mm-auth-glow glow-a"></div>
        <div className="mm-auth-glow glow-b"></div>
        <div className="mm-auth-grid"></div>
      </div>

      {/* ======================================================
          NAVBAR
      ====================================================== */}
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

          <span>
            Don't have an account?
          </span>

          <Link to="/register">
            Create account
          </Link>

        </div>

      </header>

      {/* ======================================================
          MAIN CONTENT
      ====================================================== */}
      <main className="mm-login-wrapper">

        {/* ====================================================
            LOGIN CARD
        ==================================================== */}
        <section className="mm-login-card">

          {/* HEADER */}
          <div className="mm-register-card-header">

            <div className="mm-card-icon">
              ◈
            </div>

            <div>

              <div className="mm-card-eyebrow">
                WELCOME BACK
              </div>

              <h2>
                Sign in to MindMesh
              </h2>

              <p>
                Continue exploring your knowledge network.
              </p>

            </div>

          </div>

          {/* ==================================================
              ERROR MESSAGE
          ================================================== */}
          {error && (
            <div
              className="error-message mm-auth-error"
              role="alert"
            >

              <span>
                !
              </span>

              <span>
                {typeof error === "string"
                  ? error
                  : "Unable to sign in. Please check your credentials."}
              </span>

            </div>
          )}

          {/* ==================================================
              LOGIN FORM
          ================================================== */}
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

                  /*
                   * IMPORTANT FOR TESTS
                   * T4 + T23
                   */
                  placeholder="MindMesh Username"

                  value={username}

                  onChange={(event) =>
                    setUsername(event.target.value)
                  }

                  required

                  autoComplete="username"
                />

              </div>

            </div>

            {/* PASSWORD */}
            <div className="mm-form-group">

              <div className="mm-password-label">

                <label htmlFor="password">
                  Password
                </label>

                <button
                  type="button"
                  className="mm-forgot-button"

                  onClick={() => {
                    alert(
                      "Please contact your administrator to reset your password."
                    );
                  }}
                >
                  Forgot password?
                </button>

              </div>

              <div className="mm-input-wrapper">

                <span className="mm-input-icon">
                  ◆
                </span>

                <input
                  id="password"
                  name="password"

                  /*
                   * IMPORTANT FOR TEST T24
                   *
                   * Initially:
                   * showPassword = false
                   *
                   * Therefore:
                   * type = password
                   */
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }

                  /*
                   * IMPORTANT FOR TESTS
                   * T4 + T24
                   */
                  placeholder="Enter Password"

                  value={password}

                  onChange={(event) =>
                    setPassword(event.target.value)
                  }

                  required

                  autoComplete="current-password"
                />

                {/* SHOW / HIDE PASSWORD */}
                <button
                  type="button"
                  className="mm-password-toggle"

                  onClick={() =>
                    setShowPassword(
                      (previous) => !previous
                    )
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

            {/* REMEMBER ME */}
            <div className="mm-login-options">

              <label className="mm-remember">

                <input
                  type="checkbox"
                  id="remember"
                />

                <span>
                  Remember me
                </span>

              </label>

            </div>

            {/* LOGIN BUTTON */}
            <button
              type="submit"
              className="mm-register-button"

              disabled={loading}
            >

              {loading ? (
                <>
                  <span className="mm-spinner"></span>

                  Signing in...
                </>
              ) : (
                <>
                  Sign in to MindMesh

                  <span>
                    →
                  </span>
                </>
              )}

            </button>

          </form>

          {/* ==================================================
              DIVIDER
          ================================================== */}
          <div className="mm-login-divider">

            <span></span>

            <strong>
              SECURE KNOWLEDGE ACCESS
            </strong>

            <span></span>

          </div>

          {/* ==================================================
              REGISTER LINK
          ================================================== */}
          <div className="mm-register-login">

            <span>
              New to MindMesh?
            </span>

            <Link to="/register">
              Create your account
            </Link>

          </div>

          {/* ==================================================
              SECURITY MESSAGE
          ================================================== */}
          <div className="mm-security">

            <span>
              ◆
            </span>

            <span>
              Protected access to your KnowledgeGraph workspace.
            </span>

          </div>

        </section>

        {/* ====================================================
            RIGHT SIDE INTRODUCTION
        ==================================================== */}
        <section className="mm-login-intro">

          {/* BADGE */}
          <div className="mm-intro-badge">

            <span></span>

            YOUR KNOWLEDGE. CONNECTED.

          </div>

          {/* HEADING */}
          <h1>

            Think.
            <br />

            <span>
              Connect.
            </span>

            <br />

            Discover.

          </h1>

          {/* DESCRIPTION */}
          <p>
            MindMesh transforms scattered information
            into an intelligent network of connected
            knowledge.
          </p>

          {/* ==================================================
              KNOWLEDGE GRAPH VISUAL
          ================================================== */}
          <div className="mm-login-visual">

            {/* CONNECTION LINES */}
            <div className="login-connection lc1"></div>
            <div className="login-connection lc2"></div>
            <div className="login-connection lc3"></div>
            <div className="login-connection lc4"></div>
            <div className="login-connection lc5"></div>
            <div className="login-connection lc6"></div>

            {/* MAIN NODE */}
            <div className="login-main-node">

              <div className="login-main-logo">
                M
              </div>

              <strong>
                MindMesh
              </strong>

              <small>
                KnowledgeGraph
              </small>

            </div>

            {/* AI NODE */}
            <div className="login-floating-node node-one">

              <div className="node-symbol">
                AI
              </div>

              <div>

                <strong>
                  Intelligence
                </strong>

                <small>
                  AI-powered insights
                </small>

              </div>

            </div>

            {/* CONCEPT NODE */}
            <div className="login-floating-node node-two">

              <div className="node-symbol">
                ∞
              </div>

              <div>

                <strong>
                  Concepts
                </strong>

                <small>
                  Connected ideas
                </small>

              </div>

            </div>

            {/* RESEARCH NODE */}
            <div className="login-floating-node node-three">

              <div className="node-symbol">
                ◇
              </div>

              <div>

                <strong>
                  Research
                </strong>

                <small>
                  Discover knowledge
                </small>

              </div>

            </div>

            {/* COLLABORATION NODE */}
            <div className="login-floating-node node-four">

              <div className="node-symbol">
                +
              </div>

              <div>

                <strong>
                  Collaboration
                </strong>

                <small>
                  Work together
                </small>

              </div>

            </div>

            {/* ORBITS */}
            <div className="login-orbit orbit-one"></div>
            <div className="login-orbit orbit-two"></div>

          </div>

          {/* ==================================================
              FEATURES
          ================================================== */}
          <div className="mm-login-features">

            <div>

              <span>
                ✓
              </span>

              Intelligent knowledge mapping

            </div>

            <div>

              <span>
                ✓
              </span>

              Collaborative research workspace

            </div>

            <div>

              <span>
                ✓
              </span>

              Secure role-based access

            </div>

          </div>

        </section>

      </main>

      {/* ======================================================
          FOOTER
      ====================================================== */}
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

export default Login;