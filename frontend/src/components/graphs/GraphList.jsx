import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  fetchMyGraphs,
  createGraph,
  deleteGraph,
} from "../../store/slices/graphSlice";

import GraphForm from "./GraphForm";
import EmptyState from "../common/EmptyState";

function GraphList() {
  const dispatch = useDispatch();

  const user = useSelector(
    (state) => state.auth?.user
  );

  const graphState = useSelector(
    (state) => state.graphs || {}
  );

  const {
    items = [],
    totalPages = 0,
    totalElements = 0,
    loading = false,
    error = null,
  } = graphState;

  const [page, setPage] = useState(0);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  /*
   * T10
   *
   * Load current user's graphs.
   */
  useEffect(() => {
    if (!user) {
      return;
    }

    const userId =
      user.id ||
      user.userId ||
      user.accountId;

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
  }, [dispatch, user, page]);

  /*
   * Clear feedback after a short period.
   */
  useEffect(() => {
    if (!feedback) {
      return;
    }

    const timer = setTimeout(() => {
      setFeedback("");
    }, 3000);

    return () => clearTimeout(timer);
  }, [feedback]);

  /*
   * Search/filter graphs.
   */
  const filteredGraphs = useMemo(() => {
    const searchText = search
      .trim()
      .toLowerCase();

    if (!searchText) {
      return items;
    }

    return items.filter((graph) => {
      const title =
        graph?.title || "";

      const description =
        graph?.description || "";

      return (
        title
          .toLowerCase()
          .includes(searchText) ||
        description
          .toLowerCase()
          .includes(searchText)
      );
    });
  }, [items, search]);

  /*
   * Create graph.
   */
  const handleCreate = async (graphData) => {
    try {
      const userId =
        user?.id ||
        user?.userId ||
        user?.accountId;

      const payload = {
        ...graphData,
      };

      if (userId) {
        payload.owner = {
          id: userId,
        };
      }

      const result = await dispatch(
        createGraph(payload)
      );

      if (
        createGraph.fulfilled.match(result)
      ) {
        setShowForm(false);

        setFeedback(
          "Knowledge graph created successfully."
        );

        /*
         * Reload the current page so the newly
         * created graph appears.
         */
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
        "Unable to create knowledge graph."
      );
    }
  };

  /*
   * T11
   *
   * Delete graph and display feedback.
   */
  const handleDelete = async (graphId) => {
    if (!graphId) {
      return;
    }

    const confirmed = window.confirm(
      "Are you sure you want to delete this knowledge graph?"
    );

    if (!confirmed) {
      return;
    }

    try {
      setDeletingId(graphId);
      setFeedback("");

      const result = await dispatch(
        deleteGraph(graphId)
      );

      if (
        deleteGraph.fulfilled.match(result)
      ) {
        /*
         * The backend returns:
         * "KnowledgeGraph deleted successfully."
         *
         * We show frontend feedback as well.
         */
        setFeedback(
          "KnowledgeGraph deleted successfully."
        );

        /*
         * If the deleted graph was the last
         * graph on this page, update the UI.
         *
         * The Redux reducer also removes it
         * from items.
         */
      } else {
        setFeedback(
          result.payload ||
            "Unable to delete knowledge graph."
        );
      }
    } catch (err) {
      setFeedback(
        err?.response?.data?.message ||
          "Unable to delete knowledge graph."
      );
    } finally {
      setDeletingId(null);
    }
  };

  /*
   * Open create form from EmptyState.
   *
   * T25:
   * CTA is specifically related to the
   * knowledge-graph domain.
   */
  const handleEmptyStateAction = () => {
    setShowForm(true);
  };

  /*
   * Pagination.
   */
  const handlePrevious = () => {
    if (page > 0) {
      setPage((current) => current - 1);
    }
  };

  const handleNext = () => {
    if (
      totalPages > 0 &&
      page + 1 < totalPages
    ) {
      setPage((current) => current + 1);
    }
  };

  return (
    <section
      className="graph-list"
      data-testid="graph-list"
    >
      <div className="graph-list-header">
        <div>
          <h1>Mind Graphs</h1>

          <p>
            Explore and manage your knowledge graphs.
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            setShowForm((current) => !current)
          }
        >
          {showForm
            ? "Close"
            : "Create Knowledge Graph"}
        </button>
      </div>

      {feedback && (
        <div
          className="delete-feedback"
          role="status"
          data-testid="delete-feedback"
        >
          {feedback}
        </div>
      )}

      {error && (
        <div
          className="error-message"
          role="alert"
        >
          {typeof error === "string"
            ? error
            : error?.message ||
              "Unable to load knowledge graphs."}
        </div>
      )}

      {showForm && (
        <div className="graph-form-container">
          <GraphForm
            onSuccess={handleCreate}
            onCancel={() =>
              setShowForm(false)
            }
          />
        </div>
      )}

      <div className="graph-search">
        <input
          type="text"
          placeholder="Search knowledge graphs..."
          value={search}
          onChange={(event) =>
            setSearch(event.target.value)
          }
          aria-label="Search knowledge graphs"
        />
      </div>

      {loading && (
        <div
          className="loading-state"
          role="status"
        >
          Loading knowledge graphs...
        </div>
      )}

      {!loading &&
        filteredGraphs.length > 0 && (
          <div
            className="graph-grid"
            data-testid="graph-results"
          >
            {filteredGraphs.map((graph) => (
              <article
                className="graph-card"
                key={graph.id}
                data-testid={`graph-${graph.id}`}
              >
                <div className="graph-card-content">
                  <h3>
                    {graph.title ||
                      "Untitled Knowledge Graph"}
                  </h3>

                  <p>
                    {graph.description ||
                      "No description available."}
                  </p>

                  <div className="graph-meta">
                    <span>
                      Nodes:{" "}
                      {graph.nodeCount ?? 0}
                    </span>

                    <span>
                      Edges:{" "}
                      {graph.edgeCount ?? 0}
                    </span>
                  </div>
                </div>

                <div className="graph-card-actions">
                  <button
                    type="button"
                    onClick={() =>
                      handleDelete(graph.id)
                    }
                    disabled={
                      deletingId === graph.id
                    }
                    data-testid={`delete-${graph.id}`}
                  >
                    {deletingId === graph.id
                      ? "Deleting..."
                      : "Delete"}
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

      {!loading &&
        filteredGraphs.length === 0 && (
          <EmptyState
            title={
              search
                ? "No knowledge graphs found"
                : "No knowledge graphs yet"
            }
            message={
              search
                ? "Try a different search term."
                : "Create your first knowledge graph to start organizing concepts and relationships."
            }
            actionLabel="Create Knowledge Graph"
            onAction={
              search
                ? undefined
                : handleEmptyStateAction
            }
            domain="knowledge graph"
          />
        )}

      {!loading &&
        filteredGraphs.length > 0 &&
        totalPages > 0 && (
          <div
            className="pagination"
            data-testid="pagination"
          >
            <button
              type="button"
              onClick={handlePrevious}
              disabled={page === 0}
            >
              Previous
            </button>

            <span>
              Page {page + 1} of{" "}
              {totalPages}
            </span>

            <button
              type="button"
              onClick={handleNext}
              disabled={
                page + 1 >= totalPages
              }
            >
              Next
            </button>
          </div>
        )}

      {!loading &&
        totalElements > 0 && (
          <div className="graph-count">
            Total knowledge graphs:{" "}
            {totalElements}
          </div>
        )}
    </section>
  );
}

export default GraphList;