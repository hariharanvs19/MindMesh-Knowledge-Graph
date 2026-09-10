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
  createGraph,
  deleteGraph,
} from "../../store/slices/graphSlice";

import EmptyState from "../common/EmptyState";
import GraphForm from "./GraphForm";
import "./GraphList.css";

const GraphList = () => {
  const dispatch = useDispatch();

  // ============================================================
  // REDUX STATE
  // ============================================================

  const authState = useSelector(
    (state) => state.auth || {}
  );

  const graphState = useSelector(
    (state) => state.graphs || {}
  );

  const user = authState.user || null;

  const loading =
    graphState.loading || false;

  const error =
    graphState.error || null;

  const totalPages =
    graphState.totalPages || 0;

  const totalElements =
    graphState.totalElements ?? 0;

  // ============================================================
  // GRAPH ITEMS
  // ============================================================

  const items = useMemo(
    () => graphState.items || [],
    [graphState.items]
  );

  // ============================================================
  // USER ID
  // ============================================================

  const userId =
    user?.id ||
    user?.userId ||
    user?.accountId ||
    authState.userId ||
    null;

  // ============================================================
  // USER ROLE
  // ============================================================

  /*
   * IMPORTANT:
   * Login system is NOT changed.
   * We only read the role already available.
   */

  const reduxRole =
    user?.role ||
    user?.domainRole ||
    user?.domain_role ||
    authState.role ||
    authState.domainRole ||
    authState.domain_role ||
    "";

  const storedRole =
    localStorage.getItem("role") ||
    localStorage.getItem("domainRole") ||
    localStorage.getItem("domain_role") ||
    "";

  const role =
    reduxRole || storedRole;

  // ============================================================
  // NORMALIZE ROLE
  // ============================================================

  const normalizedRole = String(role)
    .trim()
    .replace(/^ROLE_/i, "")
    .replace(/\s+/g, "_")
    .toUpperCase();

  // ============================================================
  // CREATE PERMISSION
  // ============================================================

  /*
   * DO NOT CHANGE THIS LOGIC.
   *
   * These roles are allowed to create graphs.
   */

  const isPrivileged =
    normalizedRole === "ADMIN" ||
    normalizedRole === "RESEARCH_STRATEGIST" ||
    normalizedRole === "KNOWLEDGE_ARCHITECT";

  // ============================================================
  // LOCAL STATE
  // ============================================================

  const [page, setPage] =
    useState(0);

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
  // SEARCH / FILTER
  // ============================================================

  const filteredGraphs = useMemo(() => {
    const query = search
      .trim()
      .toLowerCase();

    if (!query) {
      return items;
    }

    return items.filter((graph) => {
      const title =
        graph?.title ||
        graph?.name ||
        "";

      const description =
        graph?.description ||
        "";

      const domain =
        graph?.domain ||
        graph?.domainName ||
        "";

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
  // OPEN CREATE FORM
  // ============================================================

  const handleOpenCreateForm = () => {
    if (!isPrivileged) {
      setFeedback(
        "Only privileged users can create KnowledgeGraphs."
      );

      return;
    }

    setFeedback("");
    setShowForm(true);
  };

  // ============================================================
  // CREATE GRAPH
  // ============================================================

  const handleCreateGraph = async (graph) => {
    try {
      setFeedback("");

      const result =
        await dispatch(
          createGraph(graph)
        );

      if (
        result?.meta?.requestStatus ===
        "fulfilled"
      ) {
        setFeedback(
          result.payload?.message ||
          "KnowledgeGraph created successfully."
        );

        setShowForm(false);

        setPage(0);

        if (userId) {
          dispatch(
            fetchMyGraphs({
              userId,
              page: 0,
              size: 10,
            })
          );
        }
      } else {
        const errorMessage =
          result?.payload?.message ||
          result?.payload ||
          result?.error?.message ||
          "Unable to save KnowledgeGraph.";

        setFeedback(
          String(errorMessage)
        );
      }
    } catch (err) {
      setFeedback(
        err?.response?.data?.message ||
        err?.message ||
        "Unable to save KnowledgeGraph."
      );
    }
  };

  // ============================================================
  // DELETE GRAPH
  // ============================================================

  const handleDelete = async (graphId) => {
    if (!graphId) {
      return;
    }

    try {
      setDeletingId(graphId);
      setFeedback("");

      const result =
        await dispatch(
          deleteGraph(graphId)
        );

      if (
        result?.meta?.requestStatus ===
        "fulfilled"
      ) {
        setFeedback(
          result.payload?.message ||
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
          result?.payload?.message ||
          result?.payload ||
          "Unable to delete KnowledgeGraph."
        );
      }
    } catch (err) {
      setFeedback(
        err?.message ||
        "Unable to delete KnowledgeGraph."
      );
    } finally {
      setDeletingId(null);
    }
  };

  // ============================================================
  // EMPTY STATE ACTION
  // ============================================================

  const handleBuildFirstMesh = () => {
    if (!isPrivileged) {
      setFeedback(
        "Only Admins and Research Strategists can create KnowledgeGraphs."
      );

      return;
    }

    setFeedback("");
    setShowForm(true);
  };

  // ============================================================
  // LOADING STATE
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
                Explore and manage your connected knowledge.
              </p>
            </div>

            {isPrivileged && (
              <button
                type="button"
                aria-label="Create New Mesh"
                data-testid="create-mesh-button"
                className="create-mesh-button"
                onClick={
                  handleOpenCreateForm
                }
              >
                <span className="create-icon">
                  +
                </span>

                Create New Mesh
              </button>
            )}

          </div>

          <div className="graph-loading-card">
            <div className="loading-spinner"></div>
            <span>
              Loading knowledge graphs...
            </span>
          </div>

        </div>
      </section>
    );
  }

  // ============================================================
  // MAIN PAGE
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

          <div className="graph-heading-block">

            <div className="graph-eyebrow">
              <span></span>
              MINDMESH KNOWLEDGEGRAPH
            </div>

            <h1>
              Mind Graphs
            </h1>

            <p>
              Explore and manage your connected knowledge.
            </p>

          </div>

          {/* ====================================================
              CREATE BUTTON
          ==================================================== */}

          {isPrivileged && (
            <button
              type="button"
              aria-label="Create New Mesh"
              data-testid="create-mesh-button"
              className="create-mesh-button"
              onClick={
                handleOpenCreateForm
              }
            >
              <span className="create-icon">
                +
              </span>

              Create New Mesh
            </button>
          )}

        </div>

        {/* ======================================================
            ROLE INFORMATION
        ====================================================== */}

        {isPrivileged && (
          <div className="role-info">

            <div className="role-info-icon">
              ✦
            </div>

            <div>
              <strong>
                Current role
              </strong>

              <span className="role-badge">
                {normalizedRole.replace(
                  /_/g,
                  " "
                )}
              </span>

              <span className="role-description">
                You can create KnowledgeGraphs.
              </span>
            </div>

          </div>
        )}

        {/* ======================================================
            FEEDBACK
        ====================================================== */}

        {feedback && (
          <div
            className={
              feedback
                .toLowerCase()
                .includes("unable") ||
              feedback
                .toLowerCase()
                .includes("only")
                ? "error-message"
                : "success-message"
            }
            role="alert"
          >
            <span className="feedback-icon">
              {feedback
                .toLowerCase()
                .includes("unable") ||
                feedback
                  .toLowerCase()
                  .includes("only")
                ? "!"
                : "✓"}
            </span>

            <span>
              {feedback}
            </span>
          </div>
        )}

        {/* ======================================================
            ERROR
        ====================================================== */}

        {error && (
          <div
            className="error-message"
            role="alert"
          >
            <span className="feedback-icon">
              !
            </span>

            <span>
              {typeof error === "string"
                ? error
                : error?.message ||
                  "Unable to load KnowledgeGraphs"}
            </span>
          </div>
        )}

        {/* ======================================================
            CREATE FORM
        ====================================================== */}

        {showForm && isPrivileged && (
          <div className="graph-form-wrapper">

            <div className="graph-form-header">

              <div>
                <span className="form-eyebrow">
                  NEW KNOWLEDGE SPACE
                </span>

                <h2>
                  Build KnowledgeGraph
                </h2>

                <p>
                  Create a connected space for your
                  ideas, concepts, and relationships.
                </p>
              </div>

              <button
                type="button"
                className="form-close-button"
                aria-label="Close"
                onClick={() =>
                  setShowForm(false)
                }
              >
                ×
              </button>

            </div>

            <div className="graph-form-content">
              <GraphForm
                onSubmit={
                  handleCreateGraph
                }
                onClose={() =>
                  setShowForm(false)
                }
              />
            </div>

          </div>
        )}

        {/* ======================================================
            SEARCH
        ====================================================== */}

        <div className="graph-toolbar">

          <div className="graph-search">

            <span className="search-icon">
              ⌕
            </span>

            <input
              type="text"
              aria-label="Search knowledge graphs"
              placeholder="Search knowledge graphs..."
              value={search}
              onChange={(event) => {
                setSearch(
                  event.target.value
                );

                setPage(0);
              }}
            />

            {search && (
              <button
                type="button"
                className="clear-search"
                aria-label="Clear search"
                onClick={() =>
                  setSearch("")
                }
              >
                ×
              </button>
            )}

          </div>

          {totalElements > 0 && (
            <div className="graph-count">
              <span>
                {totalElements}
              </span>

              {totalElements === 1
                ? " Knowledge Graph"
                : " Knowledge Graphs"}
            </div>
          )}

        </div>

        {/* ======================================================
            GRAPH CONTENT
        ====================================================== */}

        {!loading &&
        filteredGraphs.length === 0 ? (

          <div className="empty-state-wrapper">
            <EmptyState
              onAction={
                handleBuildFirstMesh
              }
            />
          </div>

        ) : (

          <div className="graph-grid">

            {filteredGraphs.map(
              (graph) => {

                const graphId =
                  graph?.id ||
                  graph?.graphId;

                const title =
                  graph?.title ||
                  graph?.name ||
                  "Untitled Knowledge Graph";

                const description =
                  graph?.description ||
                  "No description available.";

                const domain =
                  graph?.domain ||
                  graph?.domainName ||
                  "";

                const visibility =
                  graph?.visibility ||
                  graph?.visibilityType ||
                  "";

                return (
                  <article
                    key={graphId}
                    className="graph-card"
                  >

                    {/* CARD CONTENT */}

                    <div className="graph-card-content">

                      <div className="graph-card-top">

                        <span className="graph-card-icon">
                          M
                        </span>

                        <div className="graph-card-title">

                          <h2>
                            {title}
                          </h2>

                          {domain && (
                            <span className="graph-domain">
                              {domain}
                            </span>
                          )}

                        </div>

                      </div>

                      <p>
                        {description}
                      </p>

                      <div className="graph-card-meta">

                        {visibility && (
                          <span className="graph-visibility">
                            {String(
                              visibility
                            ).toUpperCase()}
                          </span>
                        )}

                        <span className="graph-status">
                          <span></span>
                          Active
                        </span>

                      </div>

                    </div>

                    {/* CARD ACTIONS */}

                    <div className="graph-card-actions">

                      <button
                        type="button"
                        className="open-graph-button"
                        onClick={() => {
                          setFeedback(
                            "Graph opening is ready to be connected to the GraphCanvas page."
                          );
                        }}
                      >
                        <span>
                          Open Graph
                        </span>

                        <span className="button-arrow">
                          →
                        </span>
                      </button>

                      {isPrivileged && (
                        <button
                          type="button"
                          className="delete-graph-button"
                          onClick={() =>
                            handleDelete(
                              graphId
                            )
                          }
                          disabled={
                            deletingId ===
                            graphId
                          }
                        >
                          {deletingId === graphId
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
            PAGINATION
        ====================================================== */}

        {totalPages > 1 && (
          <div className="pagination">

            <button
              type="button"
              disabled={
                page <= 0
              }
              onClick={() =>
                setPage(
                  (current) =>
                    Math.max(
                      current - 1,
                      0
                    )
                )
              }
            >
              ← Previous
            </button>

            <div className="pagination-info">
              <span>
                Page
              </span>

              <strong>
                {page + 1}
              </strong>

              <span>
                of {totalPages}
              </span>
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
                      current + 1,
                      totalPages - 1
                    )
                )
              }
            >
              Next →
            </button>

          </div>
        )}

      </div>
    </section>
  );
};

export default GraphList;