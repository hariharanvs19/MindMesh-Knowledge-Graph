import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "../store/slices/authSlice";

function Register() {
  const dispatch = useDispatch();

  const { loading } = useSelector(
    (state) => state.auth
  );

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    domainRole: "KNOWLEDGE_ARCHITECT",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setMessage("");
    setError("");

    try {
      await dispatch(
        registerUser(formData)
      ).unwrap();

      setMessage("Registration successful!");

      setFormData({
        username: "",
        email: "",
        password: "",
        domainRole: "KNOWLEDGE_ARCHITECT",
      });
    } catch (err) {
      setError(
        typeof err === "string"
          ? err
          : "Registration failed. Please try again."
      );
    }
  };

  return (
    <div className="register-container">
      <form
        className="register-form"
        onSubmit={handleSubmit}
      >
        <h1>Join MindMesh</h1>

        <p>
          Build and explore your
          knowledge graph.
        </p>

        {message && (
          <div className="success-message">
            {message}
          </div>
        )}

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <div>
          <label htmlFor="username">
            Username
          </label>

          <input
            id="username"
            type="text"
            name="username"
            placeholder="Username"
            value={formData.username}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label htmlFor="email">
            Email Address
          </label>

          <input
            id="email"
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label htmlFor="password">
            Password
          </label>

          <input
            id="password"
            type="password"
            name="password"
            placeholder="Enter Password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label htmlFor="domainRole">
            Domain Role
          </label>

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
          </select>
        </div>

        <button
          type="submit"
          disabled={loading}
        >
          {loading
            ? "Creating Account..."
            : "Create Account"}
        </button>
      </form>
    </div>
  );
}

export default Register;