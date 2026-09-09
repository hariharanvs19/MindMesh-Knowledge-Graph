import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Account.css";

function Account() {
  const navigate = useNavigate();

  /* =========================================================
     GET LOGIN INFORMATION
  ========================================================= */

  const username =
    localStorage.getItem("username") || "MindMesh User";

  const role =
    localStorage.getItem("role") || "VIEW_ANALYST";

  const email =
    localStorage.getItem("email") || "";

  /* =========================================================
     FORMAT ROLE
  ========================================================= */

  const formattedRole = role
    .replaceAll("_", " ")
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());

  /* =========================================================
     GET USER INITIAL
  ========================================================= */

  const userInitial =
    username.charAt(0).toUpperCase();

  /* =========================================================
     LOGOUT
  ========================================================= */

  const handleLogout = () => {
    // Login page stores the JWT as "accessToken"
    localStorage.removeItem("accessToken");

    // Remove user information
    localStorage.removeItem("username");
    localStorage.removeItem("role");
    localStorage.removeItem("userId");
    localStorage.removeItem("email");

    // Redirect to login
    navigate("/login", {
      replace: true,
    });
  };

  return (
    <div className="account-page">

      {/* =====================================================
          NAVBAR
      ===================================================== */}

      <header className="account-navbar">

        {/* BRAND */}

        <Link
          to="/"
          className="account-brand"
        >

          <div className="account-logo">
            M
          </div>

          <div className="account-brand-text">

            <strong>
              MindMesh
            </strong>

            <span>
              KNOWLEDGEGRAPH
            </span>

          </div>

        </Link>


        {/* NAVIGATION */}

        <nav className="account-nav">

          <Link
            to="/account"
            className="active"
          >
            Account
          </Link>

          <Link
            to="/graphs"
          >
            Knowledge Graphs
          </Link>

        </nav>


        {/* LOGOUT */}

        <button
          type="button"
          className="logout-button"
          onClick={handleLogout}
        >
          Sign out
        </button>

      </header>


      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}

      <main className="account-main">


        {/* ===================================================
            WELCOME SECTION
        =================================================== */}

        <section className="account-welcome">

          <div>

            <div className="account-eyebrow">

              <span></span>

              YOUR KNOWLEDGE. CONNECTED.

            </div>


            <h1>

              Welcome back,

              <br />

              <span>
                {username}
              </span>

            </h1>


            <p>
              Manage your MindMesh workspace and explore
              your knowledge journey.
            </p>

          </div>


          {/* PROFILE INITIAL */}

          <div
            className="profile-circle"
            title={email || username}
          >
            {userInitial}
          </div>

        </section>


        {/* ===================================================
            ACCOUNT + WORKSPACE
        =================================================== */}

        <section className="account-grid">


          {/* =================================================
              MY ACCOUNT CARD
          ================================================= */}

          <div className="profile-card">

            <div className="card-title">

              <div className="card-icon">
                ◈
              </div>

              <div>

                <h2>
                  My Account
                </h2>

                <p>
                  Account information
                </p>

              </div>

            </div>


            {/* PROFILE DETAILS */}

            <div className="profile-details">


              {/* USERNAME */}

              <div className="detail-item">

                <span>
                  Username
                </span>

                <strong>
                  {username}
                </strong>

              </div>


              {/* EMAIL */}

              {email && (
                <div className="detail-item">

                  <span>
                    Email
                  </span>

                  <strong>
                    {email}
                  </strong>

                </div>
              )}


              {/* ROLE */}

              <div className="detail-item">

                <span>
                  Role
                </span>

                <strong>
                  {formattedRole}
                </strong>

              </div>


              {/* STATUS */}

              <div className="detail-item">

                <span>
                  Account status
                </span>

                <strong className="status">

                  <i></i>

                  Active

                </strong>

              </div>

            </div>

          </div>


          {/* =================================================
              WORKSPACE CARD
          ================================================= */}

          <div className="profile-card">

            <div className="card-title">

              <div className="card-icon">
                ✦
              </div>

              <div>

                <h2>
                  Workspace
                </h2>

                <p>
                  Continue your knowledge journey
                </p>

              </div>

            </div>


            {/* WORKSPACE ACTIONS */}

            <div className="workspace-actions">


              {/* EXPLORE */}

              <Link
                to="/graphs"
                className="workspace-button primary"
              >

                <span>
                  Explore Knowledge Graphs
                </span>

                <span>
                  →
                </span>

              </Link>


              {/* CREATE */}

              <Link
                to="/graphs"
                className="workspace-button secondary"
              >

                <span>
                  Build a KnowledgeGraph
                </span>

                <span>
                  +
                </span>

              </Link>

            </div>

          </div>

        </section>


        {/* ===================================================
            ACTIVITY / HISTORY
        =================================================== */}

        <section className="history-section">


          {/* SECTION HEADING */}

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
                Keep track of your recent activity inside
                MindMesh.
              </p>

            </div>

          </div>


          {/* HISTORY CARD */}

          <div className="history-card">


            {/* =================================================
                LOGIN ACTIVITY
            ================================================= */}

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


            {/* =================================================
                WORKSPACE ACTIVITY
            ================================================= */}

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


            {/* =================================================
                ACCOUNT CREATED
            ================================================= */}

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


        {/* ===================================================
            BOTTOM CTA
        =================================================== */}

        <section className="account-cta">


          {/* CTA TEXT */}

          <div>

            <div className="account-eyebrow">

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


          {/* CTA BUTTON */}

          <Link
            to="/graphs"
            className="cta-button"
          >

            <span>
              Open KnowledgeGraphs
            </span>

            <span>
              →
            </span>

          </Link>

        </section>

      </main>


      {/* =====================================================
          FOOTER
      ===================================================== */}

      <footer className="account-footer">


        {/* FOOTER BRAND */}

        <div className="account-footer-brand">

          <div className="account-logo">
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


        {/* COPYRIGHT */}

        <span>
          © 2026 MindMesh
        </span>

      </footer>

    </div>
  );
}

export default Account;