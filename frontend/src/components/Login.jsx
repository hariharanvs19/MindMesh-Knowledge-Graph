import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");

    if (!username.trim() || !password.trim()) {
      setError("Please enter username and password.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:8080/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            username: username.trim(),
            password: password,
          }),
        }
      );

      let data = {};

      try {
        data = await response.json();
      } catch {
        data = {};
      }

      if (!response.ok) {
        throw new Error(
          data.message || "Invalid username or password."
        );
      }

      /*
       * Save login information
       */

      if (data.accessToken) {
        localStorage.setItem(
          "accessToken",
          data.accessToken
        );
      }

      if (data.username) {
        localStorage.setItem(
          "username",
          data.username
        );
      } else {
        localStorage.setItem(
          "username",
          username.trim()
        );
      }

      if (data.role) {
        localStorage.setItem(
          "role",
          data.role
        );
      }

      if (data.id) {
        localStorage.setItem(
          "userId",
          data.id
        );
      }

      /*
       * Save email if backend sends it
       */

      if (data.email) {
        localStorage.setItem(
          "email",
          data.email
        );
      }

      /*
       * LOGIN SUCCESS
       *
       * Go to Account page
       */

      navigate("/account", {
        replace: true,
      });
    } catch (err) {
      console.error("Login error:", err);

      setError(
        err.message ||
          "Unable to connect to the server."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mm-login-page">

      {/* ================= HEADER ================= */}

      <header className="mm-login-navbar">

        <Link
          to="/"
          className="mm-login-brand"
        >
          <div className="mm-login-logo">
            M
          </div>

          <div className="mm-login-brand-text">
            <strong>MindMesh</strong>

            <span>
              KNOWLEDGEGRAPH
            </span>
          </div>
        </Link>

        <div className="mm-login-header-text">
          Don't have an account?

          <Link to="/register">
            Create account
          </Link>
        </div>

      </header>


      {/* ================= MAIN ================= */}

      <main className="mm-login-main">

        {/* ================= LOGIN CARD ================= */}

        <section className="mm-login-card">

          <div className="mm-login-top-line"></div>

          <div className="mm-login-icon">
            ◈
          </div>

          <div className="mm-login-eyebrow">
            WELCOME BACK
          </div>

          <h1>
            Sign in to
            <br />
            <span>MindMesh</span>
          </h1>

          <p className="mm-login-description">
            Continue exploring your connected
            knowledge workspace.
          </p>


          {/* ERROR */}

          {error && (
            <div className="mm-login-error">
              <span>!</span>
              {error}
            </div>
          )}


          {/* ================= FORM ================= */}

          <form onSubmit={handleLogin}>

            {/* USERNAME */}

            <div className="mm-input-group">

              <label>
                Username
              </label>

              <div className="mm-input-wrapper">

                <span className="mm-input-icon">
                  ◎
                </span>

                <input
                  type="text"
                  value={username}
                  placeholder="Enter your username"
                  onChange={(e) =>
                    setUsername(e.target.value)
                  }
                  autoComplete="username"
                  disabled={loading}
                />

              </div>

            </div>


            {/* PASSWORD */}

            <div className="mm-input-group">

              <div className="mm-password-label">

                <label>
                  Password
                </label>

                <span>
                  Forgot password?
                </span>

              </div>

              <div className="mm-input-wrapper">

                <span className="mm-input-icon">
                  ◆
                </span>

                <input
                  type="password"
                  value={password}
                  placeholder="Enter your password"
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  autoComplete="current-password"
                  disabled={loading}
                />

              </div>

            </div>


            {/* LOGIN BUTTON */}

            <button
              type="submit"
              className="mm-login-button"
              disabled={loading}
            >

              {loading
                ? "Signing in..."
                : "Sign in to MindMesh"}

              <span>
                →
              </span>

            </button>

          </form>


          {/* ================= DIVIDER ================= */}

          <div className="mm-login-divider">
            SECURE KNOWLEDGE ACCESS
          </div>


          {/* REGISTER */}

          <div className="mm-login-register">

            <span>
              New to MindMesh?
            </span>

            <Link to="/register">
              Create your account
            </Link>

          </div>


          {/* SECURITY MESSAGE */}

          <div className="mm-login-protected">

            <span>
              ◆
            </span>

            <span>
              Protected access to your
              KnowledgeGraph workspace.
            </span>

          </div>

        </section>


        {/* ================= RIGHT SIDE ================= */}

        <section className="mm-login-right">

          <div className="mm-login-right-eyebrow">

            <span></span>

            YOUR KNOWLEDGE. CONNECTED.

          </div>


          <h2>
            Think.
            <br />

            <span>
              Connect.
            </span>

            <br />

            Discover.
          </h2>


          <p>
            MindMesh transforms scattered
            information into an intelligent
            network of connected knowledge.
          </p>


          {/* ================= KNOWLEDGE VISUAL ================= */}

          <div className="mm-brain-visual">

            <div className="mm-orbit orbit-one"></div>

            <div className="mm-orbit orbit-two"></div>

            <div className="mm-orbit orbit-three"></div>


            <div className="mm-brain">
              🧠
            </div>


            <div className="mm-brain-node node-one">

              <strong>
                AI
              </strong>

              <small>
                Intelligence
              </small>

            </div>


            <div className="mm-brain-node node-two">

              <strong>
                DATA
              </strong>

              <small>
                Information
              </small>

            </div>


            <div className="mm-brain-node node-three">

              <strong>
                RESEARCH
              </strong>

              <small>
                Knowledge
              </small>

            </div>


            <div className="mm-brain-node node-four">

              <strong>
                CONCEPTS
              </strong>

              <small>
                Connected ideas
              </small>

            </div>

          </div>


          {/* ================= FEATURES ================= */}

          <div className="mm-login-features">

            <div>
              <span>✓</span>
              Intelligent knowledge mapping
            </div>

            <div>
              <span>✓</span>
              Collaborative research workspace
            </div>

            <div>
              <span>✓</span>
              Secure role-based access
            </div>

          </div>

        </section>

      </main>

    </div>
  );
}

export default Login;