import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { loginUser } from "../store/slices/authSlice";
import "./Login.css";

function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  /* =========================================================
     LOGIN HANDLER
  ========================================================= */

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");

    if (!username.trim() || !password) {
      setError("Please enter username and password.");
      return;
    }

    setLoading(true);

    try {
      const resultAction = await dispatch(
        loginUser({
          username: username.trim(),
          password: password,
        })
      );

      if (loginUser.fulfilled.match(resultAction)) {
        navigate("/account", {
          replace: true,
        });
      } else {
        const payloadMsg =
          resultAction.payload?.message ||
          resultAction.payload ||
          resultAction.error?.message ||
          "Invalid username or password";

        setError(
          typeof payloadMsg === "string"
            ? payloadMsg
            : "Invalid username or password"
        );
      }
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to connect to server."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mm-login-page">

      {/* =====================================================
          NAVBAR
      ===================================================== */}

      <header className="mm-navbar">

        <Link
          to="/"
          className="mm-brand"
        >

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


        <div className="mm-login-header-text">

          <span>
            Don't have an account?
          </span>

          <Link to="/register">
            Create account
          </Link>

        </div>

      </header>


      {/* =====================================================
          LOGIN MAIN CONTENT
      ===================================================== */}

      <main className="mm-login-main">


        {/* ===================================================
            LOGIN CARD
        =================================================== */}

        <div className="mm-login-card">

          <div className="mm-login-top-line"></div>


          {/* LOGIN ICON */}

          <div className="mm-login-icon">
            ◈
          </div>


          {/* EYEBROW */}

          <div className="mm-login-eyebrow">
            WELCOME BACK
          </div>


          {/* TITLE */}

          <h1>
            Sign in to
            <br />

            <span>
              MindMesh
            </span>
          </h1>


          {/* DESCRIPTION */}

          <p className="mm-login-description">
            Continue exploring your connected
            knowledge workspace.
          </p>


          {/* ERROR MESSAGE */}

          {error && (
            <div
              className="mm-login-error"
              role="alert"
            >
              {error}
            </div>
          )}


          {/* =================================================
              LOGIN FORM
          ================================================= */}

          <form onSubmit={handleLogin}>

            {/* =================================================
                USERNAME
                T4 + T23
            ================================================= */}

            <div className="mm-input-group">

              <label htmlFor="username">
                Username
              </label>

              <div className="mm-input-wrapper">

                <span aria-hidden="true">
                  ◎
                </span>

                <input
                  id="username"
                  name="username"
                  type="text"
                  value={username}
                  placeholder="MindMesh Username"
                  onChange={(e) =>
                    setUsername(e.target.value)
                  }
                  autoComplete="username"
                />

              </div>

            </div>


            {/* =================================================
                PASSWORD
                T4 + T24
            ================================================= */}

            <div className="mm-input-group">

              <div className="mm-password-label">

                <label htmlFor="password">
                  Password
                </label>

                <span>
                  Forgot password?
                </span>

              </div>


              <div className="mm-input-wrapper">

                <span aria-hidden="true">
                  ◆
                </span>

                <input
                  id="password"
                  name="password"
                  type="password"
                  value={password}
                  placeholder="Enter Password"
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  autoComplete="current-password"
                />

              </div>

            </div>


            {/* =================================================
                LOGIN BUTTON
            ================================================= */}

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


          {/* =================================================
              DIVIDER
          ================================================= */}

          <div className="mm-login-divider">
            SECURE KNOWLEDGE ACCESS
          </div>


          {/* =================================================
              REGISTER LINK
          ================================================= */}

          <div className="mm-login-register">

            <span>
              New to MindMesh?
            </span>

            <Link to="/register">
              Create your account
            </Link>

          </div>


          {/* =================================================
              SECURITY MESSAGE
          ================================================= */}

          <div className="mm-login-protected">

            <span>
              ◆
            </span>

            <span>
              Protected access to your
              KnowledgeGraph workspace.
            </span>

          </div>

        </div>


        {/* ===================================================
            RIGHT SIDE
        =================================================== */}

        <div className="mm-login-right">


          {/* EYEBROW */}

          <div className="mm-login-right-eyebrow">

            <span></span>

            YOUR KNOWLEDGE. CONNECTED.

          </div>


          {/* RIGHT TITLE */}

          <h2>

            Think.
            <br />

            <span>
              Connect.
            </span>

            <br />

            Discover.

          </h2>


          {/* DESCRIPTION */}

          <p>

            MindMesh transforms scattered information
            into an intelligent network of connected
            knowledge.

          </p>


          {/* =================================================
              KNOWLEDGE VISUAL
          ================================================= */}

          <div className="mm-brain-visual">


            {/* ORBITS */}

            <div
              className="mm-orbit orbit-one"
            ></div>

            <div
              className="mm-orbit orbit-two"
            ></div>

            <div
              className="mm-orbit orbit-three"
            ></div>


            {/* CENTER */}

            <div className="mm-brain">
              🧠
            </div>


            {/* AI */}

            <div className="mm-brain-node node-one">

              <strong>
                AI
              </strong>

              <small>
                Intelligence
              </small>

            </div>


            {/* DATA */}

            <div className="mm-brain-node node-two">

              <strong>
                DATA
              </strong>

              <small>
                Information
              </small>

            </div>


            {/* RESEARCH */}

            <div className="mm-brain-node node-three">

              <strong>
                RESEARCH
              </strong>

              <small>
                Knowledge
              </small>

            </div>


            {/* CONCEPTS */}

            <div className="mm-brain-node node-four">

              <strong>
                CONCEPTS
              </strong>

              <small>
                Connected ideas
              </small>

            </div>

          </div>


          {/* =================================================
              FEATURES
          ================================================= */}

          <div className="mm-login-features">

            <div>

              <span>
                ✓
              </span>

              <span>
                Intelligent knowledge mapping
              </span>

            </div>


            <div>

              <span>
                ✓
              </span>

              <span>
                Collaborative research workspace
              </span>

            </div>


            <div>

              <span>
                ✓
              </span>

              <span>
                Secure role-based access
              </span>

            </div>

          </div>

        </div>

      </main>

    </div>
  );
}

export default Login;