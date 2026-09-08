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
  // GRAPH ITEMS
  // FIXES THE useMemo ESLINT WARNING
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
  //
  // T6:
  // RESEARCH_STRATEGIST -> Create button visible
  //
  // T7:
  // ANALYST -> Create button absent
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
  // DELETE GRAPH
  // ============================================================

  const handleDelete = async (
    graphId
  ) => {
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
      }
    } catch (err) {
      console.error(
        "Delete graph error:",
        err
      );

      setFeedback(
        "Unable to delete KnowledgeGraph"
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
  //
  // T25:
  // Empty state must contain "Build First Mesh"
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
      <section
        className="graph-list"
        data-testid="graph-list"
      >

        <div className="graph-list-header">

          <div>
            <div className="graph-eyebrow">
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

          <p>
            Loading your knowledge graphs...
          </p>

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
        className="graph-list"
        data-testid="graph-list"
      >

        <div className="graph-list-header">

          <div>

            <div className="graph-eyebrow">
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
              + Create New Mesh
            </button>
          )}

        </div>


        <div className="graph-error">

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


        {/* ====================================================
            T6 — ADMIN / PRIVILEGED BUTTON
        ==================================================== */}

        {isPrivileged && (
          <button
            type="button"
            className="create-mesh-button"
            onClick={() =>
              setShowForm(true)
            }
          >
            + Create New Mesh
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
          {feedback}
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
        <div className="graph-search">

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

        </div>
      )}


      {/* ======================================================
          EMPTY STATE
          T11 + T25
      ====================================================== */}

      {items.length === 0 &&
        !showForm && (
          <div className="graph-empty-container">

            <EmptyState
              title="No KnowledgeGraphs yet"

              message="You haven't built any interactive graphs yet"

              actionLabel="Build First Mesh"

              onAction={
                handleBuildFirstMesh
              }
            />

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

                  {/* CARD TOP */}

                  <div className="graph-card-top">

                    <div className="graph-card-icon">
                      M
                    </div>

                    <span
                      className={
                        graph?.isPublic
                          ? "graph-public"
                          : "graph-private"
                      }
                    >
                      {graph?.isPublic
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


                  {/* ACTIONS */}

                  <div className="graph-card-actions">

                    <button
                      type="button"
                      onClick={() =>
                        console.log(
                          "Open graph:",
                          graphId
                        )
                      }
                    >
                      Open
                    </button>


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

            <h3>
              No matching KnowledgeGraphs
            </h3>

            <p>
              Try changing your search term.
            </p>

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

          {totalElements} KnowledgeGraph
          {totalElements !== 1
            ? "s"
            : ""}

        </div>
      )}

    </section>
  );
}

export default GraphList;