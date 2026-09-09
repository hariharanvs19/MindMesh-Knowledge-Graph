import React from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Link,
  useNavigate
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
    <div className="mm-landing">

      {/* HEADER */}
      <header className="mm-navbar">

        <Link to="/" className="mm-brand">

          <div className="mm-logo">
            M
          </div>

          <div className="mm-brand-text">
            <strong>MindMesh</strong>
            <span>KNOWLEDGEGRAPH</span>
          </div>

        </Link>


        <nav className="mm-nav">

          <a href="#features">
            Features
          </a>

          <a href="#platform">
            Platform
          </a>

          <a href="#about">
            About
          </a>

        </nav>


        <div className="mm-nav-actions">

          <Link
            to="/login"
            className="mm-signin"
          >
            Sign in
          </Link>

          <Link
            to="/register"
            className="mm-get-started"
          >
            Get started
          </Link>

        </div>

      </header>


      {/* HERO */}
      <section className="mm-hero">

        <div className="mm-hero-left">

          <div className="mm-eyebrow">

            <span></span>

            INTELLIGENT KNOWLEDGE PLATFORM

          </div>


          <h1>

            Connect ideas.

            <br />

            <span>
              Build knowledge.
            </span>

            <br />

            Discover more.

          </h1>


          <p className="mm-hero-description">

            MindMesh KnowledgeGraph helps you transform
            scattered information into connected knowledge.
            Create, organize and explore meaningful
            relationships between ideas, concepts and data.

          </p>


          <div className="mm-signup-box">

            <label>
              Work email
            </label>

            <input
              type="email"
              placeholder="you@company.com"
            />

            <p>
              Start building your knowledge network today.
            </p>


            <Link
              to="/register"
              className="mm-main-button"
            >

              Create your MindMesh

              <span>
                →
              </span>

            </Link>


            <div className="mm-login-text">

              Already have an account?

              <Link to="/login">
                Sign in
              </Link>

            </div>

          </div>

        </div>


        {/* HERO GRAPH */}
        <div className="mm-hero-right">

          <div className="mm-graph-window">

            <div className="mm-window-top">

              <div className="mm-window-dots">

                <i></i>
                <i></i>
                <i></i>

              </div>

              <span>
                MindMesh KnowledgeGraph
              </span>

            </div>


            <div className="mm-graph-area">

              <div className="mm-connection c1"></div>
              <div className="mm-connection c2"></div>
              <div className="mm-connection c3"></div>
              <div className="mm-connection c4"></div>
              <div className="mm-connection c5"></div>
              <div className="mm-connection c6"></div>


              {/* CENTER NODE */}
              <div className="mm-node mm-center">

                <div className="mm-node-icon">
                  M
                </div>

                <strong>
                  MindMesh
                </strong>

                <small>
                  Knowledge
                </small>

              </div>


              {/* AI */}
              <div className="mm-node mm-node-ai">

                <b>
                  AI
                </b>

                <small>
                  Intelligence
                </small>

              </div>


              {/* DATA */}
              <div className="mm-node mm-node-data">

                <b>
                  DATA
                </b>

                <small>
                  Information
                </small>

              </div>


              {/* IOT */}
              <div className="mm-node mm-node-iot">

                <b>
                  IoT
                </b>

                <small>
                  Connected
                </small>

              </div>


              {/* RESEARCH */}
              <div className="mm-node mm-node-research">

                <b>
                  RESEARCH
                </b>

                <small>
                  Knowledge
                </small>

              </div>


              {/* CONCEPT */}
              <div className="mm-node mm-node-concept">

                <b>
                  CONCEPT
                </b>

                <small>
                  Relationship
                </small>

              </div>


              <div className="mm-floating-card card-ai">

                <span>
                  ✦
                </span>

                Intelligent

              </div>


              <div className="mm-floating-card card-connect">

                <span>
                  ◈
                </span>

                Connected

              </div>

            </div>

          </div>


          <div className="mm-floating-badge badge-top">

            <span>
              ●
            </span>

            Knowledge connected

          </div>


          <div className="mm-floating-badge badge-bottom">

            <span>
              ✓
            </span>

            100% organized

          </div>

        </div>

      </section>


      {/* TRUST */}
      <section className="mm-trust">

        <span>
          BUILT FOR PEOPLE WHO WORK WITH KNOWLEDGE
        </span>


        <div className="mm-trust-items">

          <div>
            <b>Research</b>
          </div>

          <div>
            <b>Engineering</b>
          </div>

          <div>
            <b>Education</b>
          </div>

          <div>
            <b>Innovation</b>
          </div>

          <div>
            <b>Teams</b>
          </div>

        </div>

      </section>


      {/* FEATURES */}
      <section
        id="features"
        className="mm-features"
      >

        <div className="mm-section-heading">

          <div className="mm-eyebrow">

            <span></span>

            POWERFUL BY DESIGN

          </div>


          <h2>

            Everything your knowledge

            <br />

            <span>
              needs to stay connected.
            </span>

          </h2>


          <p>

            One workspace for creating, organizing and
            exploring your knowledge ecosystem.

          </p>

        </div>


        <div className="mm-feature-grid">


          {/* FEATURE 1 */}
          <div className="mm-feature-card">

            <div className="mm-feature-icon">
              ◈
            </div>

            <h3>
              Knowledge Graphs
            </h3>

            <p>

              Create visual knowledge structures that
              connect concepts, ideas and information.

            </p>

            <span className="mm-feature-number">
              01
            </span>

          </div>


          {/* FEATURE 2 */}
          <div className="mm-feature-card">

            <div className="mm-feature-icon">
              ⬡
            </div>

            <h3>
              Connected Concepts
            </h3>

            <p>

              Build relationships between concepts and
              reveal how your knowledge fits together.

            </p>

            <span className="mm-feature-number">
              02
            </span>

          </div>


          {/* FEATURE 3 */}
          <div className="mm-feature-card">

            <div className="mm-feature-icon">
              ◎
            </div>

            <h3>
              Collaboration
            </h3>

            <p>

              Work with your team to build and expand
              shared knowledge.

            </p>

            <span className="mm-feature-number">
              03
            </span>

          </div>


          {/* FEATURE 4 */}
          <div className="mm-feature-card">

            <div className="mm-feature-icon">
              ✦
            </div>

            <h3>
              Intelligent Discovery
            </h3>

            <p>

              Explore connections and discover meaningful
              relationships hidden within your information.

            </p>

            <span className="mm-feature-number">
              04
            </span>

          </div>

        </div>

      </section>


      {/* PLATFORM */}
      <section
        id="platform"
        className="mm-platform"
      >

        <div className="mm-platform-visual">

          <div className="mm-platform-card">

            <div className="mm-platform-header">

              <span></span>

              Knowledge Network

            </div>


            <div className="mm-mini-network">

              <div className="mini-center">
                M
              </div>


              <div className="mini-node mini-one">
                AI
              </div>


              <div className="mini-node mini-two">
                DATA
              </div>


              <div className="mini-node mini-three">
                IoT
              </div>


              <div className="mini-node mini-four">
                RESEARCH
              </div>


              <div className="mini-line ml1"></div>

              <div className="mini-line ml2"></div>

              <div className="mini-line ml3"></div>

              <div className="mini-line ml4"></div>

            </div>

          </div>

        </div>


        <div className="mm-platform-content">

          <div className="mm-eyebrow">

            <span></span>

            ONE CONNECTED WORKSPACE

          </div>


          <h2>

            Your knowledge is a

            <span>
              network.
            </span>

          </h2>


          <p>

            MindMesh gives you a structured environment
            to organize your knowledge and visualize the
            relationships between the things that matter.

          </p>


          <div className="mm-check-list">

            <div>

              <span>
                ✓
              </span>

              Create KnowledgeGraphs

            </div>


            <div>

              <span>
                ✓
              </span>

              Organize concepts

            </div>


            <div>

              <span>
                ✓
              </span>

              Connect relationships

            </div>


            <div>

              <span>
                ✓
              </span>

              Collaborate with your team

            </div>

          </div>


          <Link
            to="/register"
            className="mm-outline-button"
          >

            Start building

            <span>
              →
            </span>

          </Link>

        </div>

      </section>


      {/* FINAL CTA */}
      <section
        id="about"
        className="mm-final-cta"
      >

        <div className="mm-cta-glow"></div>


        <div className="mm-cta-content">

          <div className="mm-eyebrow">

            <span></span>

            START TODAY

          </div>


          <h2>

            Turn information into

            <br />

            <span>
              connected knowledge.
            </span>

          </h2>


          <p>

            Build your first MindMesh KnowledgeGraph
            and start discovering connections.

          </p>


          <div className="mm-cta-buttons">

            <Link
              to="/register"
              className="mm-main-button"
            >

              Create your MindMesh

              <span>
                →
              </span>

            </Link>


            <Link
              to="/login"
              className="mm-outline-button"
            >
              Sign in
            </Link>

          </div>

        </div>

      </section>


      {/* FOOTER */}
      <footer className="mm-footer">

        <div className="mm-footer-brand">

          <div className="mm-logo">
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


        <div className="mm-footer-links">

          <a href="#features">
            Features
          </a>

          <a href="#platform">
            Platform
          </a>

          <a href="#about">
            About
          </a>

        </div>


        <div className="mm-footer-copy">

          © 2026 MindMesh

        </div>

      </footer>

    </div>
  );
}


