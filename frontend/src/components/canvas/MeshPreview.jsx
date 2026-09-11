import React from "react";

const MeshPreview = ({ nodes = [], edges = [], width = 200, height = 120 }) => {
  if (!nodes || nodes.length === 0) {
    return (
      <div
        className="mesh-preview-empty"
        style={{
          width,
          height,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "rgba(255,255,255,0.02)",
          borderRadius: "8px",
          color: "rgba(255,255,255,0.4)",
          fontSize: "11px",
        }}
      >
        No topology nodes
      </div>
    );
  }

  // Find bounding box to scale into preview dimensions
  const minX = Math.min(...nodes.map((n) => n.xCoordinate ?? 100));
  const maxX = Math.max(...nodes.map((n) => n.xCoordinate ?? 100));
  const minY = Math.min(...nodes.map((n) => n.yCoordinate ?? 100));
  const maxY = Math.max(...nodes.map((n) => n.yCoordinate ?? 100));

  const rangeX = maxX - minX || 1;
  const rangeY = maxY - minY || 1;

  const padding = 20;
  const scaleX = (width - padding * 2) / rangeX;
  const scaleY = (height - padding * 2) / rangeY;
  const scale = Math.min(scaleX, scaleY, 1);

  const getCanvasPos = (node) => ({
    x: padding + ((node.xCoordinate ?? 100) - minX) * scale,
    y: padding + ((node.yCoordinate ?? 100) - minY) * scale,
  });

  const nodeMap = new Map();
  nodes.forEach((n) => nodeMap.set(String(n.id), n));

  return (
    <svg
      width={width}
      height={height}
      className="mesh-preview-svg"
      style={{
        background: "rgba(18, 11, 28, 0.6)",
        borderRadius: "8px",
        border: "1px solid rgba(229, 20, 140, 0.2)",
      }}
    >
      {/* Edges */}
      {edges.map((e, idx) => {
        const s = nodeMap.get(String(e.sourceNodeId || e.sourceNode?.id));
        const t = nodeMap.get(String(e.targetNodeId || e.targetNode?.id));
        if (!s || !t) return null;
        const p1 = getCanvasPos(s);
        const p2 = getCanvasPos(t);
        return (
          <line
            key={e.id || idx}
            x1={p1.x}
            y1={p1.y}
            x2={p2.x}
            y2={p2.y}
            stroke="rgba(229, 20, 140, 0.5)"
            strokeWidth="1.5"
          />
        );
      })}

      {/* Nodes */}
      {nodes.map((n) => {
        const pos = getCanvasPos(n);
        return (
          <circle
            key={n.id}
            cx={pos.x}
            cy={pos.y}
            r="6"
            fill={n.colorHex || "#e5148c"}
            stroke="#ffffff"
            strokeWidth="1"
          />
        );
      })}
    </svg>
  );
};

export default MeshPreview;
