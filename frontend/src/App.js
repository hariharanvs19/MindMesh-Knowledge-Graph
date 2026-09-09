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


  const formattedRole = role
    .replaceAll("_", " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());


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

      {/* =================================================
          NAVBAR
      ================================================= */}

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


        <div className="mm-account-nav">

          <Link
            to="/graphs"
            className="mm-account-nav-link"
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


      {/* =================================================
          ACCOUNT HERO
      ================================================= */}

      <main className="mm-account-main">

        <section className="mm-account-hero">

          <div className="mm-account-hero-content">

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

          </div>


          {/* STATUS CARD */}

          <div className="mm-account-status-card">

            <div className="mm-status-dot"></div>

            <div>

              <span>
                WORKSPACE STATUS
              </span>

              <strong>
                Active
              </strong>

            </div>

          </div>

        </section>


        {/* =================================================
            ACCOUNT CARDS
        ================================================= */}

        <section className="mm-account-grid">


          {/* ACCOUNT */}

          <div className="mm-account-card">

            <div className="mm-account-card-top">

              <div className="mm-account-card-icon">
                M
              </div>

              <span className="mm-card-label">
                ACCOUNT
              </span>

            </div>


            <h2>
              {username}
            </h2>


            <p>
              {email}
            </p>


            <div className="mm-card-footer">

              <span>
                Account owner
              </span>

              <span className="mm-card-arrow">
                →
              </span>

            </div>

          </div>


          {/* ROLE */}

          <div className="mm-account-card">

            <div className="mm-account-card-top">

              <div className="mm-account-card-icon purple">
                ◈
              </div>

              <span className="mm-card-label">
                DOMAIN ROLE
              </span>

            </div>


            <h2>
              {formattedRole}
            </h2>


            <p>
              Your current MindMesh access role.
            </p>


            <div className="mm-card-footer">

              <span>
                Role-based access
              </span>

              <span className="mm-role-badge">
                Active
              </span>

            </div>

          </div>


          {/* KNOWLEDGE */}

          <div className="mm-account-card mm-account-card-featured">

            <div className="mm-account-card-top">

              <div className="mm-account-card-icon pink">
                ⬡
              </div>

              <span className="mm-card-label">
                KNOWLEDGE
              </span>

            </div>


            <h2>
              Knowledge Graphs
            </h2>


            <p>
              Create, organize and manage your
              connected knowledge.
            </p>


            <Link
              to="/graphs"
              className="mm-card-button"
            >
              Open Knowledge Graphs
              <span>→</span>
            </Link>

          </div>


          {/* ACTIVITY */}

          <div className="mm-account-card">

            <div className="mm-account-card-top">

              <div className="mm-account-card-icon blue">
                ◎
              </div>

              <span className="mm-card-label">
                ACTIVITY
              </span>

            </div>


            <h2>
              Recent History
            </h2>


            <p>
              View your recent MindMesh
              workspace activity.
            </p>


            <div className="mm-card-footer">

              <span>
                Activity tracking
              </span>

              <span className="mm-card-arrow">
                →
              </span>

            </div>

          </div>

        </section>


        {/* =================================================
            KNOWLEDGE ACTIVITY
        ================================================= */}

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


            <div className="mm-history-active">

              <span></span>

              Active

            </div>

          </div>


          {/* HISTORY 1 */}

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


          {/* HISTORY 2 */}

          <div className="mm-history-item">

            <div className="mm-history-icon purple">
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


          {/* HISTORY 3 */}

          <div className="mm-history-item">

            <div className="mm-history-icon pink">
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


        {/* =================================================
            BOTTOM CTA
        ================================================= */}

        <section className="mm-account-cta">

          <div>

            <span className="mm-card-label">
              READY TO EXPLORE?
            </span>

            <h2>
              Build your knowledge network.
            </h2>

            <p>
              Start creating connections between your
              ideas, concepts and information.
            </p>

          </div>


          <Link
            to="/graphs"
            className="mm-main-button"
          >
            Open Knowledge Graphs
            <span>→</span>
          </Link>

        </section>

      </main>


      {/* =================================================
          FOOTER
      ================================================= */}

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


        <div className="mm-footer-copy">
          © 2026 MindMesh
        </div>

      </footer>

    </div>

  );
}