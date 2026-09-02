import React, {
  useEffect,
  useRef,
  useState,
} from "react";

import graphService from "../../services/graphService";

function GraphForm({
  graph,
  onSuccess,
  onCancel,
}) {
  const titleRef = useRef(null);

  const isEditMode = Boolean(graph?.id);

  const [title, setTitle] = useState(
    graph?.title || ""
  );

  const [description, setDescription] =
    useState(
      graph?.description || ""
    );

  const [domain, setDomain] = useState(
    graph?.domain || ""
  );

  const [isPublic, setIsPublic] =
    useState(
      graph?.isPublic || false
    );

  const [message, setMessage] =
    useState("");

  const [error, setError] =
    useState("");

  useEffect(() => {
    if (titleRef.current) {
      titleRef.current.focus();
    }
  }, []);

  useEffect(() => {
    setTitle(
      graph?.title || ""
    );

    setDescription(
      graph?.description || ""
    );

    setDomain(
      graph?.domain || ""
    );

    setIsPublic(
      graph?.isPublic || false
    );
  }, [graph]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setMessage("");

    const graphData = {
      title,
      description,
      domain,
      isPublic,
    };

    try {
      if (isEditMode) {
        await graphService.updateGraph(
          graph.id,
          graphData
        );

        setMessage(
          "KnowledgeGraph updated successfully."
        );
      } else {
        await graphService.createGraph(
          graphData
        );

        setMessage(
          "KnowledgeGraph created successfully."
        );

        setTitle("");
        setDescription("");
        setDomain("");
        setIsPublic(false);
      }

      if (onSuccess) {
        onSuccess();
      }
    } catch (err) {
      setError(
        err?.response?.data?.message ||
        "Unable to save KnowledgeGraph."
      );
    }
  };

  return (
    <div className="graph-form-container">

      <h2>
        {isEditMode
          ? "Update KnowledgeGraph"
          : "Build KnowledgeGraph"}
      </h2>

      {message && (
        <div className="success-message">
          {message}
        </div>
      )}

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>

        <div>
          <label htmlFor="title">
            Mesh Title
          </label>

          <input
            ref={titleRef}
            id="title"
            type="text"
            placeholder="Mesh Title"
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
            required
          />
        </div>

        <div>
          <label htmlFor="domain">
            Domain
          </label>

          <input
            id="domain"
            type="text"
            placeholder="Enter Domain"
            value={domain}
            onChange={(e) =>
              setDomain(e.target.value)
            }
          />
        </div>

        <div>
          <label htmlFor="description">
            Description
          </label>

          <textarea
            id="description"
            placeholder="Enter Description"
            value={description}
            onChange={(e) =>
              setDescription(e.target.value)
            }
          />
        </div>

        <div className="public-checkbox">

          <input
            id="isPublic"
            type="checkbox"
            checked={isPublic}
            onChange={(e) =>
              setIsPublic(
                e.target.checked
              )
            }
          />

          <label htmlFor="isPublic">
            Public
          </label>

        </div>

        <button type="submit">
          {isEditMode
            ? "Update Mesh"
            : "Build Mesh"}
        </button>

        {isEditMode && (
          <button
            type="button"
            onClick={onCancel}
          >
            Cancel
          </button>
        )}

      </form>
    </div>
  );
}

export default GraphForm;