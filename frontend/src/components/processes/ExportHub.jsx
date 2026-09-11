import React, { useState } from "react";
import graphService from "../../services/graphService";

const ExportHub = () => {
  const [exporting, setExporting] = useState(false);
  const [downloadLink, setDownloadLink] = useState(null);

  const handleExportAll = async () => {
    try {
      setExporting(true);
      const res = await graphService.getMyGraphs();
      const list = res?.content || res?.items || (Array.isArray(res) ? res : []);
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(list, null, 2));
      setDownloadLink(dataStr);
    } catch {
      // Handle error
    } finally {
      setExporting(false);
    }
  };

  return (
    <div
      className="export-hub-panel"
      style={{
        background: "rgba(24, 15, 36, 0.7)",
        border: "1px solid rgba(229, 20, 140, 0.25)",
        borderRadius: "16px",
        padding: "24px",
        backdropFilter: "blur(12px)",
        color: "#ffffff",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
        <div>
          <span style={{ fontSize: "10px", fontWeight: "750", letterSpacing: "1.5px", color: "#e5148c", textTransform: "uppercase" }}>
            Data Portability
          </span>
          <h3 style={{ margin: "2px 0 0", fontSize: "17px", fontWeight: "750" }}>
            Export & Knowledge Hub
          </h3>
        </div>
      </div>

      <p style={{ fontSize: "13px", color: "rgba(255, 255, 255, 0.65)", lineHeight: "1.5", marginBottom: "18px" }}>
        Backup and export your graphs into standard interchangeable graph JSON formats.
      </p>

      <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
        <button
          type="button"
          onClick={handleExportAll}
          disabled={exporting}
          style={{
            background: "linear-gradient(135deg, #e5148c 0%, #a829df 100%)",
            border: "none",
            color: "#fff",
            padding: "8px 18px",
            borderRadius: "8px",
            cursor: exporting ? "wait" : "pointer",
            fontSize: "13px",
            fontWeight: "700",
          }}
        >
          {exporting ? "Generating Export..." : "Export Graphs (JSON)"}
        </button>

        {downloadLink && (
          <a
            href={downloadLink}
            download="mindmesh_knowledge_graphs.json"
            style={{
              background: "rgba(16, 185, 129, 0.2)",
              border: "1px solid rgba(16, 185, 129, 0.4)",
              color: "#34d399",
              padding: "8px 16px",
              borderRadius: "8px",
              textDecoration: "none",
              fontSize: "13px",
              fontWeight: "600",
            }}
          >
            ↓ Download JSON
          </a>
        )}
      </div>
    </div>
  );
};

export default ExportHub;
