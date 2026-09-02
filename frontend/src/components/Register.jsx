import React, { useState } from "react";
import authService from "../services/authService";

function Register() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    domainRole: "KNOWLEDGE_ARCHITECT",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    try {
      await authService.register(formData);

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
          : err?.response?.data?.message ||
            "Registration failed. Please try again."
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
          >
            <option value="KNOWLEDGE_ARCHITECT">
              KNOWLEDGE_ARCHITECT
            </option>

            <option value="RESEARCH_STRATEGIST">
              RESEARCH_STRATEGIST
            </option>

            <option value="VIEW_ANALYST">
              VIEW_ANALYST
            </option>
          </select>
        </div>

        <button type="submit">
          Register
        </button>
      </form>
    </div>
  );
}

export default Register;