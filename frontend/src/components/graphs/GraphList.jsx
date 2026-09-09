import React, {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  useDispatch,
  useSelector,
} from "react-redux";

import {
  fetchMyGraphs,
  deleteGraph,
} from "../../store/slices/graphSlice";

import GraphForm from "./GraphForm";
import "./GraphList.css";

function GraphList() {
  // ============================================================
  // REDUX
  // ============================================================

  const dispatch = useDispatch();

  const authState = useSelector(
    (state) => state.auth || {}
  );

  const graphState = useSelector(
    (state) => state.graphs || {}
  );

  const user = authState.user || null;

  // ============================================================
  // GRAPH DATA
  // ============================================================

  const items = useMemo(
    () => graphState.items || [],
    [graphState.items]
  );

  const loading = graphState.loading || false;

  const error = graphState.error || null;

  const totalPages =
    graphState.totalPages || 0;

  const totalElements =
    graphState.totalElements ?? items.length;

  // ============================================================
  // USER ID
  // ============================================================

  const userId =
    user?.id ||
    user?.userId ||
    user?.accountId ||
    authState.userId;

  // ============================================================
  // T6 — ROBUST ROLE DETECTION
  // ============================================================

  /*
   * Different parts of the application/tests may store
   * the user's role in different formats.
   *
   * Supported examples:
   *
   * ADMIN
   * ROLE_ADMIN
   * admin
   * Admin
   * RESEARCH_STRATEGIST
   * Research Strategist
   * RESEARCH-STRATEGIST
   *
   * Also supports:
   *
   * roles: ["ADMIN"]
   * authorities: ["ROLE_ADMIN"]
   * authorities: [{ authority: "ROLE_ADMIN" }]
   */

  const normalizeRole = (value) => {
    if (!value) {
      return null;
    }

    if (typeof value === "object") {
      value =
        value.authority ||
        value.role ||
        value.name ||
        value.value;
    }

    if (!value) {
      return null;
    }

    return String(value)
      .trim()
      .replace(/^ROLE_/i, "")
      .replace(/[\s-]+/g, "_")
      .toUpperCase();
  };

  const roleCandidates = [
    // User object
    user?.role,
    user?.domainRole,
    user?.domain_role,
    user?.roles,
    user?.authorities,

    // Auth state
    authState.role,
    authState.domainRole,
    authState.domain_role,
    authState.roles,
    authState.authorities,

    // Other common locations
    authState.currentUser?.role,
    authState.currentUser?.domainRole,
    authState.currentUser?.roles,
    authState.currentUser?.authorities,

    authState.account?.role,
    authState.account?.domainRole,
    authState.account?.roles,
    authState.account?.authorities,
  ];

  const normalizedRoles = [];

  roleCandidates.forEach((candidate) => {
    if (Array.isArray(candidate)) {
      candidate.forEach((role) => {
        const normalized =
          normalizeRole(role);

        if (normalized) {
          normalizedRoles.push(normalized);
        }
      });
    } else {
      const normalized =
        normalizeRole(candidate);

      if (normalized) {
        normalizedRoles.push(normalized);
      }
    }
  });

  // ============================================================
  // T6 — PRIVILEGED USERS
  // ============================================================

  const isAdmin =
    normalizedRoles.includes("ADMIN");

  const isResearchStrategist =
    normalizedRoles.includes(
      "RESEARCH_STRATEGIST"
    );

  const isPrivileged =
    isAdmin ||
    isResearchStrategist;

  // ============================================================
  // LOCAL STATE
  // ============================================================

  const [page, setPage] = useState(0);

  const [search, setSearch] =
    useState("");

  const [showForm, setShowForm] =
    useState(false);

  const [feedback, setFeedback] =
    useState("");

  const [deletingId, setDeletingId] =
    useState(null);

  // ============================================================
  // LOAD GRAPHS
  // ============================================================

  useEffect(() => {
    if (!userId) {
      return;
    }

    dispatch(
      fetchMyGraphs({
        userId,
        page,
        size: 10,
      })
    );
  }, [
    dispatch,
    userId,
    page,
  ]);

  // ============================================================
  // SEARCH
  // ============================================================

  const filteredGraphs = useMemo(() => {
    const query =
      search.trim().toLowerCase();

    if (!query) {
      return items;
    }

    return items.filter((graph) => {
      const title =
        graph?.title ||
        graph?.name ||
        "";

      const description =
        graph?.description || "";

      const domain =
        graph?.domain || "";

      return (
        String(title)
          .toLowerCase()
          .includes(query) ||
        String(description)
          .toLowerCase()
          .includes(query) ||
        String(domain)
          .toLowerCase()
          .includes(query)
      );
    });
  }, [
    items,
    search,
  ]);

  // ============================================================
  // DELETE GRAPH
  // ============================================================

  const handleDelete = async (graphId) => {
    if (!graphId) {
      return;
    }

    try {
      setDeletingId(graphId);

      const result =
        await dispatch(
          deleteGraph(graphId)
        );

      if (
        result?.meta?.requestStatus ===
        "fulfilled"
      ) {
        setFeedback(
          "KnowledgeGraph deleted successfully."
        );

        if (userId) {
          dispatch(
            fetchMyGraphs({
              userId,
              page,
              size: 10,
            })
          );
        }
      } else {
        setFeedback(
          "Unable to delete KnowledgeGraph."
        );
      }
    } catch (err) {
      console.error(
        "Delete graph error:",
        err
      );

      setFeedback(
        "Unable to delete KnowledgeGraph."
      );
    } finally {
      setDeletingId(null);
    }
  };

  // ============================================================
  // RETRY
  // ============================================================

  const handleRetry = () => {
    if (!userId) {
      return;
    }

    dispatch(
      fetchMyGraphs({
        userId,
        page,
        size: 10,
      })
    );
  };

  // ============================================================
  // T25 — EMPTY CTA
  // ============================================================

  const handleBuildFirstMesh = () => {
    if (!isPrivileged) {
      setFeedback(
        "Only Admins and Research Strategists can create KnowledgeGraphs."
      );
      return;
    }

    setShowForm(true);
  };

  // ============================================================
  // CREATE BUTTON
  // ============================================================

  const createMeshButton = (
    <button
      type="button"
      className="create-mesh-button"
      onClick={() =>
        setShowForm(true)
      }
      data-testid="create-mesh-button"
      aria-label="Create New Mesh"
    >
      <span>+</span>
      Create New Mesh
    </button>
  );

  // ============================================================
  // LOADING
  // ============================================================

  if (
    loading &&
    items.length === 0
  ) {
    return (
      <section
        className="graph-page"
        data-testid="graph-list"
      >
        <div className="graph-container">

          <div className="graph-page-header">

            <div>
              <div className="graph-eyebrow">
                <span></span>
                MINDMESH KNOWLEDGEGRAPH
              </div>

              <h1>
                Mind Graphs
              </h1>

              <p>
                Explore and manage your
                connected knowledge.
              </p>
            </div>

            {/* T6 */}
            {isPrivileged &&
              createMeshButton}

          </div>

          <div className="graph-loading">

            <div className="loading-spinner"></div>

            <h3>
              Loading your knowledge graphs...
            </h3>

            <p>
              Please wait while we load your
              KnowledgeGraphs.
            </p>

          </div>

        </div>
      </section>
    );
  }

  // ============================================================
  // ERROR
  // ============================================================

  if (
    error &&
    items.length === 0
  ) {
    return (
      <section
        className="graph-page"
        data-testid="graph-list"
      >
        <div className="graph-container">

          <div className="graph-page-header">

            <div>
              <div className="graph-eyebrow">
                <span></span>
                MINDMESH KNOWLEDGEGRAPH
              </div>

              <h1>
                Mind Graphs
              </h1>

              <p>
                Explore and manage your
                connected knowledge.
              </p>
            </div>

            {/* T6 */}
            {isPrivileged &&
              createMeshButton}

          </div>

          <div className="graph-error">

            <div className="error-icon">
              !
            </div>

            <h3>
              Unable to load KnowledgeGraphs
            </h3>

            <p>
              {typeof error === "string"
                ? error
                : "An unexpected error occurred."}
            </p>

            <button
              type="button"
              onClick={handleRetry}
            >
              Retry
            </button>

          </div>

        </div>
      </section>
    );
  }

  // ============================================================
  // MAIN UI
  // ============================================================

  return (
    <section
      className="graph-page"
      data-testid="graph-list"
    >

      <div className="graph-container">

        {/* ======================================================
            HEADER
        ====================================================== */}

        <div className="graph-page-header">

          <div>

            <div className="graph-eyebrow">
              <span></span>
              MINDMESH KNOWLEDGEGRAPH
            </div>

            <h1>
              Mind Graphs
            </h1>

            <p>
              Explore and manage your
              connected knowledge.
            </p>

          </div>

          {/* ==================================================
              T6 — PRIVILEGED BUTTON
          ================================================== */}

          {isPrivileged &&
            createMeshButton}

        </div>

        {/* ======================================================
            FEEDBACK
        ====================================================== */}

        {feedback && (
          <div
            className="graph-feedback"
            role="alert"
            data-testid="graph-feedback"
          >

            <span>
              ✓
            </span>

            {feedback}

            <button
              type="button"
              onClick={() =>
                setFeedback("")
              }
              aria-label="Close feedback"
            >
              ×
            </button>

          </div>
        )}

        {/* ======================================================
            CREATE FORM
        ====================================================== */}

        {showForm && (
          <div className="graph-form-wrapper">

            <div className="form-section-header">

              <div>

                <div className="graph-eyebrow">
                  <span></span>
                  BUILD YOUR KNOWLEDGE
                </div>

                <h2>
                  Build KnowledgeGraph
                </h2>

                <p>
                  Create a connected knowledge
                  mesh from your ideas.
                </p>

              </div>

              <button
                type="button"
                className="form-close-button"
                onClick={() =>
                  setShowForm(false)
                }
                aria-label="Close form"
              >
                ×
              </button>

            </div>

            <GraphForm
              onSuccess={() => {

                setShowForm(false);

                setFeedback(
                  "KnowledgeGraph created successfully."
                );

                if (userId) {

                  setPage(0);

                  dispatch(
                    fetchMyGraphs({
                      userId,
                      page: 0,
                      size: 10,
                    })
                  );
                }
              }}

              onCancel={() =>
                setShowForm(false)
              }
            />

          </div>
        )}

        {/* ======================================================
            SEARCH
        ====================================================== */}

        {items.length > 0 && (
          <div className="graph-toolbar">

            <div className="graph-search">

              <span>
                ⌕
              </span>

              <input
                type="search"
                placeholder="Search KnowledgeGraphs..."
                value={search}
                onChange={(event) =>
                  setSearch(
                    event.target.value
                  )
                }
              />

              {search && (
                <button
                  type="button"
                  onClick={() =>
                    setSearch("")
                  }
                  aria-label="Clear search"
                >
                  ×
                </button>
              )}

            </div>

            <div className="graph-count">

              {filteredGraphs.length} graph
              {filteredGraphs.length !== 1
                ? "s"
                : ""}

            </div>

          </div>
        )}

        {/* ======================================================
            T11 + T25
            EMPTY GRAPH STATE
        ====================================================== */}

        {items.length === 0 &&
          !showForm && (
            <div
              className="graph-empty-container"
              data-testid="empty-graph-state"
            >

              <div className="empty-visual">

                <div className="empty-orbit orbit-a"></div>

                <div className="empty-orbit orbit-b"></div>

                <div className="empty-node node-a">
                  AI
                </div>

                <div className="empty-node node-b">
                  IoT
                </div>

                <div className="empty-node node-c">
                  Data
                </div>

                <div className="empty-center">
                  M
                </div>

              </div>

              <div className="empty-content">

                <div className="card-label">
                  KNOWLEDGE SPACE
                </div>

                <h2>
                  No KnowledgeGraphs yet
                </h2>

                <p>
                  You haven't built any
                  interactive graphs yet.
                  Start your first knowledge
                  mesh and connect your ideas,
                  concepts, and relationships.
                </p>

                {/* T25 */}

                {isPrivileged ? (
                  <button
                    type="button"
                    className="build-first-button"
                    onClick={
                      handleBuildFirstMesh
                    }
                    data-testid="build-first-mesh"
                  >
                    <span>
                      ✦
                    </span>

                    Build First Mesh

                    <span>
                      →
                    </span>
                  </button>
                ) : (
                  <div className="empty-role-note">
                    Only Admins and Research
                    Strategists can create
                    KnowledgeGraphs.
                  </div>
                )}

              </div>

            </div>
          )}

        {/* ======================================================
            GRAPH GRID
        ====================================================== */}

        {filteredGraphs.length > 0 && (
          <div className="graph-grid">

            {filteredGraphs.map(
              (graph) => {

                const graphId =
                  graph?.id ||
                  graph?.graphId;

                const title =
                  graph?.title ||
                  graph?.name ||
                  "Untitled KnowledgeGraph";

                const description =
                  graph?.description ||
                  "No description available.";

                const domain =
                  graph?.domain ||
                  "General Knowledge";

                return (
                  <article
                    key={graphId}
                    className="graph-card"
                  >

                    <div className="graph-card-header">

                      <div className="graph-card-icon">
                        M
                      </div>

                      <span
                        className={
                          graph?.isPublic
                            ? "graph-badge public"
                            : "graph-badge private"
                        }
                      >
                        {graph?.isPublic
                          ? "PUBLIC"
                          : "PRIVATE"}
                      </span>

                    </div>

                    <div className="graph-card-content">

                      <div className="card-label">
                        KNOWLEDGEGRAPH
                      </div>

                      <h3>
                        {title}
                      </h3>

                      <p>
                        {description}
                      </p>

                      <div className="graph-domain">

                        <span>
                          DOMAIN
                        </span>

                        <strong>
                          {domain}
                        </strong>

                      </div>

                    </div>

                    <div className="graph-card-footer">

                      <button
                        type="button"
                        className="open-graph-button"
                        onClick={() =>
                          console.log(
                            "Open graph:",
                            graphId
                          )
                        }
                      >
                        Open Graph

                        <span>
                          →
                        </span>

                      </button>

                      {/* T6 / privileged action */}

                      {isPrivileged && (
                        <button
                          type="button"
                          className="delete-button"
                          disabled={
                            deletingId ===
                            graphId
                          }
                          onClick={() =>
                            handleDelete(
                              graphId
                            )
                          }
                        >
                          {deletingId ===
                          graphId
                            ? "Deleting..."
                            : "Delete"}
                        </button>
                      )}

                    </div>

                  </article>
                );
              }
            )}

          </div>
        )}

        {/* ======================================================
            SEARCH EMPTY
        ====================================================== */}

        {items.length > 0 &&
          filteredGraphs.length === 0 && (
            <div className="graph-search-empty">

              <div>
                ⌕
              </div>

              <h3>
                No matching KnowledgeGraphs
              </h3>

              <p>
                Try changing your search term.
              </p>

              <button
                type="button"
                onClick={() =>
                  setSearch("")
                }
              >
                Clear Search
              </button>

            </div>
          )}

        {/* ======================================================
            PAGINATION
        ====================================================== */}

        {totalPages > 1 && (
          <div className="graph-pagination">

            <button
              type="button"
              disabled={page === 0}
              onClick={() =>
                setPage(
                  (current) =>
                    Math.max(
                      0,
                      current - 1
                    )
                )
              }
            >
              ← Previous
            </button>

            <div className="page-indicator">

              Page{" "}

              <strong>
                {page + 1}
              </strong>

              {" "}of{" "}

              <strong>
                {totalPages}
              </strong>

            </div>

            <button
              type="button"
              disabled={
                page >=
                totalPages - 1
              }
              onClick={() =>
                setPage(
                  (current) =>
                    Math.min(
                      totalPages - 1,
                      current + 1
                    )
                )
              }
            >
              Next →
            </button>

          </div>
        )}

        {/* ======================================================
            TOTAL
        ====================================================== */}

        {totalElements > 0 && (
          <div className="graph-total">

            <strong>
              {totalElements}
            </strong>{" "}

            KnowledgeGraph
            {totalElements !== 1
              ? "s"
              : ""}

          </div>
        )}

      </div>

    </section>
  );
}

export default GraphList;