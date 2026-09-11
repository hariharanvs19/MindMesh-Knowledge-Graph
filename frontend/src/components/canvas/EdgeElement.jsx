import React from "react";

const getEdgeColor = (type) => {
  switch (type) {
    case "DEPENDS_ON":
      return "#f59e0b"; // Amber
    case "CONTRADICTS":
      return "#ef4444"; // Red
    case "SUPPORTS":
      return "#10b981"; // Emerald
    case "RELATES_TO":
    default:
      return "#a855f7"; // Purple
  }
};

const EdgeElement = ({
  edge,
  sourceNode,
  targetNode,
  isSelected,
  onSelect,
  onDelete,
}) => {
  if (!sourceNode || !targetNode) return null;

  const x1 = sourceNode.xCoordinate ?? 100;
  const y1 = sourceNode.yCoordinate ?? 100;
  const x2 = targetNode.xCoordinate ?? 300;
  const y2 = targetNode.yCoordinate ?? 300;

  // Calculate mid-point for label
  const midX = (x1 + x2) / 2;
  const midY = (y1 + y2) / 2;

  // Angle in degrees for label rotation if desired
  const dx = x2 - x1;
  const dy = y2 - y1;
  const length = Math.sqrt(dx * dx + dy * dy);

  // Shorten line so arrows don't clip inside node circle (radius = 40)
  const nodeRadius = 40;
  const offsetSource = nodeRadius / (length || 1);
  const offsetTarget = (nodeRadius + 6) / (length || 1);

  const startX = x1 + dx * offsetSource;
  const startY = y1 + dy * offsetSource;
  const endX = x2 - dx * offsetTarget;
  const endY = y2 - dy * offsetTarget;

  const strokeColor = getEdgeColor(edge.relationshipType);
  const strength = edge.connectionStrength || 1;
  const strokeWidth = Math.min(6, Math.max(2, strength));

  return (
    <g
      className={`semantic-edge-group ${isSelected ? "selected" : ""}`}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(edge);
      }}
      style={{ cursor: "pointer" }}
    >
      {/* Invisible wider hit area for easy clicking */}
      <line
        x1={startX}
        y1={startY}
        x2={endX}
        y2={endY}
        stroke="transparent"
        strokeWidth="18"
      />

      {/* Main Edge Line */}
      <line
        x1={startX}
        y1={startY}
        x2={endX}
        y2={endY}
        stroke={strokeColor}
        strokeWidth={isSelected ? strokeWidth + 2 : strokeWidth}
        strokeDasharray={
          edge.relationshipType === "DEPENDS_ON"
            ? "6 4"
            : edge.relationshipType === "CONTRADICTS"
            ? "3 3"
            : "none"
        }
        markerEnd={`url(#arrow-${edge.relationshipType || "RELATES_TO"})`}
        opacity={isSelected ? "1" : "0.85"}
      />

      {/* Label Badge */}
      <g transform={`translate(${midX}, ${midY})`}>
        <rect
          x="-45"
          y="-11"
          width="90"
          height="22"
          rx="11"
          fill="#160d24"
          stroke={strokeColor}
          strokeWidth="1"
          filter="drop-shadow(0 2px 6px rgba(0,0,0,0.5))"
        />
        <text
          y="3"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="9"
          fontWeight="600"
          letterSpacing="0.5px"
          style={{ pointerEvents: "none" }}
        >
          {edge.relationshipType || "RELATES_TO"}
        </text>

        {/* Delete button when selected */}
        {isSelected && onDelete && (
          <g
            transform="translate(48, 0)"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(edge.id);
            }}
            style={{ cursor: "pointer" }}
          >
            <circle r="8" fill="#ef4444" />
            <text
              y="3"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="9"
              fontWeight="bold"
            >
              ×
            </text>
          </g>
        )}
      </g>
    </g>
  );
};

export default EdgeElement;
