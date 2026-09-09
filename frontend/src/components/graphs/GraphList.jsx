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

import EmptyState from "../common/EmptyState";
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

  const loading =
    graphState.loading || false;

  const error =
    graphState.error || null;

  const totalPages =
    graphState.totalPages || 0;

  const totalElements =
    graphState.totalElements ?? items.length;


  // ============================================================
  // USER
  // ============================================================

  const userId =
    user?.id ||
    user?.userId ||
    user?.accountId ||
    authState.userId;


  const role =
    user?.role ||
    user?.domainRole ||
    user?.domain_role ||
    authState.role ||
    authState.domainRole ||
    authState.domain_role ||
    "";


  const normalizedRole =
    String(role)
      .trim()
      .replace(/^ROLE_/i, "")
      .toUpperCase();


  const isPrivileged =
    normalizedRole === "ADMIN" ||
    normalizedRole === "RESEARCH_STRATEGIST";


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
  // FETCH GRAPHS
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
        graph?.description ||
        "";

      const domain =
        graph?.domain ||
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
  // DELETE
  // ============================================================

  const handleDelete = async (graphId) => {

    if (!graphId) {
      return;
    }

    const confirmed =
      window.confirm(
        "Are you sure you want to delete this KnowledgeGraph?"
      );

    if (!confirmed) {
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
  // CREATE FIRST MESH
  // ============================================================

  const handleBuildFirstMesh = () => {
    setShowForm(true);
  };


  // ============================================================
  // LOADING
  // ============================================================

  if (
    loading &&
    items.length === 0
  ) {

    return (

      <div className="graph-page">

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

          </div>


          <div className="graph-loading">

            <div className="loading-spinner"></div>

            <h3>
              Loading your KnowledgeGraphs
            </h3>

            <p>
              Preparing your connected knowledge workspace...
            </p>

          </div>

        </div>

      </div>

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

      <div className="graph-page">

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


            {isPrivileged && (

              <button
                type="button"
                className="create-mesh-button"
                onClick={() =>
                  setShowForm(true)
                }
              >
                <span>+</span>
                Create New Mesh
              </button>

            )}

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
              Try Again
            </button>

          </div>

        </div>

      </div>

    );

  }


  // ============================================================
  // MAIN UI
  // ============================================================

  return (

    <div className="graph-page">

      <div className="graph-container">


        {/* ======================================================
            HEADER
        ====================================================== */}

        <section className="graph-page-header">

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


          {isPrivileged && (

            <button
              type="button"
              className="create-mesh-button"
              onClick={() =>
                setShowForm(true)
              }
            >

              <span>+</span>

              Create New Mesh

            </button>

          )}

        </section>


        {/* ======================================================
            FEEDBACK
        ====================================================== */}

        {feedback && (

          <div
            className="graph-feedback"
            role="alert"
          >

            <span>✓</span>

            {feedback}

            <button
              onClick={() =>
                setFeedback("")
              }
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

            <GraphForm

              onSuccess={() => {

                setShowForm(false);

                setFeedback(
                  "KnowledgeGraph created successfully."
                );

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
                >
                  ×
                </button>

              )}

            </div>


            <div className="graph-count">

              {filteredGraphs.length}

              {" "}

              {filteredGraphs.length === 1
                ? "graph"
                : "graphs"}

            </div>

          </div>

        )}


        {/* ======================================================
            EMPTY STATE
        ====================================================== */}

        {items.length === 0 &&
          !showForm && (

            <div className="graph-empty-container">

              <div className="empty-visual">

                <div className="empty-orbit orbit-a"></div>

                <div className="empty-orbit orbit-b"></div>

                <div className="empty-node node-a">
                  AI
                </div>

                <div className="empty-node node-b">
                  DATA
                </div>

                <div className="empty-node node-c">
                  IoT
                </div>

                <div className="empty-center">
                  M
                </div>

              </div>


              <div className="empty-content">

                <div className="graph-eyebrow centered">
                  <span></span>
                  KNOWLEDGE WORKSPACE
                </div>

                <h2>
                  No KnowledgeGraphs yet
                </h2>

                <p>
                  You haven't built any interactive
                  graphs yet. Start creating your first
                  connected knowledge network.
                </p>

                <button
                  type="button"
                  className="build-first-button"
                  onClick={
                    handleBuildFirstMesh
                  }
                >
                  Build First Mesh
                  <span>→</span>
                </button>

              </div>

            </div>

          )}


        {/* ======================================================
            GRAPH GRID
        ====================================================== */}

        {filteredGraphs.length > 0 && (

          <div className="graph-grid">

            {filteredGraphs.map((graph) => {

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

                  {/* CARD HEADER */}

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


                  {/* CARD CONTENT */}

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


                  {/* CARD FOOTER */}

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
                      <span>→</span>
                    </button>


                    {isPrivileged && (

                      <button
                        type="button"
                        className="delete-button"
                        disabled={
                          deletingId === graphId
                        }
                        onClick={() =>
                          handleDelete(
                            graphId
                          )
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

            })}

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
                page >= totalPages - 1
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

            Showing

            {" "}

            <strong>
              {totalElements}
            </strong>

            {" "}

            KnowledgeGraph
            {totalElements !== 1
              ? "s"
              : ""}

          </div>

        )}

      </div>

    </div>

  );

}

export default GraphList;