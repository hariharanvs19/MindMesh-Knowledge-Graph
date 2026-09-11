import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../store/slices/authSlice";
import "./Account.css";

function Account() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const authUser = useSelector((state) => state.auth?.user);

  const username =
    authUser?.username ||
    localStorage.getItem("username") ||
    "User";

  const role =
    authUser?.role ||
    authUser?.domainRole ||
    localStorage.getItem("role") ||
    "VIEW_ANALYST";

  const email =
    authUser?.email ||
    localStorage.getItem("email") ||
    "Not available";

  const formatRole = (value) => {
    return String(value)
      .replace(/_/g, " ")
      .toLowerCase()
      .replace(/\b\w/g, (char) => char.toUpperCase());
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <div className="mm-account-page">

      {/* ================= NAVBAR ================= */}

      <header className="mm-account-navbar">

        <Link
          to="/"
          className="mm-account-brand"
        >
          <div className="mm-account-logo">
            M
          </div>

          <div className="mm-account-brand-text">
            <strong>MindMesh</strong>
            <span>KNOWLEDGEGRAPH</span>
          </div>
        </Link>


        <nav className="mm-account-nav">
          <Link to="/dashboard">
            Dashboard
          </Link>

          <Link to="/graphs">
            Knowledge Graphs
          </Link>

          <Link to="/search">
            Search
          </Link>

          <Link to="/collaboration">
            Collaboration
          </Link>

          <Link to="/activity">
            Activity Logs
          </Link>

          <Link to="/insights">
            Insights
          </Link>

          <Link
            to="/account"
            className="active"
          >
            Account
          </Link>
        </nav>


        <div className="mm-account-actions">

          <Link
            to="/graphs"
            className="mm-account-graphs-button"
          >
            Knowledge Graphs
          </Link>

          <button
            onClick={handleLogout}
            className="mm-account-logout"
          >
            Sign out
          </button>

        </div>

      </header>


      {/* ================= MAIN ================= */}

      <main className="mm-account-main">


        {/* ================= HERO ================= */}

        <section className="mm-account-hero">

          <div>

            <div className="mm-account-eyebrow">

              <span></span>

              YOUR KNOWLEDGE WORKSPACE

            </div>


            <h1>
              Welcome back,
              <br />

              <span>{username}</span>
            </h1>


            <p>
              Manage your MindMesh knowledge workspace,
              explore your activity and continue building
              connected knowledge.
            </p>

          </div>


          <div className="mm-account-profile-circle">

            {username
              .charAt(0)
              .toUpperCase()}

          </div>

        </section>


        {/* ================= ACCOUNT GRID ================= */}

        <section className="mm-account-grid">


          {/* PROFILE */}

          <div className="mm-account-card">

            <div className="mm-account-card-icon">
              M
            </div>

            <div>

              <span className="mm-card-label">
                ACCOUNT
              </span>

              <h2>
                {username}
              </h2>

              <p>
                {email}
              </p>

            </div>

          </div>


          {/* ROLE */}

          <div className="mm-account-card">

            <div className="mm-account-card-icon">
              ◈
            </div>

            <div>

              <span className="mm-card-label">
                DOMAIN ROLE
              </span>

              <h2>
                {formatRole(role)}
              </h2>

              <p>
                Your current MindMesh access role.
              </p>

            </div>

          </div>


          {/* KNOWLEDGE */}

          <div className="mm-account-card">

            <div className="mm-account-card-icon">
              ⬡
            </div>

            <div>

              <span className="mm-card-label">
                KNOWLEDGE
              </span>

              <h2>
                Knowledge Graphs
              </h2>

              <p>
                Create and manage connected knowledge.
              </p>

              <Link
                to="/graphs"
                className="mm-card-button"
              >
                Open graphs
                <span>→</span>
              </Link>

            </div>

          </div>


          {/* ACTIVITY */}

          <div className="mm-account-card">

            <div className="mm-account-card-icon">
              ◎
            </div>

            <div>

              <span className="mm-card-label">
                ACTIVITY
              </span>

              <h2>
                Recent History
              </h2>

              <p>
                Your recent MindMesh activity will
                appear here.
              </p>

            </div>

          </div>

        </section>


        {/* ================= HISTORY ================= */}

        <section className="mm-history">

          <div className="mm-history-header">

            <div>

              <span className="mm-card-label">
                KNOWLEDGE ACTIVITY
              </span>

              <h2>
                Your History
              </h2>

            </div>


            <span className="mm-history-status">
              ● Active
            </span>

          </div>


          {/* HISTORY ITEM 1 */}

          <div className="mm-history-item">

            <div className="mm-history-icon">
              ✓
            </div>

            <div className="mm-history-content">

              <strong>
                Successful login
              </strong>

              <p>
                You successfully signed in to MindMesh.
              </p>

            </div>

            <span className="mm-history-time">
              Just now
            </span>

          </div>


          {/* HISTORY ITEM 2 */}

          <div className="mm-history-item">

            <div className="mm-history-icon">
              ◈
            </div>

            <div className="mm-history-content">

              <strong>
                Knowledge workspace
              </strong>

              <p>
                Your knowledge workspace is ready.
              </p>

            </div>

            <span className="mm-history-time">
              Today
            </span>

          </div>


          {/* HISTORY ITEM 3 */}

          <div className="mm-history-item">

            <div className="mm-history-icon">
              ✦
            </div>

            <div className="mm-history-content">

              <strong>
                MindMesh account
              </strong>

              <p>
                Continue exploring connected knowledge.
              </p>

            </div>

            <span className="mm-history-time">
              Today
            </span>

          </div>

        </section>


        {/* ================= CTA ================= */}

        <section className="mm-account-cta">

          <div>

            <div className="mm-account-eyebrow">

              <span></span>

              KEEP EXPLORING

            </div>


            <h2>
              Turn information into
              <br />

              <span>
                connected knowledge.
              </span>

            </h2>

          </div>


          <Link
            to="/graphs"
            className="mm-account-cta-button"
          >
            Open KnowledgeGraphs
            <span>→</span>
          </Link>

        </section>

      </main>


      {/* ================= FOOTER ================= */}

      <footer className="mm-account-footer">

        <div className="mm-account-footer-brand">

          <div className="mm-account-logo">
            M
          </div>

          <div>

            <strong>
              MindMesh
            </strong>

            <span>
              KnowledgeGraph
            </span>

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