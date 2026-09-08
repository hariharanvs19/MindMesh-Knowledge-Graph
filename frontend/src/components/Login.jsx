import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { login } from "../store/slices/authSlice";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const result = await dispatch(
        login({
          username,
          password,
        })
      );

      if (login.fulfilled.match(result)) {
        // Backend login successful
        const token = result.payload?.accessToken;

        if (token) {
          localStorage.setItem("token", token);
        }

        // Go to account page
        navigate("/account");
      } else {
        setError(
          result.payload || "Invalid username or password"
        );
      }
    } catch (err) {
      setError("Invalid username or password");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">

        <div className="auth-left">
          <div className="brand">
            <div className="brand-logo">M</div>

            <div>
              <h2>MindMesh</h2>
              <span>KNOWLEDGEGRAPH</span>
            </div>
          </div>

          <div className="auth-content">
            <p className="eyebrow">WELCOME BACK</p>

            <h1>
              Connect ideas.
              <br />
              <span>Build knowledge.</span>
              <br />
              Discover more.
            </h1>

            <p className="auth-description">
              Sign in to your MindMesh knowledge workspace
              and continue exploring connected knowledge.
            </p>

            {error && (
              <div className="error-message">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>

              <div className="form-group">
                <label htmlFor="username">
                  MindMesh Username
                </label>

                <input
                  id="username"
                  type="text"
                  placeholder="MindMesh Username"
                  value={username}
                  onChange={(e) =>
                    setUsername(e.target.value)
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="password">
                  Password
                </label>

                <input
                  id="password"
                  type="password"
                  placeholder="Enter Password"
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  required
                />
              </div>

              <button
                type="submit"
                className="auth-button"
              >
                Sign in
                <span>→</span>
              </button>

            </form>

            <p className="switch-auth">
              Don't have a MindMesh account?{" "}
              <button
                type="button"
                onClick={() => navigate("/register")}
              >
                Get started
              </button>
            </p>
          </div>
        </div>

        <div className="auth-right">
          <div className="brain-orb">
            <div className="brain-icon">🧠</div>
          </div>

          <div className="floating-card card-one">
            ✦ Knowledge connected
          </div>

          <div className="floating-card card-two">
            ✓ Ideas organized
          </div>

          <div className="floating-card card-three">
            ◆ MindMesh
          </div>
        </div>

      </div>
    </div>
  );
};

export default Login;