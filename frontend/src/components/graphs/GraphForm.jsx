import React, {
  useEffect,
  useRef,
  useState,
} from "react";

import "./GraphForm.css";

function GraphForm({
  graph,
  onSubmit,
  onClose,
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

  const [submitting, setSubmitting] =
    useState(false);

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

    setMessage("");
    setError("");
  }, [graph]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setMessage("");
    setSubmitting(true);

    const graphData = {
      title: title.trim(),
      description: description.trim(),
      domain: domain.trim(),
      isPublic,
    };

    try {
      /*
       * IMPORTANT:
       * GraphList.jsx provides onSubmit.
       *
       * We use it instead of directly calling
       * graphService.createGraph().
       *
       * This keeps the existing Redux createGraph
       * flow and your GraphList test logic intact.
       */

      if (onSubmit) {
        await onSubmit(graphData);

        setSubmitting(false);
        return;
      }

      /*
       * Backward compatibility:
       * If GraphForm is used somewhere else without
       * onSubmit, use the old success callback.
       */

      if (onSuccess) {
        await onSuccess(graphData);

        setMessage(
          isEditMode
            ? "KnowledgeGraph updated successfully."
            : "KnowledgeGraph created successfully."
        );

        if (!isEditMode) {
          setTitle("");
          setDescription("");
          setDomain("");
          setIsPublic(false);
        }

        setSubmitting(false);
        return;
      }

      setError(
        "Unable to save KnowledgeGraph."
      );

      setSubmitting(false);
    } catch (err) {
      console.error(
        "KnowledgeGraph save error:",
        err
      );

      const backendMessage =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        err?.message ||
        "Unable to save KnowledgeGraph.";

      setError(
        String(backendMessage)
      );

      setSubmitting(false);
    }
  };

  const handleCancel = () => {
    if (onClose) {
      onClose();
      return;
    }

    if (onCancel) {
      onCancel();
    }
  };

  return (
    <div className="graph-form-container">

      <div className="graph-form-header">

        <div>
          <div className="graph-form-eyebrow">
            NEW KNOWLEDGE SPACE
          </div>

          <h2>
            {isEditMode
              ? "Update KnowledgeGraph"
              : "Build KnowledgeGraph"}
          </h2>

          <p>
            Create a connected space for your ideas,
            concepts, and relationships.
          </p>
        </div>

        {onClose && (
          <button
            type="button"
            className="graph-form-close"
            onClick={handleCancel}
            aria-label="Close"
          >
            ×
          </button>
        )}

      </div>

      {message && (
        <div
          className="success-message"
          role="alert"
        >
          {message}
        </div>
      )}

      {error && (
        <div
          className="error-message"
          role="alert"
        >
          {error}
        </div>
      )}

      <form
        className="graph-form"
        onSubmit={handleSubmit}
      >

        <div className="graph-form-field">

          <label htmlFor="title">
            Mesh Title
          </label>

          <input
            ref={titleRef}
            id="title"
            name="title"
            type="text"
            placeholder="Mesh Title"
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
            required
          />

        </div>

        <div className="graph-form-field">

          <label htmlFor="domain">
            Domain
          </label>

          <input
            id="domain"
            name="domain"
            type="text"
            placeholder="Enter Domain"
            value={domain}
            onChange={(e) =>
              setDomain(e.target.value)
            }
          />

        </div>

        <div className="graph-form-field">

          <label htmlFor="description">
            Description
          </label>

          <textarea
            id="description"
            name="description"
            placeholder="Enter Description"
            value={description}
            onChange={(e) =>
              setDescription(e.target.value)
            }
            rows="5"
          />

        </div>

        <div className="public-checkbox">

          <input
            id="isPublic"
            name="isPublic"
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

        <div className="graph-form-actions">

          <button
            type="submit"
            className="build-mesh-button"
            disabled={submitting}
          >
            {submitting
              ? "Saving..."
              : isEditMode
              ? "Update Mesh"
              : "Build Mesh"}
          </button>

          {(onClose || onCancel) && (
            <button
              type="button"
              className="cancel-mesh-button"
              onClick={handleCancel}
              disabled={submitting}
            >
              Cancel
            </button>
          )}

        </div>

      </form>

    </div>
  );
}

export default GraphForm;