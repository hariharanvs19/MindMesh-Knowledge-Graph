import React, { useState } from "react";

export default function Graphs() {
  const [meshTitle, setMeshTitle] = useState("");
  const [domain, setDomain] = useState("");
  const [description, setDescription] = useState("");
  const [isPublic, setIsPublic] = useState(false);
  const [showGraph, setShowGraph] = useState(false);

  const buildMesh = () => {
    if (!meshTitle.trim() || !domain.trim() || !description.trim()) {
      alert("Please fill all required fields.");
      return;
    }

    setShowGraph(true);
  };

  const resetMesh = () => {
    setMeshTitle("");
    setDomain("");
    setDescription("");
    setIsPublic(false);
    setShowGraph(false);
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>

        {/* Header */}
        <div style={styles.header}>
          <div>
            <h1 style={styles.title}>Build KnowledgeGraph</h1>
            <p style={styles.subtitle}>
              Create a connected knowledge mesh from your ideas
            </p>
          </div>
        </div>

        {/* Form Card */}
        <div style={styles.card}>

          <div style={styles.formGroup}>
            <label style={styles.label}>
              Mesh Title <span style={styles.required}>*</span>
            </label>

            <input
              type="text"
              placeholder="e.g. Artificial Intelligence"
              value={meshTitle}
              onChange={(e) => setMeshTitle(e.target.value)}
              style={styles.input}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>
              Domain <span style={styles.required}>*</span>
            </label>

            <input
              type="text"
              placeholder="e.g. Computer Science"
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              style={styles.input}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>
              Description <span style={styles.required}>*</span>
            </label>

            <textarea
              placeholder="Describe the knowledge you want to organize..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              style={styles.textarea}
            />
          </div>

          <label style={styles.checkboxContainer}>
            <input
              type="checkbox"
              checked={isPublic}
              onChange={(e) => setIsPublic(e.target.checked)}
            />
            <span>Make this knowledge mesh public</span>
          </label>

          <div style={styles.buttonRow}>
            <button onClick={buildMesh} style={styles.buildButton}>
              ✨ Build Mesh
            </button>

            {showGraph && (
              <button onClick={resetMesh} style={styles.resetButton}>
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Generated Graph */}
        {showGraph && (
          <div style={styles.graphCard}>

            <div style={styles.graphHeader}>
              <div>
                <h2 style={styles.graphTitle}>{meshTitle}</h2>
                <p style={styles.graphDomain}>
                  {domain} · Knowledge Mesh
                </p>
              </div>

              <div style={styles.publicBadge}>
                {isPublic ? "🌐 Public" : "🔒 Private"}
              </div>
            </div>

            <p style={styles.graphDescription}>
              {description}
            </p>

            {/* Knowledge Graph */}
            <div style={styles.graphArea}>

              {/* Connecting Lines */}
              <svg
                width="100%"
                height="100%"
                style={styles.svg}
              >
                <line
                  x1="50%"
                  y1="50%"
                  x2="22%"
                  y2="25%"
                  stroke="#cbd5e1"
                  strokeWidth="2"
                />

                <line
                  x1="50%"
                  y1="50%"
                  x2="78%"
                  y2="25%"
                  stroke="#cbd5e1"
                  strokeWidth="2"
                />

                <line
                  x1="50%"
                  y1="50%"
                  x2="20%"
                  y2="72%"
                  stroke="#cbd5e1"
                  strokeWidth="2"
                />

                <line
                  x1="50%"
                  y1="50%"
                  x2="80%"
                  y2="72%"
                  stroke="#cbd5e1"
                  strokeWidth="2"
                />

                <line
                  x1="22%"
                  y1="25%"
                  x2="10%"
                  y2="50%"
                  stroke="#e2e8f0"
                  strokeWidth="2"
                />

                <line
                  x1="78%"
                  y1="25%"
                  x2="90%"
                  y2="50%"
                  stroke="#e2e8f0"
                  strokeWidth="2"
                />
              </svg>

              {/* Center Node */}
              <div
                style={{
                  ...styles.node,
                  ...styles.centerNode,
                }}
              >
                <div style={styles.nodeIcon}>🧠</div>
                <strong>{meshTitle}</strong>
                <small>Core Concept</small>
              </div>

              {/* Machine Learning */}
              <div
                style={{
                  ...styles.node,
                  position: "absolute",
                  left: "14%",
                  top: "17%",
                }}
              >
                <div style={styles.nodeIcon}>🤖</div>
                <strong>Machine Learning</strong>
                <small>Learning Systems</small>
              </div>

              {/* Deep Learning */}
              <div
                style={{
                  ...styles.node,
                  position: "absolute",
                  right: "14%",
                  top: "17%",
                }}
              >
                <div style={styles.nodeIcon}>🧬</div>
                <strong>Deep Learning</strong>
                <small>Neural Networks</small>
              </div>

              {/* Computer Vision */}
              <div
                style={{
                  ...styles.node,
                  position: "absolute",
                  left: "12%",
                  bottom: "15%",
                }}
              >
                <div style={styles.nodeIcon}>👁️</div>
                <strong>Computer Vision</strong>
                <small>Image Processing</small>
              </div>

              {/* NLP */}
              <div
                style={{
                  ...styles.node,
                  position: "absolute",
                  right: "12%",
                  bottom: "15%",
                }}
              >
                <div style={styles.nodeIcon}>💬</div>
                <strong>Natural Language</strong>
                <small>NLP & Chatbots</small>
              </div>

              {/* Robotics */}
              <div
                style={{
                  ...styles.smallNode,
                  position: "absolute",
                  left: "3%",
                  top: "44%",
                }}
              >
                Robotics
              </div>

              {/* Neural Networks */}
              <div
                style={{
                  ...styles.smallNode,
                  position: "absolute",
                  right: "3%",
                  top: "44%",
                }}
              >
                Neural Networks
              </div>

            </div>

            {/* Graph Information */}
            <div style={styles.statsContainer}>

              <div style={styles.stat}>
                <strong>7</strong>
                <span>Concepts</span>
              </div>

              <div style={styles.stat}>
                <strong>7</strong>
                <span>Relationships</span>
              </div>

              <div style={styles.stat}>
                <strong>{domain}</strong>
                <span>Domain</span>
              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}


/* =========================
   STYLES
========================= */

const styles = {

  page: {
    minHeight: "100vh",
    background: "#f8fafc",
    padding: "40px 20px",
    fontFamily:
      "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    color: "#0f172a",
  },

  container: {
    maxWidth: "1100px",
    margin: "0 auto",
  },

  header: {
    marginBottom: "25px",
  },

  title: {
    margin: 0,
    fontSize: "32px",
    fontWeight: "800",
    letterSpacing: "-0.8px",
  },

  subtitle: {
    marginTop: "8px",
    color: "#64748b",
    fontSize: "15px",
  },

  card: {
    background: "#ffffff",
    borderRadius: "16px",
    padding: "28px",
    border: "1px solid #e2e8f0",
    boxShadow: "0 8px 25px rgba(15, 23, 42, 0.06)",
  },

  formGroup: {
    marginBottom: "20px",
  },

  label: {
    display: "block",
    fontSize: "14px",
    fontWeight: "700",
    marginBottom: "8px",
  },

  required: {
    color: "#ef4444",
  },

  input: {
    width: "100%",
    boxSizing: "border-box",
    padding: "13px 15px",
    borderRadius: "9px",
    border: "1px solid #cbd5e1",
    fontSize: "15px",
    outline: "none",
  },

  textarea: {
    width: "100%",
    minHeight: "110px",
    boxSizing: "border-box",
    padding: "13px 15px",
    borderRadius: "9px",
    border: "1px solid #cbd5e1",
    fontSize: "15px",
    resize: "vertical",
    outline: "none",
    fontFamily: "inherit",
  },

  checkboxContainer: {
    display: "flex",
    alignItems: "center",
    gap: "9px",
    fontSize: "14px",
    color: "#475569",
    marginBottom: "22px",
    cursor: "pointer",
  },

  buttonRow: {
    display: "flex",
    gap: "10px",
  },

  buildButton: {
    border: "none",
    borderRadius: "9px",
    padding: "12px 22px",
    background: "#0f172a",
    color: "#ffffff",
    fontSize: "15px",
    fontWeight: "700",
    cursor: "pointer",
  },

  resetButton: {
    border: "1px solid #cbd5e1",
    borderRadius: "9px",
    padding: "12px 22px",
    background: "#ffffff",
    color: "#334155",
    fontSize: "15px",
    cursor: "pointer",
  },

  graphCard: {
    marginTop: "30px",
    background: "#ffffff",
    borderRadius: "16px",
    padding: "28px",
    border: "1px solid #e2e8f0",
    boxShadow: "0 8px 25px rgba(15, 23, 42, 0.06)",
  },

  graphHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },

  graphTitle: {
    margin: 0,
    fontSize: "24px",
    fontWeight: "800",
  },

  graphDomain: {
    marginTop: "5px",
    color: "#64748b",
    fontSize: "14px",
  },

  graphDescription: {
    color: "#475569",
    lineHeight: "1.6",
    marginTop: "18px",
    fontSize: "14px",
  },

  publicBadge: {
    background: "#f1f5f9",
    padding: "7px 12px",
    borderRadius: "20px",
    fontSize: "13px",
    fontWeight: "600",
  },

  graphArea: {
    position: "relative",
    height: "520px",
    marginTop: "25px",
    background:
      "radial-gradient(circle at center, #ffffff 0%, #f8fafc 70%)",
    borderRadius: "14px",
    border: "1px solid #e2e8f0",
    overflow: "hidden",
  },

  svg: {
    position: "absolute",
    inset: 0,
  },

  node: {
    position: "absolute",
    transform: "translate(-50%, -50%)",
    minWidth: "145px",
    padding: "14px 16px",
    background: "#ffffff",
    border: "1px solid #cbd5e1",
    borderRadius: "13px",
    boxShadow: "0 8px 20px rgba(15, 23, 42, 0.09)",
    textAlign: "center",
    display: "flex",
    flexDirection: "column",
    gap: "4px",
    zIndex: 2,
  },

  centerNode: {
    left: "50%",
    top: "50%",
    minWidth: "170px",
    border: "2px solid #0f172a",
    boxShadow: "0 12px 30px rgba(15, 23, 42, 0.15)",
  },

  nodeIcon: {
    fontSize: "24px",
    marginBottom: "3px",
  },

  smallNode: {
    background: "#f1f5f9",
    border: "1px solid #cbd5e1",
    padding: "9px 13px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "600",
    zIndex: 3,
  },

  statsContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "15px",
    marginTop: "22px",
  },

  stat: {
    background: "#f8fafc",
    border: "1px solid #e2e8f0",
    borderRadius: "12px",
    padding: "16px",
    textAlign: "center",
    display: "flex",
    flexDirection: "column",
    gap: "5px",
  },
};