/* =========================================================
   ACCOUNT PAGE
========================================================= */

function Account() {

  const navigate = useNavigate();


  const username =
    localStorage.getItem("username") || "User";


  const role =
    localStorage.getItem("role") || "VIEW_ANALYST";


  const email =
    localStorage.getItem("email") || "Not available";


  /* =====================================================
     LOGOUT
  ===================================================== */

  const handleLogout = () => {

    localStorage.removeItem("accessToken");
    localStorage.removeItem("username");
    localStorage.removeItem("role");
    localStorage.removeItem("email");
    localStorage.removeItem("userId");

    navigate("/login");

  };


  return (

    <div className="mm-account-page">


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


        <div className="mm-nav-actions">

          <Link
            to="/graphs"
            className="mm-signin"
          >
            Knowledge Graphs
          </Link>


          <button
            onClick={handleLogout}
            className="mm-get-started"
          >
            Sign out
          </button>

        </div>

      </header>


      {/* MAIN ACCOUNT CONTENT */}
      <main className="mm-account-main">


        <div className="mm-account-eyebrow">

          <span></span>

          YOUR KNOWLEDGE WORKSPACE

        </div>


        <h1>

          Welcome back,

          <br />

          <span>
            {username}
          </span>

        </h1>


        <p className="mm-account-description">

          Manage your MindMesh knowledge workspace,
          explore your activity and continue building
          connected knowledge.

        </p>


        <div className="mm-account-grid">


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

                {role
                  .replaceAll("_", " ")
                  .replace(/\b\w/g, (char) =>
                    char.toUpperCase()
                  )
                }

              </h2>


              <p>
                Your current MindMesh access role.
              </p>

            </div>

          </div>


          {/* KNOWLEDGE GRAPH */}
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
                Open graphs →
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

        </div>


        {/* HISTORY */}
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


            <div>

              <strong>
                Successful login
              </strong>


              <p>

                You successfully signed in to MindMesh.

              </p>

            </div>


            <span>
              Just now
            </span>

          </div>


          {/* HISTORY ITEM 2 */}
          <div className="mm-history-item">

            <div className="mm-history-icon">
              ◈
            </div>


            <div>

              <strong>
                Knowledge workspace
              </strong>


              <p>

                Your knowledge workspace is ready.

              </p>

            </div>


            <span>
              Today
            </span>

          </div>


          {/* HISTORY ITEM 3 */}
          <div className="mm-history-item">

            <div className="mm-history-icon">
              ✦
            </div>


            <div>

              <strong>
                MindMesh account
              </strong>


              <p>

                Continue exploring connected knowledge.

              </p>

            </div>


            <span>
              Today
            </span>

          </div>

        </section>

      </main>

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


          {/* LOGIN */}
          <Route
            path="/login"
            element={<Login />}
          />


          {/* REGISTER */}
          <Route
            path="/register"
            element={<Register />}
          />


          {/* ACCOUNT */}
          <Route
            path="/account"
            element={<Account />}
          />


          {/* KNOWLEDGE GRAPHS */}
          <Route
            path="/graphs"
            element={<GraphList />}
          />


          {/* UNKNOWN ROUTE */}
          <Route
            path="*"
            element={
              <Navigate
                to="/"
                replace
              />
            }
          />

        </Routes>

      </BrowserRouter>

    </Provider>

  );
}


/* =========================================================
   DEFAULT EXPORT
========================================================= */

export default App;