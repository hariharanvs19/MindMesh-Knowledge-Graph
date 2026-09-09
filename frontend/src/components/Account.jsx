import React from "react";
import { useNavigate } from "react-router-dom";
import "./Account.css";

const Account = () => {
  const navigate = useNavigate();

  const username = localStorage.getItem("username") || "MindMesh User";
  const role = localStorage.getItem("role") || "VIEW_ANALYST";

  const history = [
    {
      title: "Signed in to MindMesh",
      description: "Successfully authenticated into your workspace.",
      time: "Just now",
    },
    {
      title: "KnowledgeGraph workspace accessed",
      description: "Your knowledge workspace was opened.",
      time: "Today",
    },
    {
      title: "Account created",
      description: "Your MindMesh account was successfully created.",
      time: "Recently",
    },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    localStorage.removeItem("role");
    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <div className="account-page">

      {/* HEADER */}
      <header className="account-header">

        <div className="account-brand">
          <div className="account-logo">M</div>

          <div>
            <h2>MindMesh</h2>
            <span>KNOWLEDGEGRAPH</span>
          </div>
        </div>

        <div className="account-header-actions">
          <button
            className="header-link"
            onClick={() => navigate("/graphs")}
          >
            KnowledgeGraph
          </button>

          <button
            className="logout-btn"
            onClick={handleLogout}
          >
            Sign out
          </button>
        </div>

      </header>

      {/* MAIN */}
      <main className="account-main">

        {/* LEFT PROFILE */}
        <section className="profile-section">

          <div className="profile-card">

            <div className="profile-avatar">
              {username.charAt(0).toUpperCase()}
            </div>

            <div className="profile-info">

              <span className="profile-label">
                YOUR MINDMESH ACCOUNT
              </span>

              <h1>
                Welcome back,
                <strong>{username}</strong>
              </h1>

              <p>
                Manage your knowledge workspace and
                review your recent activity.
              </p>

            </div>

          </div>

          {/* ACCOUNT INFORMATION */}
          <div className="info-card">

            <div className="section-heading">
              <div>
                <span>ACCOUNT</span>
                <h2>Profile information</h2>
              </div>
            </div>

            <div className="info-grid">

              <div className="info-item">
                <label>USERNAME</label>
                <p>{username}</p>
              </div>

              <div className="info-item">
                <label>DOMAIN ROLE</label>
                <p>
                  {role
                    .replaceAll("_", " ")
                    .toLowerCase()
                    .replace(/\b\w/g, (char) =>
                      char.toUpperCase()
                    )}
                </p>
              </div>

              <div className="info-item">
                <label>ACCOUNT STATUS</label>
                <p className="active-status">
                  <span></span>
                  Active
                </p>
              </div>

              <div className="info-item">
                <label>ACCESS LEVEL</label>
                <p>Knowledge Workspace</p>
              </div>

            </div>

          </div>

        </section>

        {/* RIGHT SIDE */}
        <section className="history-section">

          <div className="history-heading">

            <div className="history-icon">
              ◷
            </div>

            <div>
              <span>ACTIVITY</span>
              <h2>Recent history</h2>
            </div>

          </div>

          <p className="history-description">
            Keep track of your recent activity inside
            the MindMesh knowledge workspace.
          </p>

          <div className="history-card">

            {history.map((item, index) => (

              <div
                className="history-item"
                key={index}
              >

                <div className="history-dot">
                  ✓
                </div>

                <div className="history-content">

                  <h3>
                    {item.title}
                  </h3>

                  <p>
                    {item.description}
                  </p>

                  <span>
                    {item.time}
                  </span>

                </div>

              </div>

            ))}

          </div>

          <div className="workspace-card">

            <div className="workspace-icon">
              M
            </div>

            <div>
              <span>YOUR KNOWLEDGE SPACE</span>

              <h3>
                Continue exploring MindMesh
              </h3>

              <p>
                Create, connect and explore your
                knowledge graphs.
              </p>
            </div>

            <button
              onClick={() => navigate("/graphs")}
            >
              Open workspace →
            </button>

          </div>

        </section>

      </main>

    </div>
  );
};

export default Account;