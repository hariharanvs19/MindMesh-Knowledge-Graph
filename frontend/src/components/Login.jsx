import React, { useState } from "react";
import {
  useDispatch,
  useSelector
} from "react-redux";

import { useNavigate } from "react-router-dom";

import {
  loginUser
} from "../store/slices/authSlice";


function Login() {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    loading
  } = useSelector(
    (state) => state.auth
  );

  const [username, setUsername] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [error, setError] =
    useState("");


  // ============================================================
  // SUBMIT LOGIN
  // ============================================================

  const handleSubmit = async (event) => {

    event.preventDefault();

    setError("");

    try {

      await dispatch(
        loginUser({
          username,
          password
        })
      ).unwrap();

      // Login successful
      navigate("/dashboard");

    } catch (err) {

      setError(
        typeof err === "string"
          ? err
          : "Invalid username or password."
      );

    }

  };


  return (

    <div className="login-container">

      <form
        className="login-form"
        onSubmit={handleSubmit}
      >

        <h1>
          Welcome Back
        </h1>

        <p>
          Sign in to your MindMesh
          knowledge workspace.
        </p>


        {/* ERROR */}

        {error && (

          <div className="error-message">
            {error}
          </div>

        )}


        {/* USERNAME */}

        <div>

          <label htmlFor="username">
            MindMesh Username
          </label>

          <input
            id="username"
            type="text"
            name="username"
            placeholder="MindMesh Username"
            value={username}
            onChange={(event) =>
              setUsername(
                event.target.value
              )
            }
            required
          />

        </div>


        {/* PASSWORD */}

        <div>

          <label htmlFor="password">
            Password
          </label>

          <input
            id="password"
            type="password"
            name="password"
            placeholder="Enter Password"
            value={password}
            onChange={(event) =>
              setPassword(
                event.target.value
              )
            }
            required
          />

        </div>


        {/* SUBMIT */}

        <button
          type="submit"
          disabled={loading}
        >

          {loading
            ? "Signing In..."
            : "Sign In"}

        </button>

      </form>

    </div>

  );

}

export default Login;