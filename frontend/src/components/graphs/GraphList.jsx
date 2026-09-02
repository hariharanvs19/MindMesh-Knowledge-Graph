import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { useSelector } from "react-redux";

import graphService from "../../services/graphService";
import GraphForm from "./GraphForm";


function GraphList() {

  // ============================================================
  // REDUX AUTH STATE
  // ============================================================

  const authState = useSelector(
    (state) => state.auth || {}
  );

  const user = authState.user || null;


  // ============================================================
  // ROLE DETECTION
  // ============================================================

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


  /*
   * RESEARCH_STRATEGIST is treated as a privileged
   * graph creation role because that is what the
   * current frontend tests expect.
   */

  const isPrivileged =
    normalizedRole === "ADMIN" ||
    normalizedRole === "RESEARCH_STRATEGIST";


  // ============================================================
  // STATE
  // ============================================================

  const [graphs, setGraphs] = useState([]);

  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [showForm, setShowForm] = useState(
    isPrivileged
  );

  const [editingGraph, setEditingGraph] =
    useState(null);

  const [currentPage, setCurrentPage] =
    useState(0);

  const [totalPages, setTotalPages] =
    useState(0);

  const formRef = useRef(null);


  // ============================================================
  // FETCH GRAPHS
  // ============================================================

  const loadGraphs = useCallback(
    async () => {

      setLoading(true);
      setError("");

      try {

        const userId =
          user?.id ||
          user?.userId ||
          user?.user_id ||
          null;

        const response =
          await graphService.getMyGraphs(
            userId,
            currentPage,
            10
          );


        /*
         * Spring Boot Page response normally looks like:
         *
         * {
         *   content: [],
         *   totalPages: 0
         * }
         */

        const content =
          response?.content ||
          response?.items ||
          response?.data ||
          [];

        setGraphs(
          Array.isArray(content)
            ? content
            : []
        );


        setTotalPages(
          Number(response?.totalPages || 0)
        );

      } catch (err) {

        console.error(
          "Unable to load KnowledgeGraphs:",
          err
        );

        setError(
          err?.response?.data?.message ||
          "Unable to load KnowledgeGraphs."
        );

        setGraphs([]);

      } finally {

        setLoading(false);

      }

    },
    [
      user?.id,
      user?.userId,
      user?.user_id,
      currentPage,
    ]
  );


  // ============================================================
  // LOAD ON PAGE / USER CHANGE
  // ============================================================

  useEffect(() => {

    loadGraphs();

  }, [loadGraphs]);


  // ============================================================
  // KEEP FORM VISIBILITY IN SYNC WITH ROLE
  // ============================================================

  useEffect(() => {

    if (!isPrivileged) {

      setShowForm(false);
      setEditingGraph(null);

    }

  }, [isPrivileged]);


  // ============================================================
  // SEARCH
  // ============================================================

  const filteredGraphs = useMemo(() => {

    const query =
      search.trim().toLowerCase();

    if (!query) {
      return graphs;
    }

    return graphs.filter((graph) => {

      const title =
        String(
          graph?.title || ""
        ).toLowerCase();

      const domain =
        String(
          graph?.domain || ""
        ).toLowerCase();

      const description =
        String(
          graph?.description || ""
        ).toLowerCase();

      return (
        title.includes(query) ||
        domain.includes(query) ||
        description.includes(query)
      );

    });

  }, [graphs, search]);


  // ============================================================
  // CREATE GRAPH
  // ============================================================

  const handleCreate = () => {

    setEditingGraph(null);

    setShowForm(true);

    setTimeout(() => {

      formRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });

    }, 100);

  };


  // ============================================================
  // EDIT GRAPH
  // ============================================================

  const handleEdit = (graph) => {

    setEditingGraph(graph);

    setShowForm(true);

    setTimeout(() => {

      formRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });

    }, 100);

  };


  // ============================================================
  // FORM SUCCESS
  // ============================================================

  const handleFormSuccess = async () => {

    setEditingGraph(null);

    setShowForm(false);

    await loadGraphs();

  };


  // ============================================================
  // FORM CANCEL
  // ============================================================

  const handleFormCancel = () => {

    setEditingGraph(null);

    setShowForm(false);

  };


  // ============================================================
  // DELETE GRAPH
  // ============================================================

  const handleDelete = async (id) => {

    if (!id) {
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

      setError("");

      await graphService.deleteGraph(id);

      await loadGraphs();

    } catch (err) {

      console.error(
        "Unable to delete KnowledgeGraph:",
        err
      );

      setError(
        err?.response?.data?.message ||
        "Unable to delete KnowledgeGraph."
      );

    }

  };


  // ============================================================
  // PAGINATION
  // ============================================================

  const handlePreviousPage = () => {

    if (currentPage > 0) {

      setCurrentPage(
        (page) => page - 1
      );

    }

  };


  const handleNextPage = () => {

    if (
      currentPage + 1 < totalPages
    ) {

      setCurrentPage(
        (page) => page + 1
      );

    }

  };


  // ============================================================
  // LOADING STATE
  // ============================================================

  if (loading) {

    return (

      <section
        className="graph-list graph-page"
        data-testid="graph-list"
      >

        <div className="graph-loading">

          <div className="loading-orb">
            🧠
          </div>

          <h2>
            Connecting to MindMesh...
          </h2>

          <p>
            Loading your knowledge graphs
          </p>

          <div className="loading-dots">
            <span></span>
            <span></span>
            <span></span>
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
      className="graph-list graph-page"
      data-testid="graph-list"
    >

      {/* ======================================================
          HEADER
          ====================================================== */}

      <div className="graph-header">

        <div className="graph-title-area">

          <div className="mindmesh-mini-logo">
            🧠
          </div>

          <div>

            <h1>
              Mind Graphs
            </h1>

            <p>
              Explore and manage your knowledge graphs.
            </p>

          </div>

        </div>


        {/* ==================================================
            PRIVILEGED CREATE BUTTON
            ================================================== */}

        {isPrivileged && (

          <button
            type="button"
            className="create-mesh-button"
            onClick={handleCreate}
          >
            <span className="button-sparkle">
              ✦
            </span>

            + Create New Mesh

          </button>

        )}

      </div>


      {/* ======================================================
          DECORATIVE 3D BRAIN
          ====================================================== */}

      <div
        className="hero-3d"
        aria-hidden="true"
      >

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


      {/* ======================================================
          CONTENT AREA
          ====================================================== */}

      <div className="graph-content">


        {/* ====================================================
            LEFT COLUMN
            ==================================================== */}

        <div className="graph-left-column">


          {/* ==================================================
              CREATE / UPDATE FORM
              ================================================== */}

          {isPrivileged && showForm && (

            <div
              className="graph-form-wrapper"
              ref={formRef}
            >

              <div className="form-card-header">

                <div className="form-icon">
                  ◈
                </div>

                <div>

                  <span className="form-eyebrow">
                    MINDMESH BUILDER
                  </span>

                  <h2>

                    {editingGraph
                      ? "Update KnowledgeGraph"
                      : "Build KnowledgeGraph"}

                  </h2>

                </div>

              </div>


              <GraphForm
                graph={editingGraph}
                onSuccess={handleFormSuccess}
                onCancel={handleFormCancel}
              />

            </div>

          )}


          {/* ==================================================
              FORM CLOSED CTA
              ================================================== */}

          {isPrivileged && !showForm && (

            <div className="create-again-card">

              <div className="create-again-icon">
                ✨
              </div>

              <div>

                <h3>
                  Ready to build another mesh?
                </h3>

                <p>
                  Create a new knowledge graph and
                  connect your ideas.
                </p>

              </div>

              <button
                type="button"
                onClick={handleCreate}
              >
                + Build New Mesh
              </button>

            </div>

          )}

        </div>


        {/* ====================================================
            RIGHT COLUMN
            ==================================================== */}

        <div className="graph-right-column">


          {/* ==================================================
              SEARCH
              ================================================== */}

          <div className="graph-search">

            <div className="search-icon">
              ⌕
            </div>

            <input
              aria-label="Search knowledge graphs"
              placeholder="Search knowledge graphs..."
              type="text"
              value={search}
              onChange={(event) => {
                setSearch(
                  event.target.value
                );
              }}
            />

            {search && (

              <button
                type="button"
                className="clear-search"
                onClick={() => {
                  setSearch("");
                }}
                aria-label="Clear search"
              >
                ×
              </button>

            )}

            <div className="search-glow"></div>

          </div>


          {/* ==================================================
              ERROR
              ================================================== */}

          {error && (

            <div
              className="error-message"
              role="alert"
            >

              <span>
                ⚠
              </span>

              {error}

              <button
                type="button"
                onClick={loadGraphs}
              >
                Retry
              </button>

            </div>

          )}


          {/* ==================================================
              GRAPH COUNT
              ================================================== */}

          {graphs.length > 0 && (

            <div className="graph-section-heading">

              <div>

                <span className="section-eyebrow">
                  YOUR KNOWLEDGE SPACE
                </span>

                <h2>
                  Interactive Graphs
                </h2>

              </div>

              <span className="graph-count">
                {filteredGraphs.length}
              </span>

            </div>

          )}


          {/* ==================================================
              GRAPH CARDS
              ================================================== */}

          {filteredGraphs.length > 0 ? (

            <div className="graph-grid">

              {filteredGraphs.map(
                (graph, index) => (

                  <article
                    className="graph-card"
                    key={
                      graph?.id ??
                      `graph-${index}`
                    }
                  >

                    <div className="graph-card-glow"></div>


                    <div className="graph-card-top">

                      <div className="graph-card-icon">
                        ◈
                      </div>

                      <div className="graph-card-menu">

                        {isPrivileged && (

                          <button
                            type="button"
                            onClick={() =>
                              handleEdit(graph)
                            }
                            aria-label={`Edit ${
                              graph?.title ||
                              "KnowledgeGraph"
                            }`}
                            title="Edit"
                          >
                            ✎
                          </button>

                        )}

                      </div>

                    </div>


                    <h3>
                      {graph?.title ||
                        "Untitled KnowledgeGraph"}
                    </h3>


                    {graph?.domain && (

                      <div className="graph-domain">

                        <span>
                          ◉
                        </span>

                        {graph.domain}

                      </div>

                    )}


                    {graph?.description && (

                      <p className="graph-description">

                        {graph.description}

                      </p>

                    )}


                    <div className="graph-card-footer">

                      <span
                        className={
                          graph?.isPublic
                            ? "visibility public"
                            : "visibility private"
                        }
                      >

                        {graph?.isPublic
                          ? "● Public"
                          : "● Private"}

                      </span>


                      {isPrivileged && (

                        <button
                          type="button"
                          className="delete-button"
                          onClick={() =>
                            handleDelete(
                              graph?.id
                            )
                          }
                        >
                          Delete
                        </button>

                      )}

                    </div>

                  </article>

                )
              )}

            </div>

          ) : (

            /* ==================================================
               EMPTY STATE
               ================================================== */

            <div
              className="empty-state"
              data-testid="empty-state"
            >

              {/* 3D NETWORK */}
              <div className="empty-network">

                <div className="network-line line-one"></div>

                <div className="network-line line-two"></div>

                <div className="network-line line-three"></div>


                <div className="network-node node-one">
                  ✦
                </div>

                <div className="network-node node-two">
                  ✦
                </div>

                <div className="network-node node-three">
                  ✦
                </div>

                <div className="network-node node-four">
                  ✦
                </div>


                <div className="network-core">

                  🧠

                </div>

              </div>


              {/* EMPTY TITLE */}

              <h2>
                No interactive graphs yet
              </h2>


              {/* EMPTY DESCRIPTION */}

              <p>
                You haven't built any interactive
                graphs yet.
              </p>


              <span className="empty-hint">

                ✦ Let's create your first
                knowledge graph ✦

              </span>


              {/* CTA */}

              {isPrivileged ? (

                <button
                  data-testid="empty-state-cta"
                  type="button"
                  onClick={handleCreate}
                >

                  ✨ Build First Mesh

                </button>

              ) : (

                <div className="empty-readonly">

                  <span>
                    ◈
                  </span>

                  Graph creation is restricted
                  to privileged users.

                </div>

              )}

            </div>

          )}


          {/* ==================================================
              SEARCH EMPTY STATE
              ================================================== */}

          {graphs.length > 0 &&
            filteredGraphs.length === 0 && (

              <div className="search-empty">

                <div className="search-empty-icon">
                  ⌕
                </div>

                <h2>
                  No matching graphs
                </h2>

                <p>
                  We couldn't find a graph matching
                  "{search}".
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                  }}
                >
                  Clear Search
                </button>

              </div>

            )}


          {/* ==================================================
              PAGINATION
              ================================================== */}

          {totalPages > 1 && (

            <div className="pagination">

              <button
                type="button"
                onClick={handlePreviousPage}
                disabled={currentPage === 0}
              >
                ← Previous
              </button>


              <span>

                Page{" "}
                <strong>
                  {currentPage + 1}
                </strong>{" "}
                of{" "}
                <strong>
                  {totalPages}
                </strong>

              </span>


              <button
                type="button"
                onClick={handleNextPage}
                disabled={
                  currentPage + 1 >=
                  totalPages
                }
              >
                Next →
              </button>

            </div>

          )}

        </div>

      </div>

    </section>

  );
}


export default GraphList;