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

    /*
     * IMPORTANT:
     * Backend expects:
     *
     * username
     * email
     * password
     * role
     *
     * Therefore domainRole from the UI is
     * sent as "role".
     */
    const registrationData = {
      username: username.trim(),
      email: email.trim(),
      password,
      role: domainRole
    };

    try {
      await authService.register(registrationData);

      setMessage("Registration successful!");

      // Clear form
      setUsername("");
      setEmail("");
      setPassword("");
      setDomainRole("KNOWLEDGE_ARCHITECT");

      // Move to login page after registration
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

      {/* Decorative background */}
      <div className="register-orb register-orb-one"></div>
      <div className="register-orb register-orb-two"></div>
      <div className="register-orb register-orb-three"></div>

      <div className="register-card">

        {/* Logo / Brand */}
        <div className="register-brand">
          <div className="brand-icon">
            M
          </div>

          <div>
            <h1>MindMesh</h1>
            <p>Knowledge Graph Platform</p>
          </div>
        </div>

        {/* Heading */}
        <div className="register-heading">
          <span className="heading-badge">
            ✦ JOIN THE MESH
          </span>

          <h2>Create your account</h2>

          <p>
            Build, connect and explore knowledge
            with MindMesh.
          </p>
        </div>

        {/* Success */}
        {message && (
          <div className="success-message">
            <span>✓</span>
            {message}
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="error-message">
            <span>!</span>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>

          {/* Username */}
          <div className="form-group">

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

          {/* Email */}
          <div className="form-group">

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

          {/* Password */}
          <div className="form-group">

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

          {/* Domain Role */}
          <div className="form-group">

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

          {/* Submit */}
          <button
            type="submit"
            className="register-button"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner"></span>
                Creating Account...
              </>
            ) : (
              <>
                Create Account
                <span className="button-arrow">
                  →
                </span>
              </>
            )}
          </button>

        </form>

        {/* Login link */}
        <div className="login-link">
          <span>
            Already have an account?
          </span>

          <Link to="/login">
            Sign in to MindMesh
          </Link>
        </div>

        {/* Footer */}
        <div className="register-footer">
          <span>MindMesh</span>
          <span>•</span>
          <span>Knowledge Intelligence</span>
        </div>

      </div>

    </div>
  );
}

export default Register;