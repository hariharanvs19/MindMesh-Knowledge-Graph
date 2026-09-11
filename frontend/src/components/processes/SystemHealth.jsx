import React, { useEffect, useState } from "react";
import api from "../../services/api";

const SystemHealth = () => {
  const [pingStatus, setPingStatus] = useState("Checking...");
  const [isOperational, setIsOperational] = useState(false);
  const [loading, setLoading] = useState(true);

  const checkHealth = async () => {
    try {
      setLoading(true);
      const res = await api.get("/auth/ping");
      setPingStatus(typeof res.data === "string" ? res.data : "Backend status operational.");
      setIsOperational(true);
    } catch (err) {
      setPingStatus("Unable to connect to MindMesh server.");
      setIsOperational(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkHealth();
  }, []);

  return (
    <div
      className="system-health-panel"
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
        <h3 style={{ margin: 0, fontSize: "17px", fontWeight: "750" }}>System & API Health</h3>
        <button
          type="button"
          onClick={checkHealth}
          style={{
            background: "rgba(255, 255, 255, 0.08)",
            border: "1px solid rgba(255, 255, 255, 0.15)",
            color: "#fff",
            padding: "6px 12px",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "12px",
          }}
        >
          Check Now
        </button>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "14px" }}>
        <span
          style={{
            width: "12px",
            height: "12px",
            borderRadius: "50%",
            background: isOperational ? "#10b981" : "#ef4444",
            boxShadow: isOperational ? "0 0 10px #10b981" : "0 0 10px #ef4444",
          }}
        />
        <span style={{ fontSize: "14px", fontWeight: "600" }}>
          {loading ? "Probing server..." : pingStatus}
        </span>
      </div>

      <div style={{ fontSize: "12px", color: "rgba(255, 255, 255, 0.5)", lineHeight: "1.5" }}>
        Gateway Base: <code>http://localhost:8080/api</code>
        <br />
        Security Protocol: Bearer JWT Token Interceptor
      </div>
    </div>
  );
};

export default SystemHealth;
