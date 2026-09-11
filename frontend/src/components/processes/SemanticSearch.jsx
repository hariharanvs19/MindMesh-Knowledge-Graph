import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import graphService from "../../services/graphService";

const SemanticSearch = () => {
  const [query, setQuery] = useState("");
  const [graphs, setGraphs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    // Initial fetch of public / accessible graphs for exploration
    setLoading(true);
    graphService
      .getMyGraphs()
      .then((res) => {
        const list = res?.content || res?.items || (Array.isArray(res) ? res : []);
        setGraphs(list);
      })
      .catch((err) => {
        setError(err?.response?.data?.message || "Unable to initialize semantic index.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    setSearched(true);
  };

  const results = graphs.filter((g) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    const title = (g.title || "").toLowerCase();
    const desc = (g.description || "").toLowerCase();
    const domain = (g.domain || "").toLowerCase();
    return title.includes(q) || desc.includes(q) || domain.includes(q);
  });

  return (
    <div
      className="semantic-search-page"
      style={{
        minHeight: "100vh",
        background: "radial-gradient(ellipse at top, #211130 0%, #0d0614 100%)",
        color: "#ffffff",
        padding: "40px 7%",
      }}
    >
      <div style={{ maxWidth: "800px", margin: "0 auto 40px", textAlign: "center" }}>
        <span
          style={{
            fontSize: "11px",
            fontWeight: "750",
            letterSpacing: "2px",
            color: "#e5148c",
            textTransform: "uppercase",
          }}
        >
          Knowledge Retrieval
        </span>
        <h1 style={{ fontSize: "32px", fontWeight: "800", margin: "8px 0 14px" }}>
          Semantic Discovery & Search
        </h1>
        <p style={{ color: "rgba(255, 255, 255, 0.6)", fontSize: "15px", lineHeight: "1.6" }}>
          Query complex knowledge graphs, domain concepts, and semantic relationships across your workspace.
        </p>

        {/* Search Bar */}
        <form
          onSubmit={handleSearch}
          style={{
            marginTop: "28px",
            display: "flex",
            gap: "10px",
            background: "rgba(255, 255, 255, 0.05)",
            padding: "8px",
            borderRadius: "14px",
            border: "1px solid rgba(229, 20, 140, 0.3)",
            backdropFilter: "blur(12px)",
          }}
        >
          <input
            type="text"
            placeholder="Search graphs by domain, title, or semantic keywords..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{
              flex: 1,
              background: "transparent",
              border: "none",
              padding: "12px 18px",
              color: "#ffffff",
              fontSize: "15px",
              outline: "none",
            }}
          />
          <button
            type="submit"
            style={{
              background: "linear-gradient(135deg, #e5148c 0%, #a829df 100%)",
              border: "none",
              color: "#ffffff",
              padding: "12px 28px",
              borderRadius: "10px",
              cursor: "pointer",
              fontWeight: "700",
              fontSize: "14px",
              boxShadow: "0 4px 15px rgba(229, 20, 140, 0.4)",
            }}
          >
            Discover
          </button>
        </form>
      </div>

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
            textAlign: "center",
          }}
        >
          {error}
        </div>
      )}

      {loading ? (
        <div style={{ textAlign: "center", padding: "40px", color: "rgba(255,255,255,0.5)" }}>
          Indexing knowledge graphs...
        </div>
      ) : results.length === 0 ? (
        <div
          style={{
            textAlign: "center",
            padding: "60px 20px",
            background: "rgba(255, 255, 255, 0.02)",
            borderRadius: "16px",
            border: "1px solid rgba(229, 20, 140, 0.15)",
          }}
        >
          <div style={{ fontSize: "36px", marginBottom: "12px" }}>🔍</div>
          <h3 style={{ margin: "0 0 8px", fontSize: "18px" }}>
            {searched && query ? `No Matching Results for "${query}"` : "No Matching Knowledge Graphs Found"}
          </h3>
          <p style={{ color: "rgba(255, 255, 255, 0.5)", fontSize: "13px" }}>
            Try refining your query keywords or explore other conceptual domains.
          </p>
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
            gap: "20px",
          }}
        >
          {results.map((g) => (
            <div
              key={g.id}
              style={{
                background: "rgba(22, 13, 34, 0.75)",
                border: "1px solid rgba(229, 20, 140, 0.25)",
                borderRadius: "14px",
                padding: "24px",
                backdropFilter: "blur(12px)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px" }}>
                  <span
                    style={{
                      fontSize: "11px",
                      fontWeight: "700",
                      background: "rgba(229, 20, 140, 0.15)",
                      color: "#f472b6",
                      padding: "4px 10px",
                      borderRadius: "6px",
                      border: "1px solid rgba(229, 20, 140, 0.3)",
                    }}
                  >
                    {g.domain || "General"}
                  </span>
                  <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.4)" }}>
                    Complexity: {Number(g.complexityScore ?? 0).toFixed(1)}
                  </span>
                </div>

                <h3 style={{ margin: "0 0 8px", fontSize: "18px", fontWeight: "700" }}>{g.title}</h3>
                <p style={{ margin: 0, color: "rgba(255, 255, 255, 0.6)", fontSize: "13px", lineHeight: "1.5" }}>
                  {g.description || "No description provided."}
                </p>
              </div>

              <div style={{ marginTop: "20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.4)" }}>
                  {g.isPublic ? "🌐 Public Space" : "🔒 Private Mesh"}
                </span>
                <Link
                  to={`/graph/${g.id}`}
                  style={{
                    background: "rgba(255, 255, 255, 0.08)",
                    border: "1px solid rgba(229, 20, 140, 0.4)",
                    color: "#f472b6",
                    padding: "6px 14px",
                    borderRadius: "8px",
                    textDecoration: "none",
                    fontWeight: "600",
                    fontSize: "12px",
                  }}
                >
                  Open Graph →
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SemanticSearch;
