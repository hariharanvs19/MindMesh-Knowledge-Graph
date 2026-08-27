import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../store/slices/authSlice";

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    try {
      await dispatch(
        loginUser({
          username,
          password,
        })
      ).unwrap();

      navigate("/dashboard");
    } catch (err) {
      setError(
        typeof err === "string"
          ? err
          : "Login failed. Please check your credentials."
      );
    }
  };

  return (
    <div className="login-container">
      <h2>Login to MindMesh</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="MindMesh Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">
          Login
        </button>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}
      </form>
    </div>
  );
}

export default Login;