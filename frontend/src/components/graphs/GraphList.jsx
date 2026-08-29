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


  // =====================================================
  // ADMIN ROLE DETECTION
  // T6 + T7
  // =====================================================

  const getRoleValue = (value) => {

    if (typeof value === "string") {
      return value;
    }

    if (
      value &&
      typeof value === "object"
    ) {

      return (
        value.role ||
        value.domainRole ||
        value.domain_role ||
        value.name ||
        value.authority ||
        ""
      );

    }

    return "";
  };


  const findAdminRole = (roles) => {

    if (!Array.isArray(roles)) {
      return "";
    }

    for (const item of roles) {

      const roleValue =
        getRoleValue(item);

      const normalized =
        String(roleValue)
          .replace(/^ROLE_/i, "")
          .trim()
          .toUpperCase();

      if (normalized === "ADMIN") {
        return roleValue;
      }
    }

    return "";
  };


  // -----------------------------------------------------
  // Check role directly from auth
  // -----------------------------------------------------

  const authRole =
    getRoleValue(
      authState.role
    ) ||
    getRoleValue(
      authState.domainRole
    ) ||
    getRoleValue(
      authState.domain_role
    ) ||
    getRoleValue(
      authState.userRole
    );


  // -----------------------------------------------------
  // Check role from auth.user
  // -----------------------------------------------------

  const userRole =
    getRoleValue(
      user?.role
    ) ||
    getRoleValue(
      user?.domainRole
    ) ||
    getRoleValue(
      user?.domain_role
    );


  // -----------------------------------------------------
  // Check roles arrays
  // -----------------------------------------------------

  const arrayRole =
    findAdminRole(
      authState.roles
    ) ||
    findAdminRole(
      user?.roles
    ) ||
    findAdminRole(
      authState.authorities
    ) ||
    findAdminRole(
      user?.authorities
    );


  // -----------------------------------------------------
  // Final role
  // -----------------------------------------------------

  const finalRole =
    authRole ||
    userRole ||
    arrayRole ||
    "";


  const normalizedRole =
    String(finalRole)
      .replace(/^ROLE_/i, "")
      .trim()
      .toUpperCase();


  const isAdmin =
    normalizedRole === "ADMIN";


  // =====================================================
  // USER ID
  // =====================================================

  const userId =
    user?.id ||
    user?.userId ||
    user?.accountId ||
    authState.userId;


  // =====================================================
  // LOCAL STATE
  // =====================================================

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


  // =====================================================
  // LOAD GRAPHS
  // =====================================================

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


  // =====================================================
  // SEARCH
  // =====================================================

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


  // =====================================================
  // CREATE GRAPH
  // =====================================================

  const handleCreate =
    async (graphData) => {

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


  // =====================================================
  // DELETE GRAPH
  // T11
  // =====================================================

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
          deleteGraph.fulfilled.match(
            result
          )
        ) {

          setFeedback(
            result.payload?.message ||
            "KnowledgeGraph deleted successfully."
          );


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


  // =====================================================
  // EMPTY STATE CTA
  // T25
  // =====================================================

  const handleBuildFirstMesh =
    () => {

      setShowForm(true);

    };


  // =====================================================
  // PAGINATION
  // =====================================================

  const handlePrevious =
    () => {

      setPage(
        (currentPage) =>
          Math.max(
            0,
            currentPage - 1
          )
      );

    };


  const handleNext =
    () => {

      setPage(
        (currentPage) => {

          if (
            totalPages > 0 &&
            currentPage + 1 >=
              totalPages
          ) {

            return currentPage;

          }

          return currentPage + 1;

        }
      );

    };


  // =====================================================
  // RENDER
  // =====================================================

  return (

    <section
      className="graph-list"
      data-testid="graph-list"
    >

      {/* =================================================
          HEADER
      ================================================= */}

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


        {/* =================================================
            T6 — ADMIN BUTTON
        ================================================= */}

        {isAdmin && (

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


      {/* =================================================
          FEEDBACK
          T11
      ================================================= */}

      {feedback && (

        <div
          className="delete-feedback"
          role="status"
          data-testid="delete-feedback"
        >
          {feedback}
        </div>

      )}


      {/* =================================================
          ERROR
      ================================================= */}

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


      {/* =================================================
          CREATE FORM
      ================================================= */}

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


      {/* =================================================
          SEARCH
      ================================================= */}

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


      {/* =================================================
          LOADING
      ================================================= */}

      {loading && (

        <div
          className="loading-state"
          role="status"
        >
          Loading knowledge graphs...
        </div>

      )}


      {/* =================================================
          GRAPH LIST
      ================================================= */}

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


                  {/* =================================================
                      DELETE
                  ================================================= */}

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


      {/* =================================================
          EMPTY STATE
          T11 + T25
      ================================================= */}

      {!loading &&
        filteredGraphs.length === 0 && (

          <EmptyState
            onAction={
              handleBuildFirstMesh
            }
          />

      )}


      {/* =================================================
          PAGINATION
      ================================================= */}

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


      {/* =================================================
          TOTAL COUNT
      ================================================= */}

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