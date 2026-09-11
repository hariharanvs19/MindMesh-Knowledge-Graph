import React from "react";

const CapacityBar = ({ label = "Network Capacity", used = 0, max = 100, unit = "items" }) => {
  const percentage = Math.min(100, Math.round((used / (max || 1)) * 100));

  return (
    <div
      className="capacity-bar-container"
      style={{
        background: "rgba(255, 255, 255, 0.04)",
        border: "1px solid rgba(229, 20, 140, 0.2)",
        borderRadius: "12px",
        padding: "16px 20px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "8px",
          fontSize: "13px",
        }}
      >
        <span style={{ fontWeight: "600", color: "#ffffff" }}>{label}</span>
        <span style={{ color: "rgba(255, 255, 255, 0.6)", fontSize: "12px" }}>
          {used} / {max} {unit} ({percentage}%)
        </span>
      </div>

      <div
        style={{
          width: "100%",
          height: "8px",
          background: "rgba(255, 255, 255, 0.1)",
          borderRadius: "4px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${percentage}%`,
            height: "100%",
            background: "linear-gradient(90deg, #e5148c 0%, #a829df 100%)",
            borderRadius: "4px",
            transition: "width 0.4s ease",
          }}
        />
      </div>
    </div>
  );
};

export default CapacityBar;
