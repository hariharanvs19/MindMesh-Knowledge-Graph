import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Account.css";

function Account() {
  const navigate = useNavigate();

  const username = localStorage.getItem("username") || "MindMesh User";
  const role = localStorage.getItem("role") || "VIEW_ANALYST";

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    localStorage.removeItem("role");
    localStorage.removeItem("userId");

    navigate("/login");
  };

  return (
    <div className="account-page">

      {/* NAVBAR */}
      <header className="account-navbar">

        <Link to="/" className="account-brand">

          <div className="account-logo">
            M
          </div>

          <div className="account-brand-text">
            <strong>MindMesh</strong>
            <span>KNOWLEDGEGRAPH</span>
          </div>

        </Link>

        <nav className="account-nav">

          <Link to="/account" className="active">
            Account
          </Link>

          <Link to="/graphs">
            Knowledge Graphs
          </Link>

        </nav>

        <button
          className="logout-button"
          onClick={handleLogout}
        >
          Sign out
        </button>

      </header>


      {/* MAIN CONTENT */}
      <main className="account-main">

        {/* HEADER */}
        <section className="account-welcome">

          <div>

            <div className="account-eyebrow">
              <span></span>
              YOUR KNOWLEDGE. CONNECTED.
            </div>

            <h1>
              Welcome back,
              <br />
              <span>{username}</span>
            </h1>

            <p>
              Manage your MindMesh workspace and explore
              your knowledge journey.
            </p>

          </div>

          <div className="profile-circle">
            {username.charAt(0).toUpperCase()}
          </div>

        </section>


        {/* PROFILE CARD */}
        <section className="account-grid">

          <div className="profile-card">

            <div className="card-title">
              <div className="card-icon">
                ◈
              </div>

              <div>
                <h2>My Account</h2>
                <p>Account information</p>
              </div>
            </div>


            <div className="profile-details">

              <div className="detail-item">
                <span>Username</span>
                <strong>{username}</strong>
              </div>

              <div className="detail-item">
                <span>Role</span>
                <strong>
                  {role
                    .replaceAll("_", " ")
                    .toLowerCase()
                    .replace(/\b\w/g, char => char.toUpperCase())}
                </strong>
              </div>

              <div className="detail-item">
                <span>Account status</span>
                <strong className="status">
                  <i></i>
                  Active
                </strong>
              </div>

            </div>

          </div>


          {/* QUICK ACTIONS */}
          <div className="profile-card">

            <div className="card-title">

              <div className="card-icon">
                ✦
              </div>

              <div>
                <h2>Workspace</h2>
                <p>Continue your knowledge journey</p>
              </div>

            </div>


            <div className="workspace-actions">

              <Link
                to="/graphs"
                className="workspace-button primary"
              >
                Explore Knowledge Graphs
                <span>→</span>
              </Link>

              <Link
                to="/graphs"
                className="workspace-button secondary"
              >
                Build a KnowledgeGraph
                <span>+</span>
              </Link>

            </div>

          </div>

        </section>


        {/* HISTORY */}
        <section className="history-section">

          <div className="section-heading">

            <div>
              <div className="account-eyebrow">
                <span></span>
                ACTIVITY
              </div>

              <h2>
                Your knowledge history.
              </h2>

              <p>
                Keep track of your recent activity inside MindMesh.
              </p>
            </div>

          </div>


          <div className="history-card">

            <div className="history-item">

              <div className="history-icon">
                ✓
              </div>

              <div className="history-content">

                <strong>
                  Successfully signed in
                </strong>

                <span>
                  You accessed your MindMesh account.
                </span>

              </div>

              <span className="history-time">
                Just now
              </span>

            </div>


            <div className="history-item">

              <div className="history-icon">
                ◈
              </div>

              <div className="history-content">

                <strong>
                  Knowledge workspace
                </strong>

                <span>
                  Your workspace is ready to explore.
                </span>

              </div>

              <span className="history-time">
                Today
              </span>

            </div>


            <div className="history-item">

              <div className="history-icon">
                +
              </div>

              <div className="history-content">

                <strong>
                  MindMesh account created
                </strong>

                <span>
                  Your knowledge workspace is active.
                </span>

              </div>

              <span className="history-time">
                Recent
              </span>

            </div>

          </div>

        </section>


        {/* BOTTOM CTA */}
        <section className="account-cta">

          <div>

            <div className="account-eyebrow">
              <span></span>
              KEEP EXPLORING
            </div>

            <h2>
              Turn information into
              <br />
              <span>connected knowledge.</span>
            </h2>

          </div>

          <Link
            to="/graphs"
            className="cta-button"
          >
            Open KnowledgeGraphs
            <span>→</span>
          </Link>

        </section>

      </main>


      {/* FOOTER */}
      <footer className="account-footer">

        <div className="account-footer-brand">

          <div className="account-logo">
            M
          </div>

          <div>
            <strong>MindMesh</strong>
            <span>KnowledgeGraph</span>
          </div>

        </div>

        <span>
          © 2026 MindMesh
        </span>

      </footer>

    </div>
  );
}

export default Account;