import React, { useEffect, useState } from "react";
import insightService from "../../services/insightService";
import StatCards from "../dashboard/StatCards";

const GlobalMetrics = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    insightService.getPlatformStats().then((data) => {
      setStats(data);
      setLoading(false);
    });
  }, []);

  return (
    <div
      className="global-metrics-page"
      style={{
        minHeight: "100vh",
        background: "radial-gradient(ellipse at top, #211130 0%, #0d0614 100%)",
        color: "#ffffff",
        padding: "40px 7%",
      }}
    >
      <div style={{ marginBottom: "32px" }}>
        <span
          style={{
            fontSize: "11px",
            fontWeight: "750",
            letterSpacing: "2px",
            color: "#e5148c",
            textTransform: "uppercase",
          }}
        >
          Telemetry & Analytics
        </span>
        <h1 style={{ margin: "6px 0 0", fontSize: "28px", fontWeight: "800" }}>
          Platform Insights & Global Metrics
        </h1>
        <p style={{ margin: "6px 0 0", color: "rgba(255, 255, 255, 0.6)", fontSize: "14px" }}>
          Real-time metrics calculated from backend graph repositories and conceptual complexity models.
        </p>
      </div>

      {/* Main Metric Cards */}
      {loading && !stats && (
        <div style={{ padding: "8px 0 16px", color: "rgba(244, 114, 182, 0.8)", fontSize: "13px" }}>
          Refreshing platform telemetry...
        </div>
      )}
      <StatCards />

      {/* Detailed Diagnostics Panels */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
          gap: "24px",
        }}
      >
        {/* Topology Complexity Panel */}
        <div
          style={{
            background: "rgba(24, 15, 36, 0.7)",
            border: "1px solid rgba(229, 20, 140, 0.25)",
            borderRadius: "16px",
            padding: "24px",
            backdropFilter: "blur(12px)",
          }}
        >
          <h3 style={{ margin: "0 0 16px", fontSize: "16px", fontWeight: "750", color: "#f472b6" }}>
            Topology Complexity Analytics
          </h3>
          <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.7)", lineHeight: "1.6" }}>
            Network complexity represents edge-to-node topological density:
            <br />
            <code>Complexity = (2 × Edges) / Nodes</code>
          </p>
          <div
            style={{
              marginTop: "20px",
              padding: "16px",
              background: "rgba(255, 255, 255, 0.03)",
              borderRadius: "10px",
              border: "1px solid rgba(255, 255, 255, 0.06)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px", fontSize: "13px" }}>
              <span>Platform Average Complexity</span>
              <strong style={{ color: "#e5148c" }}>
                {stats ? Number(stats.avgComplexity ?? 0).toFixed(2) : "0.00"}
              </strong>
            </div>
            <div
              style={{
                width: "100%",
                height: "6px",
                background: "rgba(255, 255, 255, 0.1)",
                borderRadius: "3px",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${Math.min(100, ((stats?.avgComplexity || 0) / 5) * 100)}%`,
                  height: "100%",
                  background: "linear-gradient(90deg, #e5148c, #a829df)",
                }}
              />
            </div>
          </div>
        </div>

        {/* Network Density Panel */}
        <div
          style={{
            background: "rgba(24, 15, 36, 0.7)",
            border: "1px solid rgba(168, 41, 223, 0.25)",
            borderRadius: "16px",
            padding: "24px",
            backdropFilter: "blur(12px)",
          }}
        >
          <h3 style={{ margin: "0 0 16px", fontSize: "16px", fontWeight: "750", color: "#c084fc" }}>
            Semantic Density Ratio
          </h3>
          <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.7)", lineHeight: "1.6" }}>
            Ratio of semantic concepts clustered per knowledge graph domain:
            <br />
            <code>Density = Total Nodes / Total Graphs</code>
          </p>
          <div
            style={{
              marginTop: "20px",
              padding: "16px",
              background: "rgba(255, 255, 255, 0.03)",
              borderRadius: "10px",
              border: "1px solid rgba(255, 255, 255, 0.06)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px", fontSize: "13px" }}>
              <span>Network Density Value</span>
              <strong style={{ color: "#a829df" }}>
                {stats ? Number(stats.networkDensity ?? 0).toFixed(2) : "0.00"}
              </strong>
            </div>
            <div
              style={{
                width: "100%",
                height: "6px",
                background: "rgba(255, 255, 255, 0.1)",
                borderRadius: "3px",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${Math.min(100, ((stats?.networkDensity || 0) / 10) * 100)}%`,
                  height: "100%",
                  background: "linear-gradient(90deg, #a829df, #3b82f6)",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GlobalMetrics;
