import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Link,
} from "react-router-dom";

import { Provider } from "react-redux";
import store from "./store";

import Login from "./components/Login";
import Register from "./components/Register";
import GraphList from "./components/graphs/GraphList";

import "./App.css";


/* =========================================================
   LANDING PAGE
   ========================================================= */

function LandingPage() {
  return (
    <div className="landing-page">

      {/* Background Effects */}
      <div className="background-grid"></div>
      <div className="glow glow-one"></div>
      <div className="glow glow-two"></div>
      <div className="glow glow-three"></div>


      {/* =====================================================
          NAVBAR
         ===================================================== */}

      <header className="landing-navbar">

        <Link to="/" className="brand">
          <div className="brand-symbol">
            M
          </div>

          <div className="brand-text">
            <span className="brand-name">MindMesh</span>
            <span className="brand-subtitle">KNOWLEDGEGRAPH</span>
          </div>
        </Link>


        <nav className="landing-nav-links">
          <a href="#features">Features</a>
          <a href="#technology">Technology</a>
          <a href="#about">About</a>
        </nav>


        <div className="navbar-actions">

          <Link
            to="/login"
            className="nav-login"
          >
            Sign In
          </Link>

          <Link
            to="/register"
            className="nav-register"
          >
            Get Started
          </Link>

        </div>

      </header>


      {/* =====================================================
          HERO SECTION
         ===================================================== */}

      <main>

        <section className="hero-section">

          <div className="hero-content">

            <div className="hero-badge">
              <span className="status-dot"></span>
              AI-POWERED KNOWLEDGE PLATFORM
            </div>


            <h1>
              Connect Ideas.
              <br />

              <span className="gradient-text">
                Build Knowledge.
              </span>

              <br />

              Think Beyond.
            </h1>


            <p className="hero-description">
              MindMesh KnowledgeGraph transforms complex information
              into connected, meaningful knowledge. Create, explore
              and collaborate on intelligent knowledge graphs in one
              powerful workspace.
            </p>


            <div className="hero-buttons">

              <Link
                to="/register"
                className="primary-hero-button"
              >
                Start Building
                <span>→</span>
              </Link>


              <Link
                to="/login"
                className="secondary-hero-button"
              >
                Explore MindMesh
              </Link>

            </div>


            <div className="hero-trust">

              <div className="trust-item">
                <span>✦</span>
                Intelligent
              </div>

              <div className="trust-item">
                <span>◈</span>
                Collaborative
              </div>

              <div className="trust-item">
                <span>∞</span>
                Connected
              </div>

            </div>

          </div>


          {/* =================================================
              3D KNOWLEDGE GRAPH VISUAL
             ================================================= */}

          <div className="hero-visual">

            <div className="visual-orbit orbit-large"></div>
            <div className="visual-orbit orbit-medium"></div>
            <div className="visual-orbit orbit-small"></div>


            <div className="floating-node node-one">
              <span>AI</span>
            </div>

            <div className="floating-node node-two">
              <span>IoT</span>
            </div>

            <div className="floating-node node-three">
              <span>DATA</span>
            </div>

            <div className="floating-node node-four">
              <span>IDEA</span>
            </div>


            <div className="connection-line line-one"></div>
            <div className="connection-line line-two"></div>
            <div className="connection-line line-three"></div>
            <div className="connection-line line-four"></div>


            <div className="knowledge-core">

              <div className="core-ring ring-a"></div>
              <div className="core-ring ring-b"></div>

              <div className="core-inner">

                <div className="core-logo">
                  M
                </div>

                <span>MindMesh</span>

              </div>

            </div>


            <div className="data-particle particle-one"></div>
            <div className="data-particle particle-two"></div>
            <div className="data-particle particle-three"></div>
            <div className="data-particle particle-four"></div>

          </div>

        </section>


        {/* =====================================================
            FEATURE SECTION
           ===================================================== */}

        <section
          id="features"
          className="features-section"
        >

          <div className="section-heading">

            <div className="section-label">
              POWERFUL WORKSPACE
            </div>

            <h2>
              Everything you need to
              <span> build knowledge.</span>
            </h2>

            <p>
              Turn disconnected information into an intelligent
              network of ideas, concepts and relationships.
            </p>

          </div>


          <div className="feature-grid">

            <div className="feature-card">

              <div className="feature-icon">
                ◈
              </div>

              <h3>
                Knowledge Graphs
              </h3>

              <p>
                Build structured knowledge graphs and organize
                concepts, information and relationships visually.
              </p>

              <div className="feature-number">
                01
              </div>

            </div>


            <div className="feature-card">

              <div className="feature-icon">
                ⬡
              </div>

              <h3>
                Connected Concepts
              </h3>

              <p>
                Connect related ideas and discover hidden
                relationships across your knowledge network.
              </p>

              <div className="feature-number">
                02
              </div>

            </div>


            <div className="feature-card">

              <div className="feature-icon">
                ◎
              </div>

              <h3>
                Collaborative Research
              </h3>

              <p>
                Work together with your team to create,
                analyze and expand shared knowledge.
              </p>

              <div className="feature-number">
                03
              </div>

            </div>


            <div className="feature-card">

              <div className="feature-icon">
                ✦
              </div>

              <h3>
                Intelligent Discovery
              </h3>

              <p>
                Explore your knowledge ecosystem and uncover
                meaningful patterns between concepts.
              </p>

              <div className="feature-number">
                04
              </div>

            </div>

          </div>

        </section>


        {/* =====================================================
            TECHNOLOGY SECTION
           ===================================================== */}

        <section
          id="technology"
          className="technology-section"
        >

          <div className="technology-content">

            <div className="section-label">
              BUILT FOR THE FUTURE
            </div>

            <h2>
              Your knowledge,
              <br />
              <span>intelligently connected.</span>
            </h2>

            <p>
              MindMesh provides a modern environment for creating
              structured knowledge networks. Organize your ideas,
              connect concepts and transform information into a
              powerful visual knowledge system.
            </p>


            <div className="technology-points">

              <div>
                <span>✓</span>
                Structured knowledge management
              </div>

              <div>
                <span>✓</span>
                Visual relationship mapping
              </div>

              <div>
                <span>✓</span>
                Secure user authentication
              </div>

              <div>
                <span>✓</span>
                Collaborative knowledge development
              </div>

            </div>

          </div>


          <div className="tech-visual">

            <div className="tech-card">

              <div className="tech-card-header">
                <span className="mini-dot"></span>
                KNOWLEDGE NETWORK
              </div>


              <div className="mini-network">

                <div className="mini-node center">
                  MindMesh
                </div>

                <div className="mini-node top">
                  AI
                </div>

                <div className="mini-node left">
                  DATA
                </div>

                <div className="mini-node right">
                  IoT
                </div>

                <div className="mini-node bottom">
                  RESEARCH
                </div>

                <div className="mini-line l1"></div>
                <div className="mini-line l2"></div>
                <div className="mini-line l3"></div>
                <div className="mini-line l4"></div>

              </div>

            </div>

          </div>

        </section>


        {/* =====================================================
            CTA
           ===================================================== */}

        <section
          id="about"
          className="cta-section"
        >

          <div className="cta-glow"></div>

          <div className="cta-content">

            <div className="section-label">
              START YOUR JOURNEY
            </div>

            <h2>
              Build your
              <span> Knowledge Universe.</span>
            </h2>

            <p>
              Create your first KnowledgeGraph and start connecting
              ideas in a smarter way.
            </p>

            <Link
              to="/register"
              className="cta-button"
            >
              Create Your MindMesh
              <span>→</span>
            </Link>

          </div>

        </section>

      </main>


      {/* =====================================================
          FOOTER
         ===================================================== */}

      <footer className="landing-footer">

        <div className="footer-brand">

          <div className="brand-symbol small">
            M
          </div>

          <div>
            <strong>MindMesh</strong>
            <span>KnowledgeGraph</span>
          </div>

        </div>


        <div className="footer-center">
          © 2026 MindMesh. Build knowledge. Connect ideas.
        </div>


        <div className="footer-status">
          <span></span>
          System Ready
        </div>

      </footer>

    </div>
  );
}


/* =========================================================
   APP ROUTER
   ========================================================= */

function App() {

  return (

    <Provider store={store}>

      <BrowserRouter>

        <Routes>

          {/* LANDING PAGE */}
          <Route
            path="/"
            element={<LandingPage />}
          />


          {/* AUTHENTICATION */}
          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/register"
            element={<Register />}
          />


          {/* MAIN APPLICATION */}
          <Route
            path="/graphs"
            element={<GraphList />}
          />


          {/* FALLBACK */}
          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />

        </Routes>

      </BrowserRouter>

    </Provider>

  );
}

export default App;