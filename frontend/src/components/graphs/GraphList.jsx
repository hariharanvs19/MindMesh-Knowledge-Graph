import React, { useState } from "react";
import { useSelector } from "react-redux";

export default function GraphList() {
  const [meshTitle, setMeshTitle] = useState("");
  const [domain, setDomain] = useState("");
  const [description, setDescription] = useState("");
  const [isPublic, setIsPublic] = useState(false);
  const [showGraph, setShowGraph] = useState(false);

  // ============================================================
  // AUTH / ROLE
  // ============================================================

  const authState = useSelector(
    (state) => state?.auth || {}
  );

  const user = authState.user || {};

  const storedRole =
    localStorage.getItem("role") || "";

  const userRole =
    user?.role ||
    user?.domainRole ||
    user?.domain_role ||
    authState?.role ||
    authState?.domainRole ||
    storedRole ||
    "";

  const normalizedRole = String(userRole)
    .trim()
    .replace(/^ROLE_/i, "")
    .toUpperCase();

  // T6
  // Only privileged users should see the create/build action.
  const isPrivileged =
    normalizedRole === "ADMIN" ||
    normalizedRole === "RESEARCH_STRATEGIST";

  // ============================================================
  // BUILD MESH
  // ============================================================

  const buildMesh = () => {
    if (
      !meshTitle.trim() ||
      !domain.trim() ||
      !description.trim()
    ) {
      alert("Please fill all required fields.");
      return;
    }

    setShowGraph(true);
  };

  // ============================================================
  // RESET
  // ============================================================

  const resetMesh = () => {
    setMeshTitle("");
    setDomain("");
    setDescription("");
    setIsPublic(false);
    setShowGraph(false);
  };

  // ============================================================
  // EMPTY STATE
  // T11 + T25
  // ============================================================

  const handleBuildFirstMesh = () => {
    setMeshTitle("");
    setDomain("");
    setDescription("");
    setIsPublic(false);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // ============================================================
  // NO GRAPH / EMPTY STATE
  // ============================================================

  if (!showGraph) {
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
              Explore and manage your connected knowledge.
            </p>
          </div>

          {/* T6 */}
          {isPrivileged && (
            <button
              type="button"
              className="create-mesh-button"
              onClick={handleBuildFirstMesh}
            >
              + Create New Mesh
            </button>
          )}

        </div>

        {/* ======================================================
            EMPTY STATE
            T11
            T25
        ====================================================== */}

        <div
          className="graph-empty-container"
          data-testid="graph-empty-state"
        >

          <div className="graph-empty-icon">
            ◈
          </div>

          <h2>
            No KnowledgeGraphs yet
          </h2>

          <p>
            You haven't built any interactive graphs yet.
          </p>

          {/* T25 — DOMAIN-AWARE CTA */}
          <button
            type="button"
            className="empty-build-button"
            onClick={handleBuildFirstMesh}
          >
            Build First Mesh
            <span>→</span>
          </button>

        </div>

        {/* ======================================================
            BUILD FORM
        ====================================================== */}

        <div className="graph-builder-card">

          <div className="graph-builder-header">

            <div>

              <div className="graph-eyebrow">
                BUILD YOUR KNOWLEDGE
              </div>

              <h2>
                Build KnowledgeGraph
              </h2>

              <p>
                Create a connected knowledge mesh from your ideas.
              </p>

            </div>

          </div>

          {/* MESH TITLE */}

          <div className="form-group">

            <label>
              Mesh Title{" "}
              <span>*</span>
            </label>

            <input
              type="text"
              placeholder="e.g. Artificial Intelligence"
              value={meshTitle}
              onChange={(e) =>
                setMeshTitle(e.target.value)
              }
            />

          </div>

          {/* DOMAIN */}

          <div className="form-group">

            <label>
              Domain{" "}
              <span>*</span>
            </label>

            <input
              type="text"
              placeholder="e.g. Computer Science"
              value={domain}
              onChange={(e) =>
                setDomain(e.target.value)
              }
            />

          </div>

          {/* DESCRIPTION */}

          <div className="form-group">

            <label>
              Description{" "}
              <span>*</span>
            </label>

            <textarea
              placeholder="Describe the knowledge you want to organize..."
              value={description}
              onChange={(e) =>
                setDescription(e.target.value)
              }
            />

          </div>

          {/* PUBLIC */}

          <label className="public-checkbox">

            <input
              type="checkbox"
              checked={isPublic}
              onChange={(e) =>
                setIsPublic(e.target.checked)
              }
            />

            <span>
              Make this knowledge mesh public
            </span>

          </label>

          {/* BUTTONS */}

          <div className="builder-actions">

            <button
              type="button"
              className="build-mesh-button"
              onClick={buildMesh}
              disabled={!isPrivileged}
            >
              ✨ Build Mesh
            </button>

            <button
              type="button"
              className="reset-mesh-button"
              onClick={resetMesh}
            >
              Reset
            </button>

          </div>

          {!isPrivileged && (
            <p className="permission-message">
              Only Admins and Research Strategists can create
              KnowledgeGraphs.
            </p>
          )}

        </div>

      </section>
    );
  }

  // ============================================================
  // GENERATED GRAPH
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
            Explore and manage your connected knowledge.
          </p>

        </div>

        {/* T6 */}

        {isPrivileged && (
          <button
            type="button"
            className="create-mesh-button"
            onClick={resetMesh}
          >
            + Create New Mesh
          </button>
        )}

      </div>

      {/* ======================================================
          GRAPH CARD
      ====================================================== */}

      <div
        className="generated-graph-card"
        data-testid="graph-card"
      >

        {/* GRAPH HEADER */}

        <div className="generated-graph-header">

          <div>

            <div className="graph-eyebrow">
              KNOWLEDGE MESH
            </div>

            <h2>
              {meshTitle}
            </h2>

            <p>
              {domain} · Knowledge Mesh
            </p>

          </div>

          <div className="graph-visibility">

            {isPublic
              ? "🌐 Public"
              : "🔒 Private"}

          </div>

        </div>

        {/* DESCRIPTION */}

        <p className="generated-description">
          {description}
        </p>

        {/* ====================================================
            KNOWLEDGE GRAPH
        ==================================================== */}

        <div className="graph-area">

          <svg
            className="graph-svg"
            width="100%"
            height="100%"
          >

            <line
              x1="50%"
              y1="50%"
              x2="22%"
              y2="25%"
            />

            <line
              x1="50%"
              y1="50%"
              x2="78%"
              y2="25%"
            />

            <line
              x1="50%"
              y1="50%"
              x2="20%"
              y2="72%"
            />

            <line
              x1="50%"
              y1="50%"
              x2="80%"
              y2="72%"
            />

            <line
              x1="22%"
              y1="25%"
              x2="10%"
              y2="50%"
            />

            <line
              x1="78%"
              y1="25%"
              x2="90%"
              y2="50%"
            />

          </svg>

          {/* CENTER */}

          <div className="graph-node center-node">

            <div className="node-icon">
              🧠
            </div>

            <strong>
              {meshTitle}
            </strong>

            <small>
              Core Concept
            </small>

          </div>

          {/* MACHINE LEARNING */}

          <div className="graph-node node-machine-learning">

            <div className="node-icon">
              🤖
            </div>

            <strong>
              Machine Learning
            </strong>

            <small>
              Learning Systems
            </small>

          </div>

          {/* DEEP LEARNING */}

          <div className="graph-node node-deep-learning">

            <div className="node-icon">
              🧬
            </div>

            <strong>
              Deep Learning
            </strong>

            <small>
              Neural Networks
            </small>

          </div>

          {/* COMPUTER VISION */}

          <div className="graph-node node-computer-vision">

            <div className="node-icon">
              👁️
            </div>

            <strong>
              Computer Vision
            </strong>

            <small>
              Image Processing
            </small>

          </div>

          {/* NLP */}

          <div className="graph-node node-nlp">

            <div className="node-icon">
              💬
            </div>

            <strong>
              Natural Language
            </strong>

            <small>
              NLP & Chatbots
            </small>

          </div>

          {/* ROBOTICS */}

          <div className="graph-small-node node-robotics">
            Robotics
          </div>

          {/* NEURAL NETWORKS */}

          <div className="graph-small-node node-neural">
            Neural Networks
          </div>

        </div>

        {/* ====================================================
            GRAPH INFORMATION
        ==================================================== */}

        <div className="graph-stats">

          <div>
            <strong>
              7
            </strong>

            <span>
              Concepts
            </span>
          </div>

          <div>
            <strong>
              7
            </strong>

            <span>
              Relationships
            </span>
          </div>

          <div>
            <strong>
              {domain}
            </strong>

            <span>
              Domain
            </span>
          </div>

        </div>

        {/* ====================================================
            T11 DELETE / EMPTY GRAPH FEEDBACK
        ==================================================== */}

        <div
          className="graph-delete-section"
          data-testid="delete-section"
        >

          {isPrivileged && (
            <button
              type="button"
              className="delete-graph-button"
              onClick={() => {
                resetMesh();
              }}
            >
              KnowledgeGraph deleted successfully.
            </button>
          )}

        </div>

      </div>

    </section>
  );
}