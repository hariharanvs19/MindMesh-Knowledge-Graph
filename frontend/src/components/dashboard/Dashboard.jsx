import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import StatCards from "./StatCards";
import RecentActivity from "./RecentActivity";
import CapacityBar from "../common/CapacityBar";
import SystemHealth from "../processes/SystemHealth";
import AIOrchestrator from "../processes/AIOrchestrator";
import ExportHub from "../processes/ExportHub";

const Dashboard = () => {
  const authUser = useSelector((state) => state.auth?.user);
  const username = authUser?.username || localStorage.getItem("username") || "Explorer";
  const role = authUser?.role || authUser?.domainRole || localStorage.getItem("role") || "VIEW_ANALYST";

  return (
    <div
      className="dashboard-page"
      style={{
        minHeight: "100vh",
        background: "radial-gradient(ellipse at top, #211130 0%, #0d0614 100%)",
        color: "#ffffff",
        padding: "40px 7%",
      }}
    >
      {/* Welcome Banner */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "36px",
          flexWrap: "wrap",
          gap: "20px",
        }}
      >
        <div>
          <span
            style={{
              fontSize: "11px",
              fontWeight: "750",
              letterSpacing: "2px",
              color: "#e5148c",
              textTransform: "uppercase",
            }}
          >
            Connected Knowledge Ecosystem
          </span>
          <h1 style={{ margin: "6px 0 0", fontSize: "28px", fontWeight: "800" }}>
            Welcome back, {username}
          </h1>
          <p style={{ margin: "6px 0 0", color: "rgba(255, 255, 255, 0.6)", fontSize: "14px" }}>
            Domain Role: <strong style={{ color: "#f472b6" }}>{String(role).replace(/_/g, " ")}</strong> • Real-time topological monitoring and platform metrics.
          </p>
        </div>

        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          <Link
            to="/graphs"
            style={{
              background: "linear-gradient(135deg, #e5148c 0%, #a829df 100%)",
              color: "#ffffff",
              padding: "10px 22px",
              borderRadius: "8px",
              textDecoration: "none",
              fontWeight: "700",
              fontSize: "13px",
              boxShadow: "0 4px 15px rgba(229, 20, 140, 0.4)",
            }}
          >
            Mind Graphs →
          </Link>
          <Link
            to="/search"
            style={{
              background: "rgba(255, 255, 255, 0.08)",
              border: "1px solid rgba(229, 20, 140, 0.3)",
              color: "#f472b6",
              padding: "10px 18px",
              borderRadius: "8px",
              textDecoration: "none",
              fontWeight: "600",
              fontSize: "13px",
            }}
          >
            Semantic Search
          </Link>
          <Link
            to="/collaboration"
            style={{
              background: "rgba(255, 255, 255, 0.08)",
              border: "1px solid rgba(229, 20, 140, 0.3)",
              color: "#ffffff",
              padding: "10px 18px",
              borderRadius: "8px",
              textDecoration: "none",
              fontWeight: "600",
              fontSize: "13px",
            }}
          >
            Team Collaboration
          </Link>
        </div>
      </div>

      {/* Primary Statistics Cards */}
      <StatCards />

      {/* Two Column Layout: Capacity & Processes */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))",
          gap: "24px",
          marginBottom: "24px",
        }}
      >
        <RecentActivity />

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <CapacityBar label="Conceptual Graph Capacity" used={14} max={50} unit="graphs" />
          <CapacityBar label="Semantic Relationship Limit" used={42} max={100} unit="edges" />
          <SystemHealth />
        </div>
      </div>

      {/* Second Row: AI Orchestrator & Export Hub */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))",
          gap: "24px",
        }}
      >
        <AIOrchestrator />
        <ExportHub />
      </div>
    </div>
  );
};

export default Dashboard;
