import React from "react";

const SearchFilterBar = ({
  searchQuery,
  onSearchChange,
  filterDomain,
  onFilterChange,
  domains = [],
  placeholder = "Search knowledge graphs...",
}) => {
  return (
    <div
      className="search-filter-bar"
      style={{
        display: "flex",
        gap: "12px",
        flexWrap: "wrap",
        alignItems: "center",
        marginBottom: "24px",
      }}
    >
      <div style={{ flex: 1, minWidth: "220px", position: "relative" }}>
        <input
          type="text"
          aria-label="Search"
          placeholder={placeholder}
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          style={{
            width: "100%",
            padding: "12px 18px",
            background: "rgba(255, 255, 255, 0.05)",
            border: "1px solid rgba(229, 20, 140, 0.25)",
            borderRadius: "10px",
            color: "#ffffff",
            fontSize: "14px",
            boxSizing: "border-box",
            backdropFilter: "blur(8px)",
          }}
        />
      </div>

      {domains.length > 0 && (
        <select
          value={filterDomain}
          onChange={(e) => onFilterChange(e.target.value)}
          style={{
            padding: "12px 16px",
            background: "#221435",
            border: "1px solid rgba(229, 20, 140, 0.25)",
            borderRadius: "10px",
            color: "#ffffff",
            fontSize: "14px",
            cursor: "pointer",
          }}
        >
          <option value="">All Domains</option>
          {domains.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
      )}
    </div>
  );
};

export default SearchFilterBar;
