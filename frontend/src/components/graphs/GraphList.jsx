import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  fetchMyGraphs,
  createGraph,
  deleteGraph,
} from "../../store/slices/graphSlice";

import EmptyState from "../common/EmptyState";
import GraphForm from "./GraphForm";


const GraphList = () => {
  const dispatch = useDispatch();

  // ------------------------------------------------------------
  // REDUX STATE
  // ------------------------------------------------------------

  const authState = useSelector(
    (state) => state.auth || {}
  );

  const graphState = useSelector(
    (state) => state.graphs || {}
  );

  const user = authState.user || null;

  const items = graphState.items || [];

  const loading =
    graphState.loading || false;

  const error =
    graphState.error || null;

  const totalPages =
    graphState.totalPages || 0;

  const totalElements =
    graphState.totalElements ?? items.length;


  // ------------------------------------------------------------
  // USER / ROLE
  // ------------------------------------------------------------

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


  /*
   * T6 expects RESEARCH_STRATEGIST to have access
   * to the "+ Create New Mesh" button.
   *
   * T7 uses ANALYST and expects the button to be absent.
   */

  const normalizedRole =
    String(role)
      .trim()
      .replace(/^ROLE_/i, "")
      .toUpperCase();


  const isPrivileged =
    normalizedRole === "ADMIN" ||
    normalizedRole === "RESEARCH_STRATEGIST";


  // ------------------------------------------------------------
  // LOCAL STATE
  // ------------------------------------------------------------

  const [page, setPage] = useState(0);

  const [search, setSearch] =
    useState("");

  const [showForm, setShowForm] =
    useState(false);

  const [feedback, setFeedback] =
    useState("");

  const [deletingId, setDeletingId] =
    useState(null);


  // ------------------------------------------------------------
  // LOAD GRAPHS
  // ------------------------------------------------------------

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


  // ------------------------------------------------------------
  // SEARCH
  // ------------------------------------------------------------

  const filteredGraphs =
    useMemo(() => {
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

        return (
          String(title)
            .toLowerCase()
            .includes(query) ||
          String(description)
            .toLowerCase()
            .includes(query)
        );
      });
    }, [items, search]);


  // ------------------------------------------------------------
  // CREATE GRAPH
  // ------------------------------------------------------------

  const handleCreateGraph =
    async (graph) => {
      try {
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
        }
      } catch (err) {
        setFeedback(
          "Unable to save KnowledgeGraph"
        );
      }
    };


  // ------------------------------------------------------------
  // DELETE GRAPH
  // ------------------------------------------------------------

  const handleDelete =
    async (graphId) => {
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
        }
      } catch (err) {
        setFeedback(
          "Unable to delete KnowledgeGraph"
        );
      } finally {
        setDeletingId(null);
      }
    };


  // ------------------------------------------------------------
  // EMPTY STATE CTA
  // ------------------------------------------------------------

  const handleBuildFirstMesh =
    () => {
      setShowForm(true);
    };


  // ------------------------------------------------------------
  // LOADING
  // ------------------------------------------------------------

  if (loading && items.length === 0) {
    return (
      <section
        className="graph-list"
        data-testid="graph-list"
      >
        <div className="graph-list-header">
          <div>
            <h1>Mind Graphs</h1>

            <p>
              Explore and manage your
              knowledge graphs.
            </p>
          </div>

          {isPrivileged && (
            <button
              type="button"
              onClick={() =>
                setShowForm(true)
              }
            >
              + Create New Mesh
            </button>
          )}
        </div>

        <div>
          Loading knowledge graphs...
        </div>
      </section>
    );
  }


  // ------------------------------------------------------------
  // MAIN UI
  // ------------------------------------------------------------

  return (
    <section
      className="graph-list"
      data-testid="graph-list"
    >

      {/* -------------------------------------------------- */}
      {/* HEADER */}
      {/* -------------------------------------------------- */}

      <div className="graph-list-header">

        <div>
          <h1>
            Mind Graphs
          </h1>

          <p>
            Explore and manage your
            knowledge graphs.
          </p>
        </div>


        {/* ------------------------------------------------ */}
        {/* PRIVILEGED BUTTON */}
        {/* ------------------------------------------------ */}

        {isPrivileged && (
          <button
            type="button"
            onClick={() =>
              setShowForm(true)
            }
          >
            + Create New Mesh
          </button>
        )}

      </div>


      {/* -------------------------------------------------- */}
      {/* FEEDBACK */}
      {/* -------------------------------------------------- */}

      {feedback && (
        <div
          className="success-message"
          role="alert"
        >
          {feedback}
        </div>
      )}


      {/* -------------------------------------------------- */}
      {/* ERROR */}
      {/* -------------------------------------------------- */}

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


      {/* -------------------------------------------------- */}
      {/* CREATE FORM */}
      {/* -------------------------------------------------- */}

      {showForm && (
        <GraphForm
          onSubmit={
            handleCreateGraph
          }
          onClose={() =>
            setShowForm(false)
          }
        />
      )}


      {/* -------------------------------------------------- */}
      {/* SEARCH */}
      {/* -------------------------------------------------- */}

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


      {/* -------------------------------------------------- */}
      {/* GRAPH CONTENT */}
      {/* -------------------------------------------------- */}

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


              return (
                <article
                  key={graphId}
                  className="graph-card"
                >

                  <div className="graph-card-content">

                    <h2>
                      {title}
                    </h2>

                    <p>
                      {description}
                    </p>

                  </div>


                  <div className="graph-card-actions">

                    <button
                      type="button"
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
                      {deletingId ===
                      graphId
                        ? "Deleting..."
                        : "Delete"}
                    </button>

                  </div>

                </article>
              );
            }
          )}

        </div>
      )}


      {/* -------------------------------------------------- */}
      {/* PAGINATION */}
      {/* -------------------------------------------------- */}

      {totalPages > 1 && (
        <div className="pagination">

          <button
            type="button"
            disabled={page <= 0}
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
            Page {page + 1} of{" "}
            {totalPages}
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


      {/* -------------------------------------------------- */}
      {/* TOTAL */}
      {/* -------------------------------------------------- */}

      {totalElements > 0 && (
        <div className="graph-total">
          Total graphs:{" "}
          {totalElements}
        </div>
      )}

    </section>
  );
};


export default GraphList;