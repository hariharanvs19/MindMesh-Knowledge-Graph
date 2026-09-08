import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../store/slices/authSlice";
import "./Login.css";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!username || !password) {
      setError("Please enter your username and password");
      return;
    }

    try {
      const result = await dispatch(
        login({
          username,
          password
        })
      );

      if (login.fulfilled.match(result)) {
        const token =
          result.payload?.accessToken ||
          result.payload?.token;

        if (token) {
          localStorage.setItem("token", token);
        }

        navigate("/graphs");
      } else {
        setError(
          result.payload ||
          result.error?.message ||
          "Invalid username or password"
        );
      }
    } catch (err) {
      setError("Invalid username or password");
    }
  };

  return (
    <div className="login-page">

      {/* Background decoration */}
      <div className="login-orb orb-one"></div>
      <div className="login-orb orb-two"></div>
      <div className="login-orb orb-three"></div>

      {/* Navigation */}
      <header className="login-navbar">

        <Link to="/" className="login-brand">
          <div className="brand-logo">M</div>

          <div className="brand-text">
            <span className="brand-name">MindMesh</span>
            <span className="brand-subtitle">
              KNOWLEDGEGRAPH
            </span>
          </div>
        </Link>

        <nav className="login-nav-links">
          <a href="#features">Features</a>
          <a href="#platform">Platform</a>
          <a href="#about">About</a>
        </nav>

        <div className="login-nav-actions">
          <Link to="/login" className="signin-link">
            Sign in
          </Link>

          <Link to="/register" className="get-started-btn">
            Get started
          </Link>
        </div>

      </header>

      {/* Main content */}
      <main className="login-main">

        {/* Left section */}
        <section className="login-intro">

          <div className="welcome-label">
            <span className="welcome-dot"></span>
            WELCOME BACK
          </div>

          <h1>
            Access your
            <span> knowledge network.</span>
          </h1>

          <p>
            Sign in to continue exploring, connecting
            <br />
            and discovering ideas with MindMesh.
          </p>

        </section>

        {/* Login Card */}
        <section className="login-card">

          <div className="card-top-label">
            WELCOME BACK
          </div>

          <h2>Sign In to MindMesh</h2>

          <p className="card-description">
            Continue your knowledge journey.
          </p>

          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            {/* Username */}
            <div className="form-group">

              <label htmlFor="username">
                Username
              </label>

              <div className="input-wrapper">

                <span className="input-icon">
                  ♙
                </span>

                <input
                  id="username"
                  name="username"
                  type="text"
                  placeholder="MindMesh Username"
                  value={username}
                  onChange={(e) =>
                    setUsername(e.target.value)
                  }
                  autoComplete="username"
                  required
                />

              </div>

            </div>

            {/* Password */}
            <div className="form-group">

              <label htmlFor="password">
                Password
              </label>

              <div className="input-wrapper">

                <span className="input-icon">
                  🔒
                </span>

                <input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="Enter Password"
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  autoComplete="current-password"
                  required
                />

              </div>

            </div>

            {/* Submit */}
            <button
              type="submit"
              className="login-submit-btn"
            >
              <span>Sign In</span>
              <span className="arrow">→</span>
            </button>

            {/* Options */}
            <div className="login-options">

              <label className="remember-option">

                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) =>
                    setRememberMe(e.target.checked)
                  }
                />

                <span className="custom-checkbox">
                  ✓
                </span>

                <span>Remember me</span>

              </label>

              <button
                type="button"
                className="forgot-link"
                onClick={() =>
                  setError(
                    "Password recovery is not available yet."
                  )
                }
              >
                Forgot password?
              </button>

            </div>

          </form>

          {/* Divider */}
          <div className="login-divider">
            <span></span>
            <b>OR</b>
            <span></span>
          </div>

          {/* Register */}
          <div className="register-prompt">
            Don't have an account?

            <Link to="/register">
              Create one
            </Link>
          </div>

        </section>

        {/* Right 3D brain */}
        <section className="brain-section">

          <div className="brain-glow"></div>

          <div className="brain-orbit orbit-one"></div>
          <div className="brain-orbit orbit-two"></div>
          <div className="brain-orbit orbit-three"></div>

          <div className="brain">
            🧠
          </div>

          <div className="brain-node node-one"></div>
          <div className="brain-node node-two"></div>
          <div className="brain-node node-three"></div>
          <div className="brain-node node-four"></div>

          <div className="brain-shadow"></div>

        </section>

      </main>

    </div>
  );
};

export default Login;