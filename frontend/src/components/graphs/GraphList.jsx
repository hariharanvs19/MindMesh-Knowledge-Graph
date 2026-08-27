import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import {
  getMyGraphs,
  deleteGraph
} from "../../services/graphService";

import ErrorHandler from "../ErrorHandler";

function GraphList() {
  const [graphs, setGraphs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");

  const user = useSelector((state) => state.auth?.user);

  const role = user?.role || "";

  const isPrivileged =
    role === "ADMIN" ||
    role === "RESEARCH_STRATEGIST";

  const loadGraphs = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await getMyGraphs();

      // Supports normal array response
      if (Array.isArray(response)) {
        setGraphs(response);
      }
      // Supports Spring Page response
      else if (Array.isArray(response?.content)) {
        setGraphs(response.content);
      } else if (Array.isArray(response?.items)) {
        setGraphs(response.items);
      } else {
        setGraphs([]);
      }
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadGraphs();
  }, []);

  const handleDelete = async (id) => {
    try {
      await deleteGraph(id);

      setSuccessMessage(
        "KnowledgeGraph deleted successfully."
      );

      loadGraphs();
    } catch (err) {
      setError(err);
    }
  };

  if (loading) {
    return <p>Loading graphs...</p>;
  }

  if (error) {
    return (
      <ErrorHandler
        error={error}
        onRetry={loadGraphs}
      />
    );
  }

  return (
    <div className="graph-list">
      <h2>My Knowledge Graphs</h2>

      {isPrivileged && (
        <button type="button">
          + Create New Mesh
        </button>
      )}

      {successMessage && (
        <div
          role="alert"
          className="success-message"
          style={{ color: "green" }}
        >
          {successMessage}
        </div>
      )}

      {graphs.length === 0 ? (
        <div className="empty-state">
          <p>You haven't built any interactive graphs yet</p>

          {isPrivileged && (
            <button type="button">
              Create New Mesh
            </button>
          )}
        </div>
      ) : (
        <ul>
          {graphs.map((graph) => (
            <li key={graph.id}>
              <h3>{graph.title}</h3>

              {graph.description && (
                <p>{graph.description}</p>
              )}

              {isPrivileged && (
                <>
                  <button type="button">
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
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default GraphList;