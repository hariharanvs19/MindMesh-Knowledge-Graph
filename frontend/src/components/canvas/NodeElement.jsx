import React from "react";

const NodeElement = ({
  node,
  isSelected,
  onSelect,
  onStartDrag,
  onEdit,
  onDelete,
}) => {
  const {
    id,
    label,
    contentType = "TEXT",
    rawContent = "",
    xCoordinate = 100,
    yCoordinate = 100,
    colorHex = "#e5148c",
  } = node;

  const handleMouseDown = (e) => {
    // Only drag with left mouse button
    if (e.button !== 0) return;
    e.stopPropagation();
    onSelect(node);
    onStartDrag(e, node);
  };

  const getContentTypeIcon = (type) => {
    switch (type) {
      case "IMAGE":
        return "🖼";
      case "URL":
        return "🔗";
      case "TEXT":
      default:
        return "📄";
    }
  };

  return (
    <g
      transform={`translate(${xCoordinate}, ${yCoordinate})`}
      className={`concept-node-group ${isSelected ? "selected" : ""}`}
      onMouseDown={handleMouseDown}
      style={{ cursor: "grab", userSelect: "none" }}
    >
      <title>{label}{rawContent ? `: ${rawContent}` : ""}</title>
      {/* Glow filter / halo when selected */}
      {isSelected && (
        <circle
          r="48"
          fill="none"
          stroke={colorHex}
          strokeWidth="3"
          strokeDasharray="4 4"
          opacity="0.8"
        >
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0"
            to="360"
            dur="10s"
            repeatCount="indefinite"
          />
        </circle>
      )}

      {/* Main node circular body */}
      <circle
        r="40"
        fill="#1e102a"
        stroke={colorHex}
        strokeWidth={isSelected ? "3" : "2"}
        filter="drop-shadow(0 6px 16px rgba(0, 0, 0, 0.4))"
      />

      {/* Inner color ring */}
      <circle
        r="34"
        fill="rgba(255, 255, 255, 0.04)"
        stroke={colorHex}
        strokeWidth="1"
        strokeOpacity="0.4"
      />

      {/* Content type badge */}
      <circle
        cx="26"
        cy="-26"
        r="12"
        fill={colorHex}
        filter="drop-shadow(0 2px 6px rgba(0,0,0,0.3))"
      />
      <text
        x="26"
        y="-22"
        textAnchor="middle"
        fontSize="10"
        fill="#ffffff"
        style={{ pointerEvents: "none" }}
      >
        {getContentTypeIcon(contentType)}
      </text>

      {/* Label inside node */}
      <text
        x="0"
        y="-2"
        textAnchor="middle"
        fill="#ffffff"
        fontSize="12"
        fontWeight="600"
        style={{ pointerEvents: "none" }}
      >
        {label && label.length > 10 ? `${label.substring(0, 8)}...` : label || "Node"}
      </text>

      {/* Subtext (Content Type) */}
      <text
        x="0"
        y="14"
        textAnchor="middle"
        fill="rgba(255, 255, 255, 0.6)"
        fontSize="9"
        letterSpacing="1px"
        style={{ pointerEvents: "none" }}
      >
        {contentType}
      </text>

      {/* Hover/Selection Actions toolbar */}
      {isSelected && (
        <g transform="translate(0, 52)">
          {/* Edit action */}
          <g
            transform="translate(-20, 0)"
            onClick={(e) => {
              e.stopPropagation();
              onEdit(node);
            }}
            style={{ cursor: "pointer" }}
          >
            <circle r="11" fill="#3b82f6" />
            <text
              y="4"
              textAnchor="middle"
              fill="#fff"
              fontSize="11"
              fontWeight="bold"
            >
              ✎
            </text>
          </g>

          {/* Delete action */}
          <g
            transform="translate(20, 0)"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(id);
            }}
            style={{ cursor: "pointer" }}
          >
            <circle r="11" fill="#ef4444" />
            <text
              y="4"
              textAnchor="middle"
              fill="#fff"
              fontSize="11"
              fontWeight="bold"
            >
              ×
            </text>
          </g>
        </g>
      )}
    </g>
  );
};

export default NodeElement;
