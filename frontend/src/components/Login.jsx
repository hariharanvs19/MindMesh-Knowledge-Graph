import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");


  const handleLogin = async (e) => {

    e.preventDefault();

    setError("");

    if (!username || !password) {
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
            "Content-Type": "application/json"
          },

          body: JSON.stringify({
            username: username,
            password: password
          })
        }
      );


      const data = await response.json();


      if (!response.ok) {

        throw new Error(
          data.message ||
          "Invalid username or password"
        );

      }


      /*
       * Backend response:
       *
       * {
       *   id,
       *   username,
       *   role,
       *   accessToken
       * }
       */


      localStorage.setItem(
        "accessToken",
        data.accessToken
      );

      localStorage.setItem(
        "username",
        data.username
      );

      localStorage.setItem(
        "role",
        data.role
      );

      localStorage.setItem(
        "userId",
        data.id
      );


      /*
       * Login successful
       * Go directly to Account page
       */

      navigate("/account");

    }

    catch (err) {

      setError(
        err.message ||
        "Unable to connect to server."
      );

    }

    finally {

      setLoading(false);

    }

  };


  return (

    <div className="mm-login-page">


      {/* HEADER */}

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

          Don't have an account?

          <Link to="/register">
            Create account
          </Link>

        </div>

      </header>



      {/* LOGIN CONTENT */}

      <main className="mm-login-main">


        {/* LOGIN CARD */}

        <div className="mm-login-card">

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


          {error && (

            <div className="mm-login-error">
              {error}
            </div>

          )}


          <form onSubmit={handleLogin}>


            {/* USERNAME */}

            <div className="mm-input-group">

              <label>
                Username
              </label>

              <div className="mm-input-wrapper">

                <span>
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

                <span>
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
                />

              </div>

            </div>


            {/* BUTTON */}

            <button
              type="submit"
              className="mm-login-button"
              disabled={loading}
            >

              {loading
                ? "Signing in..."
                : "Sign in to MindMesh"
              }

              <span>
                →
              </span>

            </button>


          </form>


          <div className="mm-login-divider">
            SECURE KNOWLEDGE ACCESS
          </div>


          <div className="mm-login-register">

            New to MindMesh?

            <Link to="/register">
              Create your account
            </Link>

          </div>


          <div className="mm-login-protected">

            <span>
              ◆
            </span>

            Protected access to your
            KnowledgeGraph workspace.

          </div>

        </div>



        {/* RIGHT SIDE */}

        <div className="mm-login-right">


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

            MindMesh transforms scattered information
            into an intelligent network of connected
            knowledge.

          </p>



          {/* BRAIN / KNOWLEDGE VISUAL */}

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



          <div className="mm-login-features">


            <div>

              <span>
                ✓
              </span>

              Intelligent knowledge mapping

            </div>


            <div>

              <span>
                ✓
              </span>

              Collaborative research workspace

            </div>


            <div>

              <span>
                ✓
              </span>

              Secure role-based access

            </div>


          </div>


        </div>

      </main>

    </div>

  );
}

export default Login;