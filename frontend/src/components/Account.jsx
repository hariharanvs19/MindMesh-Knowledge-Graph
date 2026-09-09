import React from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import "./Account.css";

const Account = () => {
  const navigate = useNavigate();

  const user = useSelector((state) => state.auth?.user);

  const username =
    user?.username ||
    user?.name ||
    localStorage.getItem("username") ||
    "MindMesh User";

  const role =
    user?.role ||
    user?.domainRole ||
    localStorage.getItem("role") ||
    "KNOWLEDGE_ARCHITECT";

  const getRoleName = (value) => {
    if (!value) return "Knowledge Architect";

    return value
      .toLowerCase()
      .split("_")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    localStorage.removeItem("role");

    navigate("/login");
  };

  return (
    <div className="account-page">

      {/* HEADER */}
      <header className="account-header">

        <div
          className="account-logo"
          onClick={() => navigate("/")}
        >
          <div className="account-logo-box">M</div>

          <div className="account-logo-text">
            <div>MindMesh</div>
            <span>KNOWLEDGEGRAPH</span>
          </div>
        </div>

        <nav className="account-nav">
          <button
            className="nav-link"
            onClick={() => navigate("/graphs")}
          >
            Knowledge Graphs
          </button>

          <button
            className="logout-button"
            onClick={handleLogout}
          >
            Sign out
          </button>
        </nav>

      </header>


      {/* MAIN CONTENT */}
      <main className="account-main">

        <section className="account-intro">

          <div>
            <div className="account-badge">
              <span>●</span>
              YOUR KNOWLEDGE. CONNECTED.
            </div>

            <h1>
              Welcome back,
              <br />
              <span>{username}</span>
            </h1>

            <p>
              Your MindMesh knowledge workspace is ready.
              Explore your connected knowledge and continue
              building meaningful relationships between ideas.
            </p>
          </div>

        </section>


        {/* PROFILE + ROLE */}
        <section className="account-grid">

          <div className="account-card profile-card">

            <div className="card-icon">
              M
            </div>

            <div className="card-content">
              <span className="card-label">
                ACCOUNT
              </span>

              <h2>
                {username}
              </h2>

              <p>
                Your personal MindMesh workspace
              </p>
            </div>

          </div>


          <div className="account-card role-card">

            <div className="card-icon role-icon">
              ◆
            </div>

            <div className="card-content">
              <span className="card-label">
                DOMAIN ROLE
              </span>

              <h2>
                {getRoleName(role)}
              </h2>

              <p>
                Your current MindMesh access role
              </p>
            </div>

          </div>

        </section>


        {/* QUICK ACTIONS */}
        <section className="section-block">

          <div className="section-heading">
            <div>
              <span className="section-small-title">
                WORKSPACE
              </span>

              <h2>
                Continue your knowledge journey
              </h2>
            </div>
          </div>


          <div className="action-grid">

            <button
              className="action-card primary-action"
              onClick={() => navigate("/graphs")}
            >
              <div className="action-icon">
                ✦
              </div>

              <div>
                <h3>
                  Knowledge Graphs
                </h3>

                <p>
                  Explore and manage your connected knowledge.
                </p>
              </div>

              <span className="action-arrow">
                →
              </span>
            </button>


            <button
              className="action-card"
              onClick={() => navigate("/graphs")}
            >
              <div className="action-icon">
                +
              </div>

              <div>
                <h3>
                  Build a KnowledgeGraph
                </h3>

                <p>
                  Start connecting ideas, concepts and data.
                </p>
              </div>

              <span className="action-arrow">
                →
              </span>
            </button>

          </div>

        </section>


        {/* HISTORY */}
        <section className="section-block history-section">

          <div className="section-heading">

            <div>
              <span className="section-small-title">
                ACTIVITY
              </span>

              <h2>
                Recent history
              </h2>
            </div>

          </div>


          <div className="history-card">

            <div className="history-item">

              <div className="history-dot">
                ✓
              </div>

              <div className="history-info">
                <h3>
                  Account authenticated
                </h3>

                <p>
                  Successfully signed in to your MindMesh workspace.
                </p>
              </div>

              <span className="history-status">
                Active
              </span>

            </div>


            <div className="history-line" />


            <div className="history-item">

              <div className="history-dot">
                ◆
              </div>

              <div className="history-info">
                <h3>
                  Knowledge workspace
                </h3>

                <p>
                  Your connected knowledge workspace is available.
                </p>
              </div>

              <span className="history-status">
                Ready
              </span>

            </div>


            <div className="history-line" />


            <div className="history-item">

              <div className="history-dot">
                +
              </div>

              <div className="history-info">
                <h3>
                  Continue building
                </h3>

                <p>
                  Create your first KnowledgeGraph or explore existing graphs.
                </p>
              </div>

              <span className="history-status">
                Available
              </span>

            </div>

          </div>

        </section>


        {/* FOOTER MESSAGE */}
        <section className="account-footer-card">

          <div className="footer-symbol">
            M
          </div>

          <div>
            <h3>
              Think. Connect. Discover.
            </h3>

            <p>
              MindMesh transforms scattered information
              into connected knowledge.
            </p>
          </div>

        </section>

      </main>

    </div>
  );
};

export default Account;