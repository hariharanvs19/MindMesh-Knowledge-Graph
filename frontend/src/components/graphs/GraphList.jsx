import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import graphService from "../../services/graphService";
import GraphForm from "./GraphForm";

function GraphList() {
  const dispatch = useDispatch();

  const authState = useSelector((state) => state.auth || {});
  const graphState = useSelector((state) => state.graphs || {});

  const user = authState.user || {};

  const [showForm, setShowForm] = useState(false);
  const [editingGraph, setEditingGraph] = useState(null);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(false);

  /*
   * FIX:
   * Previously:
   *
   * const items = graphState.items || [];
   *
   * This could create a new [] on every render and cause
   * the react-hooks/exhaustive-deps warning.
   */
  const items = useMemo(
    () => graphState.items || [],
    [graphState.items]
  );

  /*
   * Determine current user's role.
   */
  const role =
    user?.role ||
    user?.domainRole ||
    user?.domain_role ||
    authState.role ||
    authState.domainRole ||
    authState.domain_role ||
    "";

  const normalizedRole = String(role)
    .trim()
    .replace(/^ROLE_/i, "")
    .toUpperCase();

  /*
   * Research Strategist and Admin can create meshes.
   */
  const isPrivileged =
    normalizedRole === "ADMIN" ||
    normalizedRole === "RESEARCH_STRATEGIST";

  /*
   * ---------------------------------------------------------
   * LOAD GRAPHS
   * ---------------------------------------------------------
   */

  const loadGraphs = async () => {
    try {
      setLoading(true);
      setError("");

      const userId =
        user?.id ||
        user?.userId ||
        user?.user_id ||
        authState.userId;

      if (!userId) {
        setError("User information is not available.");
        return;
      }

      /*
       * Use service directly.
       */
      const response = await graphService.getMyGraphs(
        userId,
        page,
        10
      );

      /*
       * If Redux graph slice has an action to populate data,
       * dispatch it when available.
       */
      if (response) {
        if (typeof graphState.setGraphs === "function") {
          dispatch(graphState.setGraphs(response));
        }
      }
    } catch (err) {
      console.error("Unable to load graphs:", err);

      setError(
        err?.response?.data?.message ||
          "Unable to load KnowledgeGraphs."
      );
    } finally {
      setLoading(false);
    }
  };

  /*
   * Load graphs whenever page changes.
   *
   * We intentionally keep this simple because the service
   * response may also be populated through Redux elsewhere.
   */
  useEffect(() => {
    loadGraphs();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  /*
   * ---------------------------------------------------------
   * FILTER GRAPHS
   * ---------------------------------------------------------
   */

  const filteredGraphs = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    if (!keyword) {
      return items;
    }

    return items.filter((graph) => {
      const title = String(graph?.title || "").toLowerCase();

      const description = String(
        graph?.description || ""
      ).toLowerCase();

      const domain = String(
        graph?.domain || ""
      ).toLowerCase();

      return (
        title.includes(keyword) ||
        description.includes(keyword) ||
        domain.includes(keyword)
      );
    });
  }, [items, search]);

  /*
   * ---------------------------------------------------------
   * CREATE / UPDATE SUCCESS
   * ---------------------------------------------------------
   */

  const handleFormSuccess = async () => {
    setShowForm(false);
    setEditingGraph(null);

    setSuccess(
      editingGraph
        ? "KnowledgeGraph updated successfully."
        : "KnowledgeGraph created successfully."
    );

    setTimeout(() => {
      setSuccess("");
    }, 3500);

    await loadGraphs();
  };

  /*
   * ---------------------------------------------------------
   * DELETE GRAPH
   * ---------------------------------------------------------
   */

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this KnowledgeGraph?"
    );

    if (!confirmed) {
      return;
    }

    try {
      setError("");
      setSuccess("");

      await graphService.deleteGraph(id);

      setSuccess(
        "KnowledgeGraph deleted successfully."
      );

      /*
       * Remove locally from UI if Redux data is not
       * automatically refreshed.
       */
      await loadGraphs();

      setTimeout(() => {
        setSuccess("");
      }, 3500);
    } catch (err) {
      console.error("Delete error:", err);

      setError(
        err?.response?.data?.message ||
          "Unable to delete KnowledgeGraph."
      );
    }
  };

  /*
   * ---------------------------------------------------------
   * EDIT
   * ---------------------------------------------------------
   */

  const handleEdit = (graph) => {
    setEditingGraph(graph);
    setShowForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  /*
   * ---------------------------------------------------------
   * CREATE
   * ---------------------------------------------------------
   */

  const handleCreate = () => {
    setEditingGraph(null);
    setShowForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  /*
   * ---------------------------------------------------------
   * CANCEL FORM
   * ---------------------------------------------------------
   */

  const handleCancel = () => {
    setShowForm(false);
    setEditingGraph(null);
  };

  /*
   * ---------------------------------------------------------
   * CLEAR SEARCH
   * ---------------------------------------------------------
   */

  const clearSearch = () => {
    setSearch("");
  };

  /*
   * ---------------------------------------------------------
   * LOADING SCREEN
   * ---------------------------------------------------------
   */

  if (loading && items.length === 0) {
    return (
      <div className="graph-page">
        <div className="graph-loading">

          <div className="loading-orb">
            🧠
          </div>

          <h2>
            Loading Knowledge Mesh
          </h2>

          <p>
            Connecting your intelligent knowledge network...
          </p>

          <div className="loading-dots">
            <span></span>
            <span></span>
            <span></span>
          </div>

        </div>
      </div>
    );
  }

  /*
   * ---------------------------------------------------------
   * MAIN UI
   * ---------------------------------------------------------
   */

  return (
    <div className="graph-page">

      {/* =====================================================
          HEADER
          ===================================================== */}

      <header className="graph-header">

        <div className="graph-title-area">

          <div className="mindmesh-mini-logo">
            🧠
          </div>

          <div>
            <h1>
              MindMesh
            </h1>

            <p>
              Build • Connect • Discover Knowledge
            </p>
          </div>

        </div>

        {isPrivileged && (
          <button
            type="button"
            className="create-mesh-button"
            onClick={handleCreate}
          >
            <span className="button-sparkle">
              ✦
            </span>

            Create New Mesh
          </button>
        )}

      </header>


      {/* =====================================================
          MAIN CONTENT
          ===================================================== */}

      <div className="graph-content">

        {/* ===================================================
            LEFT COLUMN
            =================================================== */}

        <div className="graph-left-column">

          {/* 3D HERO */}
          <div className="hero-3d">

            <div className="brain-orbit">

              <div className="brain-ring ring-one"></div>

              <div className="brain-ring ring-two"></div>

              <div className="brain-ring ring-three"></div>

              <div className="brain-core">
                🧠
              </div>

              <div className="orbit-dot dot-one"></div>

              <div className="orbit-dot dot-two"></div>

              <div className="orbit-dot dot-three"></div>

            </div>

          </div>


          {/* FORM */}
          {showForm && (
            <div className="graph-form-wrapper">

              <div className="form-card-header">

                <div className="form-icon">
                  ✦
                </div>

                <div>

                  <span className="form-eyebrow">
                    KNOWLEDGE ARCHITECTURE
                  </span>

                  <h2>
                    {editingGraph
                      ? "Update Your Mesh"
                      : "Build Your Knowledge Mesh"}
                  </h2>

                </div>

              </div>

              <GraphForm
                graph={editingGraph}
                onSuccess={handleFormSuccess}
                onCancel={handleCancel}
              />

            </div>
          )}

        </div>


        {/* ===================================================
            RIGHT COLUMN
            =================================================== */}

        <div className="graph-right-column">

          {/* =================================================
              ALERTS
              ================================================= */}

          {success && (
            <div className="success-message">
              ✓ {success}
            </div>
          )}

          {error && (
            <div className="error-message">

              <span>
                ⚠ {error}
              </span>

              <button
                type="button"
                onClick={() => setError("")}
              >
                ✕
              </button>

            </div>
          )}


          {/* =================================================
              SEARCH
              ================================================= */}

          <div className="graph-search">

            <div className="search-icon">
              ⌕
            </div>

            <input
              type="text"
              value={search}
              placeholder="Search your knowledge meshes..."
              onChange={(event) => {
                setSearch(event.target.value);
              }}
            />

            {search && (
              <button
                type="button"
                className="clear-search"
                onClick={clearSearch}
                aria-label="Clear search"
              >
                ×
              </button>
            )}

          </div>


          {/* =================================================
              SECTION HEADER
              ================================================= */}

          <div className="graph-section-heading">

            <div>

              <span className="section-eyebrow">
                YOUR KNOWLEDGE NETWORK
              </span>

              <h2>
                Knowledge Meshes
              </h2>

            </div>

            <div className="graph-count">
              {filteredGraphs.length}
            </div>

          </div>


          {/* =================================================
              GRAPH LIST
              ================================================= */}

          {filteredGraphs.length > 0 ? (

            <div className="graph-grid">

              {filteredGraphs.map((graph, index) => (

                <div
                  className="graph-card"
                  key={
                    graph?.id ||
                    graph?.graphId ||
                    index
                  }
                >

                  <div className="graph-card-glow"></div>


                  {/* CARD TOP */}

                  <div className="graph-card-top">

                    <div className="graph-card-icon">
                      🧠
                    </div>

                    <div className="graph-card-menu">

                      {isPrivileged && (
                        <button
                          type="button"
                          onClick={() =>
                            handleEdit(graph)
                          }
                          title="Edit Mesh"
                        >
                          ✎
                        </button>
                      )}

                    </div>

                  </div>


                  {/* TITLE */}

                  <h3>
                    {graph?.title ||
                      "Untitled Knowledge Mesh"}
                  </h3>


                  {/* DOMAIN */}

                  {graph?.domain && (
                    <div className="graph-domain">

                      <span>
                        ◈
                      </span>

                      {graph.domain}

                    </div>
                  )}


                  {/* DESCRIPTION */}

                  <p className="graph-description">

                    {graph?.description ||
                      "No description available for this knowledge mesh."}

                  </p>


                  {/* FOOTER */}

                  <div className="graph-card-footer">

                    <span
                      className={`visibility ${
                        graph?.isPublic
                          ? "public"
                          : "private"
                      }`}
                    >
                      {graph?.isPublic
                        ? "● PUBLIC"
                        : "● PRIVATE"}
                    </span>


                    {isPrivileged && (
                      <button
                        type="button"
                        className="delete-button"
                        onClick={() =>
                          handleDelete(
                            graph?.id ||
                              graph?.graphId
                          )
                        }
                      >
                        Delete
                      </button>
                    )}

                  </div>

                </div>

              ))}

            </div>

          ) : search ? (

            /* =================================================
               SEARCH EMPTY
               ================================================= */

            <div className="search-empty">

              <div className="search-empty-icon">
                ⌕
              </div>

              <h2>
                No Meshes Found
              </h2>

              <p>
                No knowledge mesh matches "{search}".
              </p>

              <button
                type="button"
                onClick={clearSearch}
              >
                Clear Search
              </button>

            </div>

          ) : (

            /* =================================================
               EMPTY STATE
               ================================================= */

            <div className="empty-state">

              <div className="empty-network">

                <div className="network-core">
                  🧠
                </div>

                <div className="network-node node-one">
                  ✦
                </div>

                <div className="network-node node-two">
                  ◇
                </div>

                <div className="network-node node-three">
                  ○
                </div>

                <div className="network-node node-four">
                  ✧
                </div>

                <div className="network-line line-one"></div>

                <div className="network-line line-two"></div>

                <div className="network-line line-three"></div>

              </div>


              <h2>
                Your Knowledge Universe Starts Here
              </h2>

              <p>
                Create your first Knowledge Mesh
                and connect ideas, concepts and insights.
              </p>

              <div className="empty-hint">
                ✦ Transform scattered information
                into intelligent connections.
              </div>


              {isPrivileged ? (

                <button
                  type="button"
                  onClick={handleCreate}
                >
                  ✦ Build Your First Mesh
                </button>

              ) : (

                <div className="empty-readonly">

                  <span>
                    🔒
                  </span>

                  You don't have permission
                  to create a mesh.

                </div>

              )}

            </div>

          )}


          {/* =================================================
              PAGINATION
              ================================================= */}

          {items.length > 0 && (
            <div className="pagination">

              <button
                type="button"
                disabled={page === 0}
                onClick={() => {
                  setPage((current) =>
                    Math.max(0, current - 1)
                  );
                }}
              >
                ← Previous
              </button>

              <span>
                Page <strong>{page + 1}</strong>
              </span>

              <button
                type="button"
                disabled={items.length < 10}
                onClick={() => {
                  setPage((current) =>
                    current + 1
                  );
                }}
              >
                Next →
              </button>

            </div>
          )}

        </div>

      </div>

    </div>
  );
}

export default GraphList;