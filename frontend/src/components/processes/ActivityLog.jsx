import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import activityService from "../../services/activityService";

const getTypeBadge = (type) => {
  switch (type) {
    case "CREATE":
      return { bg: "rgba(16, 185, 129, 0.15)", text: "#10b981", border: "rgba(16, 185, 129, 0.4)" };
    case "UPDATE":
      return { bg: "rgba(59, 130, 246, 0.15)", text: "#3b82f6", border: "rgba(59, 130, 246, 0.4)" };
    case "DELETE":
      return { bg: "rgba(239, 68, 68, 0.15)", text: "#ef4444", border: "rgba(239, 68, 68, 0.4)" };
    default:
      return { bg: "rgba(229, 20, 140, 0.15)", text: "#e5148c", border: "rgba(229, 20, 140, 0.4)" };
  }
};

const ActivityLog = () => {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filterType, setFilterType] = useState("ALL");

  const fetchActivities = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await activityService.getActivities();
      setActivities(data || []);
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || "Unable to load activity logs.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchActivities();
  }, []);

  const filtered = activities.filter((act) => {
    if (filterType === "ALL") return true;
    return act.type === filterType;
  });

  return (
    <div
      className="activity-log-page"
      style={{
        minHeight: "100vh",
        background: "radial-gradient(ellipse at top, #211130 0%, #0d0614 100%)",
        color: "#ffffff",
        padding: "40px 7%",
      }}
    >
      {/* Top Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "32px" }}>
        <div>
          <div
            style={{
              fontSize: "11px",
              fontWeight: "750",
              letterSpacing: "2px",
              color: "#e5148c",
              textTransform: "uppercase",
              marginBottom: "4px",
            }}
          >
            Audit & System Traces
          </div>
          <h1 style={{ margin: 0, fontSize: "28px", fontWeight: "800" }}>Activity Logs</h1>
          <p style={{ margin: "6px 0 0", color: "rgba(255, 255, 255, 0.6)", fontSize: "14px" }}>
            Comprehensive historical record of topology creations, modifications, and deletions.
          </p>
        </div>

        <div style={{ display: "flex", gap: "12px" }}>
          <button
            type="button"
            onClick={fetchActivities}
            style={{
              background: "rgba(255, 255, 255, 0.08)",
              border: "1px solid rgba(255, 255, 255, 0.2)",
              color: "#ffffff",
              padding: "10px 18px",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "600",
              fontSize: "13px",
            }}
          >
            ↻ Refresh
          </button>
          <Link
            to="/graphs"
            style={{
              background: "linear-gradient(135deg, #e5148c 0%, #a829df 100%)",
              color: "#ffffff",
              padding: "10px 20px",
              borderRadius: "8px",
              textDecoration: "none",
              fontWeight: "700",
              fontSize: "13px",
              display: "inline-flex",
              alignItems: "center",
            }}
          >
            Explore Graphs →
          </Link>
        </div>
      </div>

      {/* Filter Tabs */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "24px" }}>
        {["ALL", "CREATE", "UPDATE", "DELETE"].map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setFilterType(t)}
            style={{
              padding: "8px 18px",
              borderRadius: "20px",
              border: filterType === t ? "1px solid #e5148c" : "1px solid rgba(255,255,255,0.1)",
              background: filterType === t ? "rgba(229, 20, 140, 0.2)" : "rgba(255, 255, 255, 0.04)",
              color: filterType === t ? "#f472b6" : "rgba(255,255,255,0.7)",
              fontWeight: "600",
              fontSize: "12px",
              cursor: "pointer",
            }}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Error State */}
      {error && (
        <div
          role="alert"
          style={{
            background: "rgba(239, 68, 68, 0.15)",
            border: "1px solid rgba(239, 68, 68, 0.4)",
            color: "#fca5a5",
            padding: "16px",
            borderRadius: "10px",
            marginBottom: "24px",
          }}
        >
          {error}
        </div>
      )}

      {/* Loading State */}
      {loading ? (
        <div style={{ padding: "40px", textAlign: "center", color: "rgba(255,255,255,0.5)" }}>
          Loading activity records...
        </div>
      ) : filtered.length === 0 ? (
        /* Empty State */
        <div
          style={{
            padding: "60px 20px",
            textAlign: "center",
            background: "rgba(255, 255, 255, 0.03)",
            border: "1px solid rgba(229, 20, 140, 0.15)",
            borderRadius: "16px",
          }}
        >
          <div style={{ fontSize: "32px", marginBottom: "12px" }}>📋</div>
          <h3 style={{ margin: "0 0 8px", fontSize: "18px" }}>No Activity Recorded</h3>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "13px" }}>
            Activities will populate as KnowledgeGraphs and concept nodes are manipulated.
          </p>
        </div>
      ) : (
        /* Activity Table / Cards */
        <div
          style={{
            background: "rgba(22, 13, 34, 0.7)",
            border: "1px solid rgba(229, 20, 140, 0.2)",
            borderRadius: "16px",
            overflow: "hidden",
            backdropFilter: "blur(12px)",
          }}
        >
          {filtered.map((item, idx) => {
            const badge = getTypeBadge(item.type);
            const formattedDate = item.timestamp
              ? new Date(item.timestamp).toLocaleString()
              : "Just now";

            return (
              <div
                key={item.id || idx}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "18px 24px",
                  borderBottom:
                    idx === filtered.length - 1
                      ? "none"
                      : "1px solid rgba(255, 255, 255, 0.06)",
                  transition: "background 0.2s ease",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                  <span
                    style={{
                      fontSize: "11px",
                      fontWeight: "800",
                      padding: "4px 10px",
                      borderRadius: "6px",
                      background: badge.bg,
                      color: badge.text,
                      border: `1px solid ${badge.border}`,
                      letterSpacing: "0.5px",
                    }}
                  >
                    {item.type}
                  </span>

                  <div>
                    <div style={{ fontSize: "15px", fontWeight: "600", color: "#ffffff" }}>
                      {item.targetTitle || "KnowledgeGraph"}
                    </div>
                    <div style={{ fontSize: "12px", color: "rgba(255, 255, 255, 0.5)", marginTop: "3px" }}>
                      Executed by: <span style={{ color: "rgba(255,255,255,0.8)" }}>{item.ownerUsername || "System Account"}</span>
                      {item.ownerId && ` (ID: ${item.ownerId})`}
                    </div>
                  </div>
                </div>

                <div style={{ fontSize: "12px", color: "rgba(255, 255, 255, 0.4)", textAlign: "right" }}>
                  {formattedDate}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ActivityLog;
