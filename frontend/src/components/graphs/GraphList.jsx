import React, {
  useEffect,
  useMemo,
  useState,
} from "react";

import { useNavigate } from "react-router-dom";

import {
  useDispatch,
  useSelector,
} from "react-redux";

import {
  fetchMyGraphs,
  createGraph,
  deleteGraph,
} from "../../store/slices/graphSlice";

import graphService from "../../services/graphService";
import EmptyState from "../common/EmptyState";
import GraphForm from "./GraphForm";
import "./GraphList.css";

const GraphList = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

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
   * We are NOT changing the login system.
   *
   * We only read the role that already exists in Redux
   * or localStorage.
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
   * These roles can create KnowledgeGraphs.
   *
   * ADMIN
   * RESEARCH_STRATEGIST
   * KNOWLEDGE_ARCHITECT
   *
   * VIEW_ANALYST is intentionally not included.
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

  const [editingGraph, setEditingGraph] =
    useState(null);

  const [feedback, setFeedback] =
    useState("");

  const [deletingId, setDeletingId] =
    useState(null);

  // ============================================================
  // LOAD GRAPHS
  // ============================================================

  useEffect(() => {
    dispatch(
      fetchMyGraphs({
        userId: userId || null,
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
    const query =
      search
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
    setEditingGraph(null);
    setShowForm(true);
  };

  // ============================================================
  // CREATE / UPDATE GRAPH
  // ============================================================

  const handleCreateGraph = async (graph) => {
    try {
      setFeedback("");

      if (editingGraph) {
        await graphService.updateGraph(
          editingGraph.id,
          graph
        );

        setFeedback(
          "KnowledgeGraph updated successfully."
        );

        setEditingGraph(null);
        setShowForm(false);

        dispatch(
          fetchMyGraphs({
            userId: userId || null,
            page,
            size: 10,
          })
        );
        return;
      }

      // Keep the existing createGraph logic unchanged.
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
        setEditingGraph(null);

        setPage(0);

        dispatch(
          fetchMyGraphs({
            userId: userId || null,
            page: 0,
            size: 10,
          })
        );
      } else {
        /*
         * Improved error extraction only.
         * No existing application logic is changed.
         */

        const payload =
          result?.payload;

        let errorMessage =
          payload?.message ||
          payload?.error ||
          payload?.details ||
          result?.error?.message ||
          "";

        // Handle payload when Redux returns a string.
        if (
          !errorMessage &&
          typeof payload === "string"
        ) {
          errorMessage = payload;
        }

        // Handle nested backend error responses.
        if (
          !errorMessage &&
          payload?.data
        ) {
          errorMessage =
            payload.data?.message ||
            payload.data?.error ||
            payload.data?.details ||
            "";
        }

        // Keep the original fallback.
        if (!errorMessage) {
          errorMessage =
            "Unable to save KnowledgeGraph.";
        }

        console.error(
          "KnowledgeGraph creation failed:",
          result
        );

        setFeedback(
          String(errorMessage)
        );
      }
    } catch (err) {
      console.error(
        "KnowledgeGraph creation exception:",
        err
      );

      setFeedback(
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        err?.response?.data?.details ||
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
                <span>
                  + Create New Mesh
                </span>
              </button>
            )}

          </div>

          <div className="graph-loading">
            Loading knowledge graphs...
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

          {/* ====================================================
              CREATE NEW MESH BUTTON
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
              <span>
                + Create New Mesh
              </span>
            </button>
          )}

        </div>

        {/* ======================================================
            ROLE INFORMATION
        ====================================================== */}

        {isPrivileged && (
          <div className="role-info">

            <strong>
              Current role:
            </strong>

            {" "}

            {normalizedRole.replace(
              /_/g,
              " "
            )}

            {" — "}

            You can create KnowledgeGraphs.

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
            {feedback}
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
            {typeof error === "string"
              ? error
              : error?.message ||
                "Unable to load KnowledgeGraphs"}
          </div>
        )}

        {/* ======================================================
            CREATE / EDIT FORM
        ====================================================== */}

        {showForm && isPrivileged && (
          <GraphForm
            graph={editingGraph}
            onSubmit={
              handleCreateGraph
            }
            onClose={() => {
              setShowForm(false);
              setEditingGraph(null);
            }}
          />
        )}

        {/* ======================================================
            SEARCH
        ====================================================== */}

        <div className="graph-search">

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

        </div>

        {/* ======================================================
            GRAPH CONTENT
        ====================================================== */}

        {!loading &&
        filteredGraphs.length === 0 ? (

          <EmptyState
            onAction={
              handleBuildFirstMesh
            }
          />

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

                    {/* ==================================================
                        CARD CONTENT
                    ================================================== */}

                    <div className="graph-card-content">

                      <div className="graph-card-top">

                        <span className="graph-card-icon">
                          M
                        </span>

                        <div>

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

                      {visibility && (
                        <span className="graph-visibility">
                          {String(
                            visibility
                          ).toUpperCase()}
                        </span>
                      )}

                    </div>

                    {/* ==================================================
                        CARD ACTIONS
                    ================================================== */}

                    <div className="graph-card-actions">

                      <button
                        type="button"
                        className="open-graph-button"
                        onClick={() => {
                          if (graphId) {
                            navigate(`/graph/${graphId}`);
                          }
                        }}
                      >
                        Open Graph
                      </button>

                      {isPrivileged && (
                        <button
                          type="button"
                          className="edit-graph-button"
                          style={{
                            background: "rgba(255, 255, 255, 0.06)",
                            border: "1px solid rgba(229, 20, 140, 0.4)",
                            color: "#e5148c",
                            padding: "8px 16px",
                            borderRadius: "8px",
                            cursor: "pointer",
                            fontWeight: "600",
                            fontSize: "13px",
                            transition: "all 0.2s ease"
                          }}
                          onClick={() => {
                            setEditingGraph(graph);
                            setShowForm(true);
                          }}
                        >
                          Edit
                        </button>
                      )}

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
              Previous
            </button>

            <span>
              Page {page + 1} of {totalPages}
            </span>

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
              Next
            </button>

          </div>
        )}

        {/* ======================================================
            TOTAL GRAPHS
        ====================================================== */}

        {totalElements > 0 && (
          <div className="graph-total">
            Total graphs: {totalElements}
          </div>
        )}

      </div>

    </section>
  );
};

export default GraphList;