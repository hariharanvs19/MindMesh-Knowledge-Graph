import React, { useEffect, useState } from "react";
import insightService from "../../services/insightService";

const StatCards = () => {
  const [stats, setStats] = useState({
    totalGraphs: 0,
    totalUsers: 0,
    publicGraphs: 0,
    avgComplexity: 0.0,
    totalNodes: 0,
    networkDensity: 0.0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    insightService.getPlatformStats().then((data) => {
      if (mounted && data) {
        setStats({
          totalGraphs: data.totalGraphs ?? 0,
          totalUsers: data.totalUsers ?? 0,
          publicGraphs: data.publicGraphs ?? 0,
          avgComplexity: Number(data.avgComplexity ?? 0.0),
          totalNodes: data.totalNodes ?? 0,
          networkDensity: Number(data.networkDensity ?? 0.0),
        });
        setLoading(false);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  const cardItems = [
    {
      title: "Total Graphs",
      value: loading ? "..." : stats.totalGraphs,
      badge: "PLATFORM",
      icon: "◈",
      gradient: "linear-gradient(135deg, rgba(229, 20, 140, 0.2) 0%, rgba(168, 41, 223, 0.1) 100%)",
      border: "rgba(229, 20, 140, 0.3)",
    },
    {
      title: "Total Users",
      value: loading ? "..." : stats.totalUsers,
      badge: "COMMUNITY",
      icon: "👥",
      gradient: "linear-gradient(135deg, rgba(168, 41, 223, 0.2) 0%, rgba(59, 130, 246, 0.1) 100%)",
      border: "rgba(168, 41, 223, 0.3)",
    },
    {
      title: "Public Knowledge Spaces",
      value: loading ? "..." : stats.publicGraphs,
      badge: "PUBLIC",
      icon: "🌐",
      gradient: "linear-gradient(135deg, rgba(16, 185, 129, 0.2) 0%, rgba(6, 182, 212, 0.1) 100%)",
      border: "rgba(16, 185, 129, 0.3)",
    },
    {
      title: "Concept Nodes",
      value: loading ? "..." : stats.totalNodes,
      badge: "CONCEPTS",
      icon: "⬡",
      gradient: "linear-gradient(135deg, rgba(245, 158, 11, 0.2) 0%, rgba(229, 20, 140, 0.1) 100%)",
      border: "rgba(245, 158, 11, 0.3)",
    },
    {
      title: "Average Complexity",
      value: loading ? "..." : stats.avgComplexity.toFixed(2),
      badge: "TOPOLOGY",
      icon: "⚡",
      gradient: "linear-gradient(135deg, rgba(239, 68, 68, 0.2) 0%, rgba(168, 41, 223, 0.1) 100%)",
      border: "rgba(239, 68, 68, 0.3)",
    },
    {
      title: "Network Density",
      value: loading ? "..." : stats.networkDensity.toFixed(2),
      badge: "DENSITY",
      icon: "✦",
      gradient: "linear-gradient(135deg, rgba(59, 130, 246, 0.2) 0%, rgba(168, 41, 223, 0.1) 100%)",
      border: "rgba(59, 130, 246, 0.3)",
    },
  ];

  return (
    <div
      className="stat-cards-grid"
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: "18px",
        marginBottom: "32px",
      }}
    >
      {cardItems.map((item, index) => (
        <div
          key={index}
          className="stat-card"
          style={{
            background: item.gradient,
            border: `1px solid ${item.border}`,
            borderRadius: "14px",
            padding: "20px 22px",
            backdropFilter: "blur(10px)",
            boxShadow: "0 10px 25px rgba(0, 0, 0, 0.2)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "12px",
            }}
          >
            <span
              style={{
                fontSize: "10px",
                fontWeight: "750",
                letterSpacing: "1.5px",
                color: "#e5148c",
                textTransform: "uppercase",
              }}
            >
              {item.badge}
            </span>
            <span style={{ fontSize: "16px" }}>{item.icon}</span>
          </div>

          <div
            style={{
              fontSize: "28px",
              fontWeight: "800",
              color: "#ffffff",
              marginBottom: "4px",
              letterSpacing: "-0.5px",
            }}
          >
            {item.value}
          </div>

          <div
            style={{
              fontSize: "12px",
              fontWeight: "500",
              color: "rgba(255, 255, 255, 0.65)",
            }}
          >
            {item.title}
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatCards;
