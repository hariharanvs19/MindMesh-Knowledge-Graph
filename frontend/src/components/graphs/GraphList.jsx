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

import EmptyState from "../common/EmptyState";
import GraphForm from "./GraphForm";


const GraphList = () => {

  /* ==============================
     REDUX
  ============================== */

  const dispatch = useDispatch();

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


  /* ==============================
     LOCAL STATE
  ============================== */

  const [page, setPage] = useState(0);

  const [search, setSearch] = useState("");

  const [showForm, setShowForm] =
    useState(false);

  const [feedback, setFeedback] =
    useState("");

  const [deletingId, setDeletingId] =
    useState(null);


  /* ==============================
     USER ID
  ============================== */

  const userId =
    user?.id ||
    user?.userId ||
    user?.accountId;


  /* ==============================
     LOAD GRAPHS
  ============================== */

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


  /* ==============================
     SEARCH
  ============================== */

  const filteredGraphs = useMemo(() => {

    const query =
      search.trim().toLowerCase();

    if (!query) {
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
          .includes(query) ||

        description
          .toLowerCase()
          .includes(query)
      );

    });

  }, [
    items,
    search,
  ]);


  /* ==============================
     CREATE GRAPH
  ============================== */

  const handleCreate = async (
    graphData
  ) => {

    try {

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
        createGraph.fulfilled.match(
          result
        )
      ) {

        setShowForm(false);

        setFeedback(
          "KnowledgeGraph created successfully."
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
          result.payload ||
          "Unable to create knowledge graph."
        );

      }

    } catch (err) {

      setFeedback(
        "Unable to create knowledge graph."
      );

    }

  };


  /* ==============================
     DELETE GRAPH
     
     T11
  ============================== */

  const handleDelete = async (
    graphId
  ) => {

    if (!graphId) {
      return;
    }

    setDeletingId(graphId);

    setFeedback("");


    try {

      const result =
        await dispatch(
          deleteGraph(graphId)
        );


      if (
        deleteGraph.fulfilled.match(
          result
        )
      ) {

        /*
         * The backend contract returns:
         *
         * KnowledgeGraph deleted successfully.
         */

        setFeedback(
          result.payload?.message ||
          "KnowledgeGraph deleted successfully."
        );


        /*
         * Reload the current page.
         *
         * If this was the last graph,
         * Redux receives an empty list and
         * EmptyState is rendered.
         */

        if (userId) {

          await dispatch(
            fetchMyGraphs({
              userId,
              page,
              size: 10,
            })
          );

        }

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


  /* ==============================
     EMPTY STATE ACTION
     
     T25
  ============================== */

  const handleBuildFirstMesh = () => {

    setShowForm(true);

  };


  /* ==============================
     PAGINATION
  ============================== */

  const handlePrevious = () => {

    setPage((currentPage) =>
      Math.max(
        0,
        currentPage - 1
      )
    );

  };


  const handleNext = () => {

    setPage((currentPage) => {

      if (
        totalPages > 0 &&
        currentPage + 1 >=
          totalPages
      ) {
        return currentPage;
      }

      return currentPage + 1;

    });

  };


  /* ==============================
     RENDER
  ============================== */

  return (

    <section
      className="graph-list"
      data-testid="graph-list"
    >

      {/* ==========================
          HEADER
      =========================== */}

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


        {/* ========================
            T6
            PRIVILEGED CREATE BUTTON
        ========================= */}

        <button
          type="button"
          onClick={() =>
            setShowForm(true)
          }
        >
          + Create New Mesh
        </button>

      </div>


      {/* ==========================
          FEEDBACK
          
          T11
      =========================== */}

      {feedback && (

        <div
          className="delete-feedback"
          role="status"
          data-testid="delete-feedback"
        >
          {feedback}
        </div>

      )}


      {/* ==========================
          ERROR
      =========================== */}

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


      {/* ==========================
          CREATE FORM
      =========================== */}

      {showForm && (

        <div
          className="graph-form-container"
        >

          <GraphForm
            onSuccess={handleCreate}
            onCancel={() =>
              setShowForm(false)
            }
          />

        </div>

      )}


      {/* ==========================
          SEARCH
      =========================== */}

      <div
        className="graph-search"
      >

        <input
          aria-label="Search knowledge graphs"
          placeholder="Search knowledge graphs..."
          type="text"
          value={search}
          onChange={(event) =>
            setSearch(
              event.target.value
            )
          }
        />

      </div>


      {/* ==========================
          LOADING
      =========================== */}

      {loading && (

        <div
          className="loading-state"
          role="status"
        >
          Loading knowledge graphs...
        </div>

      )}


      {/* ==========================
          GRAPH RESULTS
      =========================== */}

      {!loading &&
        filteredGraphs.length > 0 && (

          <div
            className="graph-grid"
            data-testid="graph-results"
          >

            {filteredGraphs.map(
              (graph) => (

                <article
                  key={graph.id}
                  className="graph-card"
                  data-testid={
                    `graph-${graph.id}`
                  }
                >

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


                  {/* ==================
                      DELETE
                      
                      T11
                  =================== */}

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


      {/* ==========================
          EMPTY STATE
          
          T11 + T25
      =========================== */}

      {!loading &&
        filteredGraphs.length === 0 && (

          <EmptyState
            onAction={
              handleBuildFirstMesh
            }
          />

      )}


      {/* ==========================
          PAGINATION
      =========================== */}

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
              Page {page + 1} of{" "}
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


      {/* ==========================
          COUNT
      =========================== */}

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

};


export default GraphList;