import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { login } from "../store/slices/authSlice";
import authService from "../services/authService";

function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [error, setError] = useState("");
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
    setLoading(true);

    try {
      const response = await authService.login(
        formData.username,
        formData.password
      );

      /*
       * Keep the response flexible because the backend may
       * return token/user information in slightly different
       * structures.
       */
      const data = response?.data || response;

      const token =
        data?.token ||
        data?.accessToken ||
        data?.jwt ||
        data?.access_token;

      const user =
        data?.user ||
        data?.account ||
        data;

      if (token) {
        localStorage.setItem("token", token);
      }

      if (user?.username) {
        localStorage.setItem("username", user.username);
      }

      if (user?.role) {
        localStorage.setItem("role", user.role);
      }

      if (user?.domainRole) {
        localStorage.setItem("domainRole", user.domainRole);
      }

      /*
       * Redux login action.
       *
       * This preserves the existing authSlice action used
       * by the project tests.
       */
      dispatch(
        login({
          token,
          user,
          username: user?.username || formData.username,
          role: user?.role || user?.domainRole,
          domainRole: user?.domainRole || user?.role,
        })
      );

      navigate("/graphs");

    } catch (err) {
      setError(
        err?.response?.data?.message ||
        err?.response?.data ||
        "Invalid username or password. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mm-auth-page">

      {/* =====================================================
          BACKGROUND
      ===================================================== */}

      <div className="mm-auth-background">

        <div className="mm-auth-glow glow-a"></div>

        <div className="mm-auth-glow glow-b"></div>

        <div className="mm-auth-grid"></div>

      </div>


      {/* =====================================================
          NAVBAR
      ===================================================== */}

      <header className="mm-auth-navbar">

        <Link to="/" className="mm-brand">

          <div className="mm-logo">
            M
          </div>

          <div className="mm-brand-text">

            <strong>
              MindMesh
            </strong>

            <span>
              KNOWLEDGEGRAPH
            </span>

          </div>

        </Link>


        <div className="mm-auth-nav-text">

          Don't have an account?

          <Link to="/register">
            Create account
          </Link>

        </div>

      </header>


      {/* =====================================================
          MAIN LOGIN AREA
      ===================================================== */}

      <main className="mm-login-wrapper">


        {/* =================================================
            LEFT LOGIN CARD
        ================================================= */}

        <section className="mm-login-card">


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


          {/* ERROR */}

          {error && (

            <div className="mm-auth-error">

              <span>
                !
              </span>

              {String(error)}

            </div>

          )}


          {/* LOGIN FORM */}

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
                  placeholder="Enter your username"
                  value={formData.username}
                  onChange={handleChange}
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
                    setError(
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
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  autoComplete="current-password"
                />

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


            {/* REMEMBER */}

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


            {/* SUBMIT */}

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


          {/* DIVIDER */}

          <div className="mm-login-divider">

            <span></span>

            <strong>
              SECURE KNOWLEDGE ACCESS
            </strong>

            <span></span>

          </div>


          {/* REGISTER */}

          <div className="mm-register-login">

            New to MindMesh?

            <Link to="/register">
              Create your account
            </Link>

          </div>


          {/* SECURITY */}

          <div className="mm-security">

            <span>
              ◆
            </span>

            Protected access to your KnowledgeGraph workspace.

          </div>

        </section>


        {/* =================================================
            RIGHT VISUAL
        ================================================= */}

        <section className="mm-login-intro">


          <div className="mm-intro-badge">

            <span></span>

            YOUR KNOWLEDGE. CONNECTED.

          </div>


          <h1>

            Think.
            <br />

            <span>Connect.</span>
            <br />

            Discover.

          </h1>


          <p>

            MindMesh transforms scattered information
            into an intelligent network of connected
            knowledge.

          </p>


          {/* =================================================
              KNOWLEDGE GRAPH VISUAL
          ================================================= */}

          <div className="mm-login-visual">


            {/* CONNECTIONS */}

            <div className="login-connection lc1"></div>

            <div className="login-connection lc2"></div>

            <div className="login-connection lc3"></div>

            <div className="login-connection lc4"></div>

            <div className="login-connection lc5"></div>

            <div className="login-connection lc6"></div>


            {/* CENTRAL NODE */}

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


            {/* NODE 1 */}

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


            {/* NODE 2 */}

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


            {/* NODE 3 */}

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


            {/* NODE 4 */}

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


            <div className="login-orbit orbit-one"></div>

            <div className="login-orbit orbit-two"></div>


          </div>


          {/* FEATURES */}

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


      {/* =====================================================
          FOOTER
      ===================================================== */}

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