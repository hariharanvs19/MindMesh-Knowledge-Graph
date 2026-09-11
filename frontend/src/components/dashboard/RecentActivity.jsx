import React, { useEffect, useState } from "react";
import activityService from "../../services/activityService";

const getTypeStyle = (type) => {
  switch (type) {
    case "CREATE":
      return { background: "rgba(16, 185, 129, 0.15)", color: "#10b981", border: "rgba(16, 185, 129, 0.4)" };
    case "UPDATE":
      return { background: "rgba(59, 130, 246, 0.15)", color: "#3b82f6", border: "rgba(59, 130, 246, 0.4)" };
    case "DELETE":
      return { background: "rgba(239, 68, 68, 0.15)", color: "#ef4444", border: "rgba(239, 68, 68, 0.4)" };
    default:
      return { background: "rgba(229, 20, 140, 0.15)", color: "#e5148c", border: "rgba(229, 20, 140, 0.4)" };
  }
};

const RecentActivity = () => {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    activityService.getActivities().then((list) => {
      if (mounted) {
        setActivities(list || []);
        setLoading(false);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  const formatTimestamp = (ts) => {
    if (!ts) return "Just now";
    try {
      const date = new Date(ts);
      return date.toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return String(ts);
    }
  };

  return (
    <div
      className="recent-activity-card"
      style={{
        background: "rgba(24, 15, 36, 0.7)",
        border: "1px solid rgba(229, 20, 140, 0.2)",
        borderRadius: "16px",
        padding: "24px",
        backdropFilter: "blur(12px)",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "18px",
        }}
      >
        <div>
          <span
            style={{
              fontSize: "10px",
              fontWeight: "750",
              letterSpacing: "1.5px",
              color: "#e5148c",
              textTransform: "uppercase",
            }}
          >
            Audit Trail
          </span>
          <h3 style={{ margin: "2px 0 0", fontSize: "17px", fontWeight: "750", color: "#fff" }}>
            Recent Platform Activity
          </h3>
        </div>
      </div>

      {loading ? (
        <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "13px", padding: "16px 0" }}>
          Loading activities...
        </div>
      ) : activities.length === 0 ? (
        <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "13px", padding: "16px 0" }}>
          No recent activity logs recorded yet.
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {activities.slice(0, 6).map((item, idx) => {
            const style = getTypeStyle(item.type);
            return (
              <div
                key={item.id || idx}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "12px 14px",
                  background: "rgba(255, 255, 255, 0.03)",
                  borderRadius: "10px",
                  border: "1px solid rgba(255, 255, 255, 0.06)",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <span
                    style={{
                      fontSize: "10px",
                      fontWeight: "800",
                      padding: "3px 8px",
                      borderRadius: "6px",
                      background: style.background,
                      color: style.color,
                      border: `1px solid ${style.border}`,
                    }}
                  >
                    {item.type}
                  </span>
                  <div>
                    <div style={{ fontSize: "13px", fontWeight: "600", color: "#ffffff" }}>
                      {item.targetTitle || "KnowledgeGraph Action"}
                    </div>
                    <div style={{ fontSize: "11px", color: "rgba(255, 255, 255, 0.5)" }}>
                      by {item.ownerUsername || "System"}
                    </div>
                  </div>
                </div>

                <span style={{ fontSize: "11px", color: "rgba(255, 255, 255, 0.4)" }}>
                  {formatTimestamp(item.timestamp)}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default RecentActivity;
