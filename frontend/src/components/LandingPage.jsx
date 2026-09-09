import React from "react";
import { useNavigate } from "react-router-dom";
import "./LandingPage.css";

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing-page">

      {/* Header */}
      <header className="landing-header">

        <div
          className="brand"
          onClick={() => navigate("/")}
        >
          <div className="brand-logo">M</div>

          <div className="brand-text">
            <div className="brand-name">MindMesh</div>
            <div className="brand-subtitle">KNOWLEDGEGRAPH</div>
          </div>
        </div>

        <nav className="landing-nav">
          <a href="#features">Features</a>
          <a href="#platform">Platform</a>
          <a href="#about">About</a>
        </nav>

        <div className="header-actions">
          <button
            className="signin-link"
            onClick={() => navigate("/login")}
          >
            Sign in
          </button>

          <button
            className="get-started"
            onClick={() => navigate("/register")}
          >
            Get started
          </button>
        </div>

      </header>

      {/* Main */}
      <main className="landing-main">

        {/* Left Content */}
        <section className="hero-content">

          <div className="hero-badge">
            <span></span>
            INTELLIGENT KNOWLEDGE PLATFORM
          </div>

          <h1>
            Connect ideas.
            <br />
            <span>Build knowledge.</span>
            <br />
            Discover more.
          </h1>

          <p className="hero-description">
            MindMesh KnowledgeGraph helps you transform scattered
            information into connected knowledge. Create, organize
            and explore meaningful relationships between ideas,
            concepts and data.
          </p>

          <div className="hero-actions">

            <button
              className="primary-button"
              onClick={() => navigate("/register")}
            >
              Create your MindMesh
              <span>→</span>
            </button>

            <button
              className="secondary-button"
              onClick={() => navigate("/login")}
            >
              Sign in to your workspace
            </button>

          </div>

          <div className="trust-row">
            <div>
              <span>✓</span>
              Intelligent knowledge mapping
            </div>

            <div>
              <span>✓</span>
              Collaborative research workspace
            </div>

            <div>
              <span>✓</span>
              Secure role-based access
            </div>
          </div>

        </section>

        {/* Right Visual */}
        <section className="hero-visual">

          <div className="visual-window">

            <div className="window-header">
              <div className="window-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>

              <div className="window-title">
                MindMesh KnowledgeGraph
              </div>
            </div>

            <div className="network">

              {/* Connecting Lines */}
              <div className="line line-one"></div>
              <div className="line line-two"></div>
              <div className="line line-three"></div>
              <div className="line line-four"></div>
              <div className="line line-five"></div>
              <div className="line line-six"></div>

              {/* Center */}
              <div className="mindmesh-core">

                <div className="core-logo">M</div>

                <div className="core-title">
                  MindMesh
                </div>

                <div className="core-subtitle">
                  Knowledge
                </div>

              </div>

              {/* Nodes */}
              <div className="knowledge-node node-ai">
                <strong>AI</strong>
                <small>Intelligence</small>
              </div>

              <div className="knowledge-node node-data">
                <strong>DATA</strong>
                <small>Information</small>
              </div>

              <div className="knowledge-node node-research">
                <strong>RESEARCH</strong>
                <small>Knowledge</small>
              </div>

              <div className="knowledge-node node-concept">
                <strong>CONCEPT</strong>
                <small>Relationship</small>
              </div>

              <div className="knowledge-node node-iot">
                <strong>IoT</strong>
                <small>Connected</small>
              </div>

            </div>

          </div>

          <div className="floating-card card-top">
            <span>✦</span>
            Knowledge connected
          </div>

          <div className="floating-card card-bottom">
            <span>✓</span>
            100% organized
          </div>

        </section>

      </main>

      {/* Bottom Section */}
      <section
        className="feature-section"
        id="features"
      >

        <div className="feature-item">
          <div className="feature-icon">✦</div>
          <div>
            <h3>Connect</h3>
            <p>Link ideas and concepts together.</p>
          </div>
        </div>

        <div className="feature-item">
          <div className="feature-icon">◇</div>
          <div>
            <h3>Organize</h3>
            <p>Build structured knowledge networks.</p>
          </div>
        </div>

        <div className="feature-item">
          <div className="feature-icon">◎</div>
          <div>
            <h3>Discover</h3>
            <p>Explore meaningful relationships.</p>
          </div>
        </div>

      </section>

    </div>
  );
}

export default LandingPage;