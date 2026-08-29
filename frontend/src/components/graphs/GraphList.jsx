import React, {
  useEffect,
  useMemo,
  useState,
} from "react";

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

  /* --------------------------------
     USER
  -------------------------------- */

  const user = useSelector(
    (state) => state.auth?.user
  );


  /* --------------------------------
     GRAPH REDUX STATE
  -------------------------------- */

  const graphState = useSelector(
    (state) => state.graphs || {}
  );

  const items =
    graphState.items || [];

  const loading =
    graphState.loading || false;

  const error =
    graphState.error || null;

  const totalPages =
    graphState.totalPages || 0;

  const totalElements =
    graphState.totalElements ||
    items.length;


  /* --------------------------------
     LOCAL STATE
  -------------------------------- */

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


  /* --------------------------------
     LOAD GRAPHS
  -------------------------------- */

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

  }, [
    dispatch,
    user,
    page,
  ]);


  /* --------------------------------
     CLEAR FEEDBACK
  -------------------------------- */

  useEffect(() => {

    if (!feedback) {
      return;
    }

    const timer =
      setTimeout(() => {
        setFeedback("");
      }, 4000);

    return () =>
      clearTimeout(timer);

  }, [feedback]);


  /* --------------------------------
     SEARCH
  -------------------------------- */

  const filteredGraphs =
    useMemo(() => {

      const query =
        search
          .trim()
          .toLowerCase();

      if (!query) {
        return items;
      }

      return items.filter(
        (graph) => {

          const title =
            graph?.title || "";

          const description =
            graph?.description || "";

          return (
            title
              .toLowerCase()
              .includes(query) ||

            description
              .toLowerCase()
              .includes(query)
          );
        }
      );

    }, [
      items,
      search,
    ]);


  /* --------------------------------
     CREATE GRAPH
  -------------------------------- */

  const handleCreate =
    async (graphData) => {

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

        const result =
          await dispatch(
            createGraph(payload)
          );

        if (
          createGraph.fulfilled
            .match(result)
        ) {

          setShowForm(false);

          setFeedback(
            "Knowledge graph created successfully."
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

      } catch (error) {

        setFeedback(
          "Unable to create knowledge graph."
        );

      }

    };


  /* --------------------------------
     DELETE GRAPH
     
     T11
  -------------------------------- */

  const handleDelete =
    async (graphId) => {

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
          deleteGraph.fulfilled
            .match(result)
        ) {

          /*
           * Backend response:
           *
           * KnowledgeGraph deleted successfully.
           */

          const message =
            result.payload?.message ||
            "KnowledgeGraph deleted successfully.";

          setFeedback(message);

        } else {

          setFeedback(
            result.payload ||
            "Unable to delete knowledge graph."
          );

        }

      } catch (error) {

        setFeedback(
          error?.response?.data?.message ||
          "Unable to delete knowledge graph."
        );

      } finally {

        setDeletingId(null);

      }

    };


  /* --------------------------------
     EMPTY STATE CTA
     
     T25
  -------------------------------- */

  const handleEmptyStateAction =
    () => {

      setShowForm(true);

    };


  /* --------------------------------
     PAGINATION
  -------------------------------- */

  const handlePrevious =
    () => {

      if (page > 0) {

        setPage(
          (current) =>
            current - 1
        );

      }

    };


  const handleNext =
    () => {

      if (
        totalPages > 0 &&
        page + 1 < totalPages
      ) {

        setPage(
          (current) =>
            current + 1
        );

      }

    };


  /* --------------------------------
     RENDER
  -------------------------------- */

  return (

    <section
      className="graph-list"
      data-testid="graph-list"
    >

      {/* ===========================
          HEADER
      ============================ */}

      <div
        className="graph-list-header"
      >

        <div>

          <h1>
            Mind Graphs
          </h1>

          <p>
            Explore and manage your
            knowledge graphs.
          </p>

        </div>


        <button
          type="button"
          onClick={() =>
            setShowForm(
              (current) =>
                !current
            )
          }
        >

          {showForm
            ? "Close"
            : "Create Knowledge Graph"}

        </button>

      </div>


      {/* ===========================
          T11 DELETE FEEDBACK
      ============================ */}

      {feedback && (

        <div
          className="delete-feedback"
          role="status"
          data-testid="delete-feedback"
        >
          {feedback}
        </div>

      )}


      {/* ===========================
          ERROR
      ============================ */}

      {error && (

        <div
          className="error-message"
          role="alert"
          data-testid="graph-error"
        >

          {typeof error === "string"
            ? error
            : error?.message ||
              "Unable to load knowledge graphs."}

        </div>

      )}


      {/* ===========================
          CREATE FORM
      ============================ */}

      {showForm && (

        <div
          className="graph-form-container"
        >

          <GraphForm
            onSuccess={
              handleCreate
            }

            onCancel={() =>
              setShowForm(false)
            }
          />

        </div>

      )}


      {/* ===========================
          SEARCH
      ============================ */}

      <div
        className="graph-search"
      >

        <input
          type="text"
          value={search}
          placeholder="Search knowledge graphs..."
          aria-label="Search knowledge graphs"

          onChange={(event) =>
            setSearch(
              event.target.value
            )
          }
        />

      </div>


      {/* ===========================
          LOADING
      ============================ */}

      {loading && (

        <div
          className="loading-state"
          role="status"
        >

          Loading knowledge graphs...

        </div>

      )}


      {/* ===========================
          GRAPH LIST
      ============================ */}

      {!loading &&
        filteredGraphs.length > 0 && (

          <div
            className="graph-grid"
            data-testid="graph-results"
          >

            {filteredGraphs.map(
              (graph) => (

                <article
                  className="graph-card"
                  key={graph.id}
                  data-testid={
                    `graph-${graph.id}`
                  }
                >

                  {/* Graph information */}

                  <div
                    className="graph-card-content"
                  >

                    <h3>

                      {graph.title ||
                        "Untitled Knowledge Graph"}

                    </h3>


                    <p>

                      {graph.description ||
                        "No description available."}

                    </p>


                    <div
                      className="graph-meta"
                    >

                      <span>

                        Nodes:{" "}
                        {graph.nodeCount ??
                          0}

                      </span>


                      <span>

                        Edges:{" "}
                        {graph.edgeCount ??
                          0}

                      </span>

                    </div>

                  </div>


                  {/* Actions */}

                  <div
                    className="graph-card-actions"
                  >

                    <button
                      type="button"

                      onClick={() =>
                        handleDelete(
                          graph.id
                        )
                      }

                      disabled={
                        deletingId ===
                        graph.id
                      }

                      data-testid={
                        `delete-${graph.id}`
                      }
                    >

                      {deletingId ===
                      graph.id
                        ? "Deleting..."
                        : "Delete"}

                    </button>

                  </div>

                </article>

              )
            )}

          </div>

        )}


      {/* ===========================
          EMPTY STATE
          
          T11 + T25
      ============================ */}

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

            actionLabel={
              "Create Knowledge Graph"
            }

            domain={
              "knowledge graph"
            }

            onAction={
              search
                ? undefined
                : handleEmptyStateAction
            }

          />

        )}


      {/* ===========================
          PAGINATION
      ============================ */}

      {!loading &&
        filteredGraphs.length > 0 &&
        totalPages > 0 && (

          <div
            className="pagination"
            data-testid="pagination"
          >

            <button
              type="button"
              onClick={
                handlePrevious
              }
              disabled={
                page === 0
              }
            >
              Previous
            </button>


            <span>

              Page{" "}
              {page + 1}
              {" "}of{" "}
              {totalPages}

            </span>


            <button
              type="button"
              onClick={
                handleNext
              }
              disabled={
                page + 1 >=
                totalPages
              }
            >
              Next
            </button>

          </div>

        )}


      {/* ===========================
          TOTAL COUNT
      ============================ */}

      {!loading &&
        totalElements > 0 && (

          <div
            className="graph-count"
          >

            Total knowledge graphs:{" "}
            {totalElements}

          </div>

        )}

    </section>

  );
}

export default GraphList;