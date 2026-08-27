import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import {
  getMyGraphs,
  deleteGraph,
} from "../../services/api";

function GraphList({ onCreate, onEdit }) {
  const user = useSelector((state) => state.auth?.user);

  const role =
    user?.role ||
    localStorage.getItem("role");

  const [graphs, setGraphs] = useState([]);
  const [currentPage, setCurrentPage] = useState(0);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  const pageSize = 5;

  const fetchGraphs = async () => {
    try {
      setLoading(true);

      const response = await getMyGraphs();

      if (response?.data) {
        setGraphs(response.data);
      } else if (Array.isArray(response)) {
        setGraphs(response);
      } else {
        setGraphs([]);
      }
    } catch (error) {
      setGraphs([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGraphs();
  }, []);

  const handleDelete = async (id) => {
    try {
      await deleteGraph(id);

      setMessage("KnowledgeGraph deleted successfully.");

      fetchGraphs();
    } catch (error) {
      setMessage("Failed to delete KnowledgeGraph.");
    }
  };

  const startIndex = currentPage * pageSize;

  const currentGraphs = graphs.slice(
    startIndex,
    startIndex + pageSize
  );

  const totalPages = Math.ceil(
    graphs.length / pageSize
  );

  const handleNext = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrevious = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  if (loading) {
    return <div>Loading graphs...</div>;
  }

  return (
    <div className="graph-list">
      <h2>My Graphs</h2>

      {role === "RESEARCH_STRATEGIST" && (
        <button
          type="button"
          onClick={onCreate}
        >
          Create New Mesh
        </button>
      )}

      {message && (
        <div className="success-message">
          {message}
        </div>
      )}

      {graphs.length === 0 ? (
        <p>
          You haven't built any interactive graphs yet.
        </p>
      ) : (
        <>
          <div className="graph-items">
            {currentGraphs.map((graph) => (
              <div
                className="graph-card"
                key={graph.id}
              >
                <h3>{graph.title}</h3>

                {graph.description && (
                  <p>{graph.description}</p>
                )}

                {graph.domain && (
                  <p>
                    <strong>Domain:</strong>{" "}
                    {graph.domain}
                  </p>
                )}

                {role === "RESEARCH_STRATEGIST" && (
                  <div className="graph-actions">
                    <button
                      type="button"
                      onClick={() => onEdit(graph)}
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        handleDelete(graph.id)
                      }
                    >
                      Delete
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="pagination">
            <button
              type="button"
              onClick={handlePrevious}
              disabled={currentPage === 0}
            >
              Previous
            </button>

            <span>
              Page {currentPage + 1} of{" "}
              {totalPages}
            </span>

            <button
              type="button"
              onClick={handleNext}
              disabled={
                currentPage >= totalPages - 1
              }
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default GraphList;