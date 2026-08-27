import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { registerUser } from "../store/slices/authSlice";

function Register() {
  const dispatch = useDispatch();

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
      await dispatch(registerUser(formData)).unwrap();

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
      <form className="register-form" onSubmit={handleSubmit}>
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
          <label>Username</label>

          <input
            type="text"
            name="username"
            placeholder="Username"
            value={formData.username}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Email Address</label>

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Password</label>

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Domain Role</label>

          <select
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