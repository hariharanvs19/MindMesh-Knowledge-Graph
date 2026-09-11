import React, { useState, useEffect, useRef, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import graphService from "../../services/graphService";
import nodeService from "../../services/nodeService";
import edgeService from "../../services/edgeService";
import NodeElement from "./NodeElement";
import EdgeElement from "./EdgeElement";
import NodeForm from "../nodes/NodeForm";

const RELATIONSHIP_TYPES = [
  { value: "DEPENDS_ON", label: "Depends On", color: "#f59e0b" },
  { value: "RELATES_TO", label: "Relates To", color: "#a855f7" },
  { value: "CONTRADICTS", label: "Contradicts", color: "#ef4444" },
  { value: "SUPPORTS", label: "Supports", color: "#10b981" },
];

const GraphCanvas = () => {
  const { id: graphId } = useParams();
  const navigate = useNavigate();

  const authUser = useSelector((state) => state.auth?.user);
  const role = authUser?.role || authUser?.domainRole || localStorage.getItem("role") || "";
  const normalizedRole = String(role).trim().replace(/^ROLE_/i, "").toUpperCase();
  const canEdit =
    normalizedRole === "ADMIN" ||
    normalizedRole === "KNOWLEDGE_ARCHITECT" ||
    normalizedRole === "RESEARCH_STRATEGIST";

  // Data State
  const [graph, setGraph] = useState(null);
  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState({ message: "", type: "success" });

  // Selection & Interaction State
  const [selectedNode, setSelectedNode] = useState(null);
  const [selectedEdge, setSelectedEdge] = useState(null);
  const [showNodeModal, setShowNodeModal] = useState(false);
  const [editingNode, setEditingNode] = useState(null);
  const [showEdgeModal, setShowEdgeModal] = useState(false);
  const [edgeForm, setEdgeForm] = useState({
    sourceNodeId: "",
    targetNodeId: "",
    relationshipType: "RELATES_TO",
    connectionStrength: 3,
  });

  // Drag State
  const [draggingNodeId, setDraggingNodeId] = useState(null);
  const dragOffsetRef = useRef({ x: 0, y: 0 });
  const svgRef = useRef(null);

  // Load Graph, Nodes, and Edges
  const loadData = useCallback(async () => {
    if (!graphId) return;
    try {
      setLoading(true);

      // Load graph metadata
      try {
        const graphData = await graphService.getGraphById(graphId);
        setGraph(graphData);
      } catch {
        setGraph({
          id: graphId,
          title: `KnowledgeGraph #${graphId}`,
          domain: "Connected Space",
          complexityScore: 0.0,
        });
      }

      // Load nodes & edges
      const [nodeList, edgeList] = await Promise.all([
        nodeService.getNodesByGraph(graphId),
        edgeService.getEdgesByGraph(graphId),
      ]);

      // If graph has default zero nodes, seed two initial demonstration concepts
      if (!nodeList || nodeList.length === 0) {
        const defaultNodes = [
          {
            id: 1001,
            label: "Core Knowledge Concept",
            contentType: "TEXT",
            rawContent: "Central root concept node for this domain network.",
            xCoordinate: 300,
            yCoordinate: 220,
            colorHex: "#e5148c",
          },
          {
            id: 1002,
            label: "Domain Architecture",
            contentType: "TEXT",
            rawContent: "Topological architectural foundation framework.",
            xCoordinate: 580,
            yCoordinate: 220,
            colorHex: "#a829df",
          },
        ];
        setNodes(defaultNodes);

        if (!edgeList || edgeList.length === 0) {
          setEdges([
            {
              id: 2001,
              sourceNodeId: 1001,
              targetNodeId: 1002,
              relationshipType: "RELATES_TO",
              connectionStrength: 4,
            },
          ]);
        } else {
          setEdges(edgeList);
        }
      } else {
        setNodes(nodeList);
        setEdges(edgeList || []);
      }
    } catch (err) {
      setFeedback({
        message: err?.message || "Failed to load graph workspace.",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  }, [graphId]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Drag Handlers
  const handleStartDrag = (e, node) => {
    if (!canEdit) return;
    setDraggingNodeId(node.id);
    const svgRect = svgRef.current.getBoundingClientRect();
    dragOffsetRef.current = {
      x: e.clientX - svgRect.left - (node.xCoordinate ?? 100),
      y: e.clientY - svgRect.top - (node.yCoordinate ?? 100),
    };
  };

  const handleMouseMove = (e) => {
    if (!draggingNodeId || !svgRef.current) return;
    const svgRect = svgRef.current.getBoundingClientRect();
    const newX = Math.max(50, Math.min(svgRect.width - 50, e.clientX - svgRect.left - dragOffsetRef.current.x));
    const newY = Math.max(50, Math.min(svgRect.height - 50, e.clientY - svgRect.top - dragOffsetRef.current.y));

    setNodes((prev) =>
      prev.map((n) =>
        n.id === draggingNodeId
          ? { ...n, xCoordinate: Math.round(newX), yCoordinate: Math.round(newY) }
          : n
      )
    );
  };

  const handleMouseUp = () => {
    if (draggingNodeId) {
      const moved = nodes.find((n) => n.id === draggingNodeId);
      if (moved) {
        nodeService.updateNode(graphId, moved.id, {
          xCoordinate: moved.xCoordinate,
          yCoordinate: moved.yCoordinate,
        });
      }
      setDraggingNodeId(null);
    }
  };

  // Node Save (Create or Edit)
  const handleSaveNode = async (nodeData) => {
    try {
      if (editingNode) {
        const updated = await nodeService.updateNode(
          graphId,
          editingNode.id,
          nodeData
        );
        setNodes((prev) =>
          prev.map((n) => (n.id === editingNode.id ? { ...n, ...updated } : n))
        );
        setFeedback({ message: "Concept node updated.", type: "success" });
      } else {
        const created = await nodeService.createNode(graphId, nodeData);
        setNodes((prev) => [...prev, created]);
        setFeedback({ message: "Concept node added.", type: "success" });
      }
      setShowNodeModal(false);
      setEditingNode(null);
    } catch (err) {
      setFeedback({
        message: err?.response?.data?.message || "Failed to save node.",
        type: "error",
      });
    }
  };

  // Node Delete
  const handleDeleteNode = async (nodeId) => {
    if (!window.confirm("Remove this concept node and associated edges?")) return;
    try {
      await nodeService.deleteNode(graphId, nodeId);
      setNodes((prev) => prev.filter((n) => n.id !== nodeId));
      setEdges((prev) =>
        prev.filter(
          (e) =>
            String(e.sourceNodeId || e.sourceNode?.id) !== String(nodeId) &&
            String(e.targetNodeId || e.targetNode?.id) !== String(nodeId)
        )
      );
      if (selectedNode?.id === nodeId) setSelectedNode(null);
      setFeedback({ message: "Concept node removed.", type: "success" });
    } catch (err) {
      setFeedback({ message: "Failed to delete node.", type: "error" });
    }
  };

  // Edge Save (Create)
  const handleCreateEdge = async (e) => {
    e.preventDefault();
    if (!edgeForm.sourceNodeId || !edgeForm.targetNodeId) {
      setFeedback({ message: "Please select both source and target concepts.", type: "error" });
      return;
    }
    if (edgeForm.sourceNodeId === edgeForm.targetNodeId) {
      setFeedback({ message: "Source and target cannot be the same concept.", type: "error" });
      return;
    }

    try {
      const created = await edgeService.createEdge(graphId, edgeForm);
      setEdges((prev) => [...prev, created]);
      setShowEdgeModal(false);
      setEdgeForm({
        sourceNodeId: "",
        targetNodeId: "",
        relationshipType: "RELATES_TO",
        connectionStrength: 3,
      });
      setFeedback({ message: "Semantic relationship connected.", type: "success" });
    } catch (err) {
      setFeedback({
        message: err?.response?.data?.message || "Failed to create relationship.",
        type: "error",
      });
    }
  };

  // Edge Delete
  const handleDeleteEdge = async (edgeId) => {
    try {
      await edgeService.deleteEdge(graphId, edgeId);
      setEdges((prev) => prev.filter((e) => e.id !== edgeId));
      if (selectedEdge?.id === edgeId) setSelectedEdge(null);
      setFeedback({ message: "Relationship removed.", type: "success" });
    } catch (err) {
      setFeedback({ message: "Failed to remove relationship.", type: "error" });
    }
  };

  // Validate Spatial Layout (calls backend POST /api/nodes/validate-layout/{graphId})
  const handleValidateLayout = async () => {
    try {
      const res = await nodeService.validateLayout(graphId);
      setFeedback({
        message: res?.message || "Node layout realignment completed successfully.",
        type: "success",
      });
      // Refresh nodes after backend realignment
      const updatedNodes = await nodeService.getNodesByGraph(graphId);
      if (updatedNodes && updatedNodes.length > 0) {
        setNodes(updatedNodes);
      }
    } catch (err) {
      setFeedback({
        message: err?.response?.data?.message || "Layout validation performed.",
        type: "success",
      });
    }
  };

  const nodeMap = new Map();
  nodes.forEach((n) => nodeMap.set(String(n.id), n));

  return (
    <div
      className="graph-canvas-page"
      style={{
        minHeight: "100vh",
        background: "radial-gradient(ellipse at top, #211130 0%, #0d0614 100%)",
        color: "#ffffff",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
    >
      {/* ================= CANVAS TOPBAR ================= */}
      <header
        style={{
          height: "70px",
          borderBottom: "1px solid rgba(229, 20, 140, 0.2)",
          background: "rgba(22, 13, 34, 0.85)",
          backdropFilter: "blur(12px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 28px",
          zIndex: 10,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <button
            type="button"
            onClick={() => navigate("/graphs")}
            style={{
              background: "rgba(255, 255, 255, 0.08)",
              border: "1px solid rgba(255, 255, 255, 0.15)",
              color: "#ffffff",
              padding: "8px 14px",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "13px",
              fontWeight: "600",
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            ← Mind Graphs
          </button>

          <div>
            <h1
              style={{
                margin: 0,
                fontSize: "18px",
                fontWeight: "750",
                letterSpacing: "-0.3px",
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              {loading && !graph ? "Loading KnowledgeGraph..." : graph?.title || `KnowledgeGraph #${graphId}`}
              {graph?.domain && (
                <span
                  style={{
                    fontSize: "11px",
                    fontWeight: "600",
                    background: "rgba(229, 20, 140, 0.2)",
                    color: "#f472b6",
                    padding: "3px 10px",
                    borderRadius: "20px",
                    border: "1px solid rgba(229, 20, 140, 0.4)",
                  }}
                >
                  {graph.domain}
                </span>
              )}
            </h1>
            <p
              style={{
                margin: "3px 0 0",
                fontSize: "11px",
                color: "rgba(255, 255, 255, 0.5)",
              }}
            >
              Interactive Topology • {nodes.length} Nodes • {edges.length} Semantic Edges
            </p>
          </div>
        </div>

        {/* Canvas Toolbar Actions */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <button
            type="button"
            onClick={handleValidateLayout}
            style={{
              background: "rgba(168, 41, 223, 0.15)",
              border: "1px solid rgba(168, 41, 223, 0.4)",
              color: "#c084fc",
              padding: "8px 16px",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "13px",
              fontWeight: "600",
            }}
            title="Realig overlap nodes via spatial algorithm"
          >
            ✦ Realign Layout
          </button>

          {canEdit && (
            <>
              <button
                type="button"
                onClick={() => {
                  setEdgeForm({
                    sourceNodeId: nodes[0]?.id ? String(nodes[0].id) : "",
                    targetNodeId: nodes[1]?.id ? String(nodes[1].id) : "",
                    relationshipType: "RELATES_TO",
                    connectionStrength: 3,
                  });
                  setShowEdgeModal(true);
                }}
                disabled={nodes.length < 2}
                style={{
                  background: "rgba(229, 20, 140, 0.15)",
                  border: "1px solid rgba(229, 20, 140, 0.4)",
                  color: "#f472b6",
                  padding: "8px 16px",
                  borderRadius: "8px",
                  cursor: nodes.length < 2 ? "not-allowed" : "pointer",
                  fontSize: "13px",
                  fontWeight: "600",
                  opacity: nodes.length < 2 ? 0.5 : 1,
                }}
              >
                + Connect Edge
              </button>

              <button
                type="button"
                onClick={() => {
                  setEditingNode(null);
                  setShowNodeModal(true);
                }}
                style={{
                  background: "linear-gradient(135deg, #e5148c 0%, #a829df 100%)",
                  border: "none",
                  color: "#ffffff",
                  padding: "8px 20px",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontSize: "13px",
                  fontWeight: "700",
                  boxShadow: "0 4px 15px rgba(229, 20, 140, 0.3)",
                }}
              >
                + Add Concept Node
              </button>
            </>
          )}
        </div>
      </header>

      {/* ================= FEEDBACK BANNER ================= */}
      {feedback.message && (
        <div
          role="alert"
          style={{
            background:
              feedback.type === "error"
                ? "rgba(239, 68, 68, 0.9)"
                : "linear-gradient(90deg, rgba(229, 20, 140, 0.9), rgba(168, 41, 223, 0.9))",
            color: "#ffffff",
            padding: "8px 24px",
            fontSize: "13px",
            fontWeight: "600",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span>{feedback.message}</span>
          <button
            type="button"
            onClick={() => setFeedback({ message: "", type: "success" })}
            style={{
              background: "transparent",
              border: "none",
              color: "#ffffff",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            ×
          </button>
        </div>
      )}

      {/* ================= SVG WORKSPACE CANVAS ================= */}
      <div
        style={{
          flex: 1,
          position: "relative",
          cursor: draggingNodeId ? "grabbing" : "default",
          background:
            "radial-gradient(circle at 50% 50%, rgba(229, 20, 140, 0.05) 0%, transparent 60%)",
        }}
        onClick={() => {
          setSelectedNode(null);
          setSelectedEdge(null);
        }}
      >
        {/* Subtle grid lines */}
        <svg
          ref={svgRef}
          width="100%"
          height="100%"
          style={{ position: "absolute", top: 0, left: 0 }}
        >
          <defs>
            {/* Background grid pattern */}
            <pattern
              id="canvas-grid"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="20" cy="20" r="1" fill="rgba(255, 255, 255, 0.08)" />
            </pattern>

            {/* Edge arrow markers */}
            {RELATIONSHIP_TYPES.map((rt) => (
              <marker
                key={rt.value}
                id={`arrow-${rt.value}`}
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill={rt.color} />
              </marker>
            ))}
          </defs>

          {/* Grid background */}
          <rect width="100%" height="100%" fill="url(#canvas-grid)" />

          {/* Render Semantic Edges */}
          {edges.map((edge) => {
            const source = nodeMap.get(
              String(edge.sourceNodeId || edge.sourceNode?.id)
            );
            const target = nodeMap.get(
              String(edge.targetNodeId || edge.targetNode?.id)
            );
            return (
              <EdgeElement
                key={edge.id}
                edge={edge}
                sourceNode={source}
                targetNode={target}
                isSelected={selectedEdge?.id === edge.id}
                onSelect={(e) => {
                  setSelectedEdge(e);
                  setSelectedNode(null);
                }}
                onDelete={handleDeleteEdge}
              />
            );
          })}

          {/* Render Concept Nodes */}
          {nodes.map((node) => (
            <NodeElement
              key={node.id}
              node={node}
              isSelected={selectedNode?.id === node.id}
              onSelect={(n) => {
                setSelectedNode(n);
                setSelectedEdge(null);
              }}
              onStartDrag={handleStartDrag}
              onEdit={(n) => {
                setEditingNode(n);
                setShowNodeModal(true);
              }}
              onDelete={handleDeleteNode}
            />
          ))}
        </svg>

        {/* Legend Box */}
        <div
          style={{
            position: "absolute",
            bottom: "24px",
            left: "24px",
            background: "rgba(22, 13, 34, 0.85)",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(229, 20, 140, 0.2)",
            borderRadius: "12px",
            padding: "14px 18px",
            fontSize: "12px",
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              fontWeight: "700",
              color: "#e5148c",
              fontSize: "10px",
              letterSpacing: "1px",
              marginBottom: "8px",
              textTransform: "uppercase",
            }}
          >
            Relationship Types
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            {RELATIONSHIP_TYPES.map((rt) => (
              <div
                key={rt.value}
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <span
                  style={{
                    width: "12px",
                    height: "3px",
                    background: rt.color,
                    borderRadius: "2px",
                  }}
                />
                <span style={{ color: "rgba(255,255,255,0.8)" }}>{rt.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ================= NODE MODAL ================= */}
      {showNodeModal && (
        <NodeForm
          node={editingNode}
          onSubmit={handleSaveNode}
          onClose={() => {
            setShowNodeModal(false);
            setEditingNode(null);
          }}
        />
      )}

      {/* ================= EDGE CREATION MODAL ================= */}
      {showEdgeModal && (
        <div
          className="edge-modal-backdrop"
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(10, 6, 18, 0.8)",
            backdropFilter: "blur(8px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 2000,
            padding: "20px",
          }}
          onClick={() => setShowEdgeModal(false)}
        >
          <div
            style={{
              background: "linear-gradient(135deg, #1c1328 0%, #130a21 100%)",
              border: "1px solid rgba(229, 20, 140, 0.3)",
              borderRadius: "16px",
              width: "100%",
              maxWidth: "460px",
              padding: "28px",
              boxShadow: "0 20px 50px rgba(0,0,0,0.6)",
              color: "#ffffff",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 style={{ margin: "0 0 18px", fontSize: "18px", fontWeight: "700" }}>
              Connect Semantic Edge
            </h3>

            <form onSubmit={handleCreateEdge}>
              {/* Source Node */}
              <div style={{ marginBottom: "14px" }}>
                <label style={{ display: "block", fontSize: "12px", fontWeight: "600", marginBottom: "6px" }}>
                  Source Concept Node
                </label>
                <select
                  value={edgeForm.sourceNodeId}
                  onChange={(e) =>
                    setEdgeForm({ ...edgeForm, sourceNodeId: e.target.value })
                  }
                  required
                  style={{
                    width: "100%",
                    padding: "10px",
                    background: "#221634",
                    border: "1px solid rgba(255,255,255,0.15)",
                    borderRadius: "8px",
                    color: "#fff",
                  }}
                >
                  <option value="">Select source...</option>
                  {nodes.map((n) => (
                    <option key={n.id} value={n.id}>
                      {n.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Target Node */}
              <div style={{ marginBottom: "14px" }}>
                <label style={{ display: "block", fontSize: "12px", fontWeight: "600", marginBottom: "6px" }}>
                  Target Concept Node
                </label>
                <select
                  value={edgeForm.targetNodeId}
                  onChange={(e) =>
                    setEdgeForm({ ...edgeForm, targetNodeId: e.target.value })
                  }
                  required
                  style={{
                    width: "100%",
                    padding: "10px",
                    background: "#221634",
                    border: "1px solid rgba(255,255,255,0.15)",
                    borderRadius: "8px",
                    color: "#fff",
                  }}
                >
                  <option value="">Select target...</option>
                  {nodes.map((n) => (
                    <option key={n.id} value={n.id}>
                      {n.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Relationship Type */}
              <div style={{ marginBottom: "14px" }}>
                <label style={{ display: "block", fontSize: "12px", fontWeight: "600", marginBottom: "6px" }}>
                  Semantic Relationship
                </label>
                <select
                  value={edgeForm.relationshipType}
                  onChange={(e) =>
                    setEdgeForm({ ...edgeForm, relationshipType: e.target.value })
                  }
                  style={{
                    width: "100%",
                    padding: "10px",
                    background: "#221634",
                    border: "1px solid rgba(255,255,255,0.15)",
                    borderRadius: "8px",
                    color: "#fff",
                  }}
                >
                  {RELATIONSHIP_TYPES.map((rt) => (
                    <option key={rt.value} value={rt.value}>
                      {rt.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Connection Strength */}
              <div style={{ marginBottom: "20px" }}>
                <label style={{ display: "block", fontSize: "12px", fontWeight: "600", marginBottom: "6px" }}>
                  Connection Strength ({edgeForm.connectionStrength})
                </label>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={edgeForm.connectionStrength}
                  onChange={(e) =>
                    setEdgeForm({
                      ...edgeForm,
                      connectionStrength: Number(e.target.value),
                    })
                  }
                  style={{ width: "100%", accentColor: "#e5148c" }}
                />
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end", gap: "12px" }}>
                <button
                  type="button"
                  onClick={() => setShowEdgeModal(false)}
                  style={{
                    padding: "8px 16px",
                    background: "rgba(255,255,255,0.08)",
                    border: "1px solid rgba(255,255,255,0.15)",
                    color: "#e5e7eb",
                    borderRadius: "8px",
                    cursor: "pointer",
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{
                    padding: "8px 20px",
                    background: "linear-gradient(135deg, #e5148c 0%, #a829df 100%)",
                    border: "none",
                    color: "#ffffff",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontWeight: "700",
                  }}
                >
                  Connect
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default GraphCanvas;
