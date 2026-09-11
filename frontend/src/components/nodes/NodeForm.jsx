import React, { useState, useEffect } from "react";

const COLOR_PALETTE = [
  "#e5148c", // MindMesh Pink
  "#a829df", // MindMesh Purple
  "#3b82f6", // Sky Blue
  "#10b981", // Emerald
  "#f59e0b", // Amber
  "#ef4444", // Crimson
  "#06b6d4", // Cyan
  "#8b5cf6", // Violet
];

const NodeForm = ({ node, onSubmit, onClose, isSubmitting = false }) => {
  const isEdit = Boolean(node?.id);

  const [label, setLabel] = useState(node?.label || "");
  const [contentType, setContentType] = useState(node?.contentType || "TEXT");
  const [rawContent, setRawContent] = useState(node?.rawContent || "");
  const [xCoordinate, setXCoordinate] = useState(node?.xCoordinate ?? 250);
  const [yCoordinate, setYCoordinate] = useState(node?.yCoordinate ?? 200);
  const [colorHex, setColorHex] = useState(node?.colorHex || "#e5148c");
  const [error, setError] = useState("");

  useEffect(() => {
    if (node) {
      setLabel(node.label || "");
      setContentType(node.contentType || "TEXT");
      setRawContent(node.rawContent || "");
      setXCoordinate(node.xCoordinate ?? 250);
      setYCoordinate(node.yCoordinate ?? 200);
      setColorHex(node.colorHex || "#e5148c");
    }
  }, [node]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!label.trim()) {
      setError("Concept label is required.");
      return;
    }
    setError("");

    onSubmit({
      label: label.trim(),
      contentType,
      rawContent: rawContent.trim(),
      xCoordinate: Number(xCoordinate),
      yCoordinate: Number(yCoordinate),
      colorHex,
    });
  };

  return (
    <div
      className="node-modal-backdrop"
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
      onClick={onClose}
    >
      <div
        className="node-modal-content"
        style={{
          background: "linear-gradient(135deg, #1c1328 0%, #130a21 100%)",
          border: "1px solid rgba(229, 20, 140, 0.3)",
          borderRadius: "16px",
          width: "100%",
          maxWidth: "480px",
          padding: "28px",
          boxShadow: "0 20px 50px rgba(0,0,0,0.6)",
          color: "#ffffff",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "20px",
          }}
        >
          <div>
            <span
              style={{
                fontSize: "11px",
                fontWeight: "700",
                letterSpacing: "1.5px",
                color: "#e5148c",
                textTransform: "uppercase",
              }}
            >
              Concept Node
            </span>
            <h3 style={{ margin: "4px 0 0", fontSize: "20px", fontWeight: "700" }}>
              {isEdit ? "Edit Concept Node" : "Add Concept Node"}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            style={{
              background: "transparent",
              border: "none",
              color: "#9ca3af",
              fontSize: "24px",
              cursor: "pointer",
              lineHeight: 1,
            }}
          >
            ×
          </button>
        </div>

        {error && (
          <div
            role="alert"
            style={{
              background: "rgba(239, 68, 68, 0.15)",
              border: "1px solid rgba(239, 68, 68, 0.4)",
              color: "#fca5a5",
              padding: "10px 14px",
              borderRadius: "8px",
              marginBottom: "16px",
              fontSize: "13px",
            }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Label field */}
          <div style={{ marginBottom: "16px" }}>
            <label
              htmlFor="nodeLabel"
              style={{ display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px" }}
            >
              Node Label <span style={{ color: "#e5148c" }}>*</span>
            </label>
            <input
              id="nodeLabel"
              type="text"
              placeholder="e.g. Neural Attention Mechanism"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              required
              style={{
                width: "100%",
                padding: "10px 14px",
                background: "rgba(255, 255, 255, 0.05)",
                border: "1px solid rgba(255, 255, 255, 0.15)",
                borderRadius: "8px",
                color: "#ffffff",
                fontSize: "14px",
                boxSizing: "border-box",
              }}
            />
          </div>

          {/* Content Type */}
          <div style={{ marginBottom: "16px" }}>
            <label
              htmlFor="nodeContentType"
              style={{ display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px" }}
            >
              Content Type
            </label>
            <select
              id="nodeContentType"
              value={contentType}
              onChange={(e) => setContentType(e.target.value)}
              style={{
                width: "100%",
                padding: "10px 14px",
                background: "#221634",
                border: "1px solid rgba(255, 255, 255, 0.15)",
                borderRadius: "8px",
                color: "#ffffff",
                fontSize: "14px",
                boxSizing: "border-box",
              }}
            >
              <option value="TEXT">TEXT (Plain / Markdown)</option>
              <option value="IMAGE">IMAGE (Media link)</option>
              <option value="URL">URL (Web Link / Source)</option>
            </select>
          </div>

          {/* Raw Content */}
          <div style={{ marginBottom: "16px" }}>
            <label
              htmlFor="nodeRawContent"
              style={{ display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px" }}
            >
              Raw Content / Reference
            </label>
            <textarea
              id="nodeRawContent"
              rows="3"
              placeholder="Detailed description, image URI, or document hyperlink"
              value={rawContent}
              onChange={(e) => setRawContent(e.target.value)}
              style={{
                width: "100%",
                padding: "10px 14px",
                background: "rgba(255, 255, 255, 0.05)",
                border: "1px solid rgba(255, 255, 255, 0.15)",
                borderRadius: "8px",
                color: "#ffffff",
                fontSize: "14px",
                boxSizing: "border-box",
                resize: "vertical",
              }}
            />
          </div>

          {/* Color Picker Palette */}
          <div style={{ marginBottom: "20px" }}>
            <label style={{ display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "8px" }}>
              Node Accent Color
            </label>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              {COLOR_PALETTE.map((hex) => (
                <button
                  key={hex}
                  type="button"
                  onClick={() => setColorHex(hex)}
                  style={{
                    width: "28px",
                    height: "28px",
                    borderRadius: "50%",
                    background: hex,
                    border: colorHex === hex ? "3px solid #ffffff" : "2px solid transparent",
                    cursor: "pointer",
                    boxShadow: colorHex === hex ? `0 0 10px ${hex}` : "none",
                    transition: "transform 0.15s ease",
                  }}
                  title={hex}
                />
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div style={{ display: "flex", justifyContent: "flex-end", gap: "12px", marginTop: "24px" }}>
            <button
              type="button"
              onClick={onClose}
              style={{
                padding: "10px 20px",
                background: "rgba(255, 255, 255, 0.08)",
                border: "1px solid rgba(255, 255, 255, 0.15)",
                color: "#e5e7eb",
                borderRadius: "8px",
                cursor: "pointer",
                fontWeight: "600",
                fontSize: "14px",
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              style={{
                padding: "10px 24px",
                background: "linear-gradient(135deg, #e5148c 0%, #a829df 100%)",
                border: "none",
                color: "#ffffff",
                borderRadius: "8px",
                cursor: isSubmitting ? "not-allowed" : "pointer",
                fontWeight: "700",
                fontSize: "14px",
                boxShadow: "0 4px 15px rgba(229, 20, 140, 0.4)",
              }}
            >
              {isSubmitting ? "Saving..." : isEdit ? "Update Concept" : "Add Concept"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NodeForm;
