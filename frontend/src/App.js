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


  const handleLogout = () => {

    localStorage.removeItem("accessToken");
    localStorage.removeItem("username");
    localStorage.removeItem("role");
    localStorage.removeItem("email");
    localStorage.removeItem("userId");

    navigate("/login");
  };


  const formattedRole = role
    .replace(/_/g, " ")
    .toLowerCase()
    .replace(/\b\w/g, (letter) =>
      letter.toUpperCase()
    );


  return (

    <div className="mm-account-page">

      {/* =================================================
          NAVBAR
      ================================================= */}

      <header className="mm-account-navbar">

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


        <div className="mm-account-nav-actions">

          <Link
            to="/graphs"
            className="mm-account-graph-link"
          >
            Knowledge Graphs
          </Link>


          <button
            type="button"
            onClick={handleLogout}
            className="mm-account-logout"
          >
            Sign out
          </button>

        </div>

      </header>



      {/* =================================================
          MAIN
      ================================================= */}

      <main className="mm-account-main">


        {/* =================================================
            WELCOME
        ================================================= */}

        <section className="mm-account-hero">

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

        </section>



        {/* =================================================
            DASHBOARD CARDS
        ================================================= */}

        <section className="mm-account-grid">


          {/* PROFILE CARD */}

          <div className="mm-account-card">

            <div className="mm-account-card-top">

              <div className="mm-account-card-icon">
                M
              </div>

              <span className="mm-card-number">
                01
              </span>

            </div>


            <div className="mm-card-label">
              ACCOUNT
            </div>


            <h2>
              {username}
            </h2>


            <p>
              {email}
            </p>


            <div className="mm-card-line"></div>


            <div className="mm-card-status">

              <span className="mm-status-dot"></span>

              Account active

            </div>

          </div>



          {/* ROLE CARD */}

          <div className="mm-account-card">

            <div className="mm-account-card-top">

              <div className="mm-account-card-icon">
                ◈
              </div>

              <span className="mm-card-number">
                02
              </span>

            </div>


            <div className="mm-card-label">
              DOMAIN ROLE
            </div>


            <h2>
              {formattedRole}
            </h2>


            <p>
              Your current MindMesh access role.
            </p>


            <div className="mm-card-line"></div>


            <div className="mm-role-badge">
              Role based access
            </div>

          </div>



          {/* KNOWLEDGE GRAPH CARD */}

          <div className="mm-account-card mm-account-card-highlight">

            <div className="mm-account-card-top">

              <div className="mm-account-card-icon">
                ⬡
              </div>

              <span className="mm-card-number">
                03
              </span>

            </div>


            <div className="mm-card-label">
              KNOWLEDGE
            </div>


            <h2>
              Knowledge Graphs
            </h2>


            <p>
              Create, explore and manage your
              connected knowledge.
            </p>


            <Link
              to="/graphs"
              className="mm-card-button"
            >
              Open graphs
              <span>→</span>
            </Link>

          </div>



          {/* ACTIVITY CARD */}

          <div className="mm-account-card">

            <div className="mm-account-card-top">

              <div className="mm-account-card-icon">
                ◎
              </div>

              <span className="mm-card-number">
                04
              </span>

            </div>


            <div className="mm-card-label">
              ACTIVITY
            </div>


            <h2>
              Recent History
            </h2>


            <p>
              View your recent MindMesh
              workspace activity.
            </p>


            <div className="mm-card-line"></div>


            <div className="mm-activity-indicator">

              <span>
                ●
              </span>

              Workspace ready

            </div>

          </div>


        </section>



        {/* =================================================
            HISTORY SECTION
        ================================================= */}

        <section className="mm-history">


          <div className="mm-history-header">

            <div>

              <div className="mm-card-label">
                KNOWLEDGE ACTIVITY
              </div>

              <h2>
                Your History
              </h2>

            </div>


            <div className="mm-history-status">

              <span></span>

              Active

            </div>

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



        {/* =================================================
            BOTTOM CTA
        ================================================= */}

        <section className="mm-account-cta">

          <div>

            <div className="mm-card-label">
              KEEP BUILDING
            </div>

            <h2>
              Turn your ideas into
              <span> connected knowledge.</span>
            </h2>

            <p>
              Start creating your first KnowledgeGraph
              and connect the ideas that matter.
            </p>

          </div>


          <Link
            to="/graphs"
            className="mm-account-cta-button"
          >
            Explore Knowledge Graphs
            <span>→</span>
          </Link>

        </section>


      </main>



      {/* =================================================
          FOOTER
      ================================================= */}

      <footer className="mm-account-footer">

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


        <div className="mm-account-footer-copy">
          © 2026 MindMesh. Connected knowledge workspace.
        </div>

      </footer>


    </div>

  );
}