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

  const loading =
    graphState.loading || false;

  const error =
    graphState.error || null;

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
  // USER ROLE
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


  // ============================================================
  // PRIVILEGED USERS
  // ADMIN
  // RESEARCH_STRATEGIST
  // ============================================================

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
  // DELETE GRAPH
  // ============================================================

  const handleDelete = async (
    graphId
  ) => {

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
  // BUILD FIRST MESH
  // ============================================================

  const handleBuildFirstMesh = () => {

    setFeedback("");
    setShowForm(true);

  };


  // ============================================================
  // FORM SUCCESS
  // ============================================================

  const handleFormSuccess = () => {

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
        className="graph-list"
        data-testid="graph-list"
      >

        <div className="graph-list-header">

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
            Loading your knowledge graphs
          </h3>

          <p>
            Please wait while we load your workspace.
          </p>

        </div>

      </section>

    );

  }


  // ============================================================
  // ERROR STATE
  // ============================================================

  if (
    error &&
    items.length === 0
  ) {

    return (

      <section
        className="graph-list"
        data-testid="graph-list"
      >

        <div className="graph-list-header">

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

          <div className="graph-error-icon">
            !
          </div>

          <h3>
            Unable to load KnowledgeGraphs
          </h3>

          <p>
            {typeof error === "string"
              ? error
              : "An unexpected error occurred while loading your graphs."}
          </p>

          <button
            type="button"
            onClick={handleRetry}
          >
            Try Again
          </button>

        </div>

      </section>

    );

  }


  // ============================================================
  // MAIN UI
  // ============================================================

  return (

    <section
      className="graph-list"
      data-testid="graph-list"
    >


      {/* ======================================================
          HEADER
      ====================================================== */}

      <div className="graph-list-header">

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


        {/* CREATE BUTTON */}

        {isPrivileged && (

          <button
            type="button"
            className="create-mesh-button"
            onClick={() =>
              setShowForm(true)
            }
          >

            <span>
              +
            </span>

            Create New Mesh

          </button>

        )}

      </div>


      {/* ======================================================
          FEEDBACK
      ====================================================== */}

      {feedback && (

        <div
          className="graph-feedback"
          role="alert"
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

            onSuccess={
              handleFormSuccess
            }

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
                className="clear-search"
                onClick={() =>
                  setSearch("")
                }
              >
                ×
              </button>

            )}

          </div>


          <div className="graph-count">

            {filteredGraphs.length}{" "}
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

            <div className="graph-empty-icon">

              <div className="empty-node node-a">
                M
              </div>

              <div className="empty-node node-b">
                ◈
              </div>

              <div className="empty-node node-c">
                +
              </div>

              <div className="empty-line line-a"></div>
              <div className="empty-line line-b"></div>
              <div className="empty-line line-c"></div>

              <div className="empty-center">
                M
              </div>

            </div>


            <div className="graph-empty-content">

              <div className="graph-eyebrow">
                YOUR KNOWLEDGE SPACE
              </div>

              <h2>
                No interactive graphs yet
              </h2>

              <p>
                You haven't built any interactive
                graphs yet. Start your first
                KnowledgeGraph and connect your ideas.
              </p>


              <button
                type="button"
                className="build-first-button"
                onClick={
                  handleBuildFirstMesh
                }
              >

                <span>
                  +
                </span>

                Build First Mesh

                <b>
                  →
                </b>

              </button>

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


              const isPublic =
                graph?.isPublic === true;


              return (

                <article
                  key={graphId}
                  className="graph-card"
                >


                  {/* CARD TOP */}

                  <div className="graph-card-top">

                    <div className="graph-card-icon">
                      M
                    </div>


                    <span
                      className={
                        isPublic
                          ? "graph-public"
                          : "graph-private"
                      }
                    >

                      <i></i>

                      {isPublic
                        ? "PUBLIC"
                        : "PRIVATE"}

                    </span>

                  </div>


                  {/* TITLE */}

                  <h3>
                    {title}
                  </h3>


                  {/* DESCRIPTION */}

                  <p>
                    {description}
                  </p>


                  {/* DOMAIN */}

                  <div className="graph-domain">

                    <span>
                      DOMAIN
                    </span>

                    <strong>
                      {domain}
                    </strong>

                  </div>


                  {/* CARD FOOTER */}

                  <div className="graph-card-footer">

                    <span className="graph-card-id">
                      KnowledgeGraph
                    </span>

                  </div>


                  {/* ACTIONS */}

                  <div className="graph-card-actions">

                    <button
                      type="button"
                      className="open-button"
                      onClick={() =>
                        console.log(
                          "Open graph:",
                          graphId
                        )
                      }
                    >

                      Open

                      <span>
                        →
                      </span>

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

            <div className="search-empty-icon">
              ⌕
            </div>

            <h3>
              No matching KnowledgeGraphs
            </h3>

            <p>
              We couldn't find a graph matching
              "{search}".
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
            disabled={
              page === 0
            }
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

          Showing{" "}
          <strong>
            {totalElements}
          </strong>{" "}

          KnowledgeGraph
          {totalElements !== 1
            ? "s"
            : ""}

        </div>

      )}

    </section>

  );

}


export default GraphList;