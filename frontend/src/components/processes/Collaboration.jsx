import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import collaborationService from "../../services/collaborationService";
import graphService from "../../services/graphService";

const getStatusBadge = (status) => {
  switch (status) {
    case "ACCEPTED":
      return { bg: "rgba(16, 185, 129, 0.15)", text: "#10b981", border: "rgba(16, 185, 129, 0.4)" };
    case "REJECTED":
      return { bg: "rgba(239, 68, 68, 0.15)", text: "#ef4444", border: "rgba(239, 68, 68, 0.4)" };
    case "PENDING":
    default:
      return { bg: "rgba(245, 158, 11, 0.15)", text: "#f59e0b", border: "rgba(245, 158, 11, 0.4)" };
  }
};

const Collaboration = () => {
  const [invites, setInvites] = useState([]);
  const [graphs, setGraphs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState({ message: "", type: "success" });

  // Form State for Sending Invite
  const [showSendModal, setShowSendModal] = useState(false);
  const [inviteForm, setInviteForm] = useState({
    graphId: "",
    receiverUsername: "",
    accessLevel: "READ",
  });
  const [sending, setSending] = useState(false);

  const loadData = async () => {
    try {
      setLoading(true);
      const [inviteList, graphRes] = await Promise.all([
        collaborationService.getInvites(),
        graphService.getMyGraphs(),
      ]);
      setInvites(inviteList || []);
      const gList = graphRes?.content || graphRes?.items || (Array.isArray(graphRes) ? graphRes : []);
      setGraphs(gList || []);
      if (gList.length > 0 && !inviteForm.graphId) {
        setInviteForm((prev) => ({ ...prev, graphId: String(gList[0].id) }));
      }
    } catch {
      // Ignore initial load error
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleRespond = async (inviteId, status) => {
    try {
      setFeedback({ message: "", type: "success" });
      const res = await collaborationService.respondToInvite(inviteId, status);
      setInvites((prev) =>
        prev.map((inv) => (inv.id === inviteId ? { ...inv, status } : inv))
      );
      setFeedback({
        message: res.message || `Invitation ${status.toLowerCase()} successfully.`,
        type: "success",
      });
    } catch (err) {
      setFeedback({
        message: err?.response?.data?.message || `Unable to ${status.toLowerCase()} invitation.`,
        type: "error",
      });
    }
  };

  const handleSendInvite = async (e) => {
    e.preventDefault();
    if (!inviteForm.receiverUsername.trim()) {
      setFeedback({ message: "Please enter a recipient username.", type: "error" });
      return;
    }

    try {
      setSending(true);
      const selectedGraph = graphs.find((g) => String(g.id) === String(inviteForm.graphId));
      const newInv = await collaborationService.sendInvite({
        graphId: Number(inviteForm.graphId),
        graphTitle: selectedGraph?.title || `KnowledgeGraph #${inviteForm.graphId}`,
        receiverUsername: inviteForm.receiverUsername.trim(),
        accessLevel: inviteForm.accessLevel,
      });

      setInvites((prev) => [newInv, ...prev]);
      setShowSendModal(false);
      setInviteForm({
        graphId: graphs[0]?.id ? String(graphs[0].id) : "",
        receiverUsername: "",
        accessLevel: "READ",
      });
      setFeedback({ message: "Collaboration invitation sent successfully.", type: "success" });
    } catch (err) {
      setFeedback({ message: "Failed to send invitation.", type: "error" });
    } finally {
      setSending(false);
    }
  };

  return (
    <div
      className="collaboration-page"
      style={{
        minHeight: "100vh",
        background: "radial-gradient(ellipse at top, #211130 0%, #0d0614 100%)",
        color: "#ffffff",
        padding: "40px 7%",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "32px",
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
            Team Knowledge Spaces
          </span>
          <h1 style={{ margin: "6px 0 0", fontSize: "28px", fontWeight: "800" }}>
            Collaboration & Permissions
          </h1>
          <p style={{ margin: "6px 0 0", color: "rgba(255, 255, 255, 0.6)", fontSize: "14px" }}>
            Manage shared graphs, permission levels (READ / WRITE), and respond to incoming workspace invites.
          </p>
        </div>

        <div style={{ display: "flex", gap: "12px" }}>
          <button
            type="button"
            onClick={() => setShowSendModal(true)}
            style={{
              background: "linear-gradient(135deg, #e5148c 0%, #a829df 100%)",
              border: "none",
              color: "#ffffff",
              padding: "10px 22px",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "700",
              fontSize: "13px",
              boxShadow: "0 4px 15px rgba(229, 20, 140, 0.4)",
            }}
          >
            + Send Invitation
          </button>
        </div>
      </div>

      {/* Feedback Banner */}
      {feedback.message && (
        <div
          role="alert"
          style={{
            background:
              feedback.type === "error"
                ? "rgba(239, 68, 68, 0.2)"
                : "rgba(16, 185, 129, 0.2)",
            border:
              feedback.type === "error"
                ? "1px solid rgba(239, 68, 68, 0.5)"
                : "1px solid rgba(16, 185, 129, 0.5)",
            color: feedback.type === "error" ? "#fca5a5" : "#6ee7b7",
            padding: "12px 18px",
            borderRadius: "10px",
            marginBottom: "24px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span>{feedback.message}</span>
          <button
            type="button"
            onClick={() => setFeedback({ message: "", type: "success" })}
            style={{
              background: "transparent",
              border: "none",
              color: "inherit",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            ×
          </button>
        </div>
      )}

      {/* Invites Table */}
      {loading ? (
        <div style={{ padding: "40px", textAlign: "center", color: "rgba(255,255,255,0.5)" }}>
          Loading collaboration invites...
        </div>
      ) : invites.length === 0 ? (
        <div
          style={{
            padding: "60px 20px",
            textAlign: "center",
            background: "rgba(255, 255, 255, 0.02)",
            borderRadius: "16px",
            border: "1px solid rgba(229, 20, 140, 0.15)",
          }}
        >
          <div style={{ fontSize: "36px", marginBottom: "12px" }}>🤝</div>
          <h3 style={{ margin: "0 0 8px", fontSize: "18px" }}>No Pending Invitations</h3>
          <p style={{ color: "rgba(255, 255, 255, 0.5)", fontSize: "13px" }}>
            Send an invitation to collaborate with other MindMesh knowledge architects and researchers.
          </p>
        </div>
      ) : (
        <div
          style={{
            background: "rgba(22, 13, 34, 0.75)",
            border: "1px solid rgba(229, 20, 140, 0.2)",
            borderRadius: "16px",
            overflow: "hidden",
            backdropFilter: "blur(12px)",
          }}
        >
          {invites.map((inv, idx) => {
            const badge = getStatusBadge(inv.status);
            return (
              <div
                key={inv.id || idx}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "18px 24px",
                  borderBottom:
                    idx === invites.length - 1
                      ? "none"
                      : "1px solid rgba(255, 255, 255, 0.06)",
                  flexWrap: "wrap",
                  gap: "14px",
                }}
              >
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px" }}>
                    <h3 style={{ margin: 0, fontSize: "16px", fontWeight: "700" }}>
                      {inv.graphTitle || `KnowledgeGraph #${inv.graphId}`}
                    </h3>
                    <span
                      style={{
                        fontSize: "10px",
                        fontWeight: "800",
                        padding: "2px 8px",
                        borderRadius: "4px",
                        background: "rgba(168, 41, 223, 0.2)",
                        color: "#c084fc",
                        border: "1px solid rgba(168, 41, 223, 0.4)",
                      }}
                    >
                      {inv.accessLevel} ACCESS
                    </span>
                    <span
                      style={{
                        fontSize: "10px",
                        fontWeight: "800",
                        padding: "2px 8px",
                        borderRadius: "4px",
                        background: badge.bg,
                        color: badge.text,
                        border: `1px solid ${badge.border}`,
                      }}
                    >
                      {inv.status}
                    </span>
                  </div>
                  <p style={{ margin: 0, fontSize: "12px", color: "rgba(255, 255, 255, 0.5)" }}>
                    Invited by: <span style={{ color: "rgba(255,255,255,0.8)" }}>{inv.senderUsername || "Architect"}</span>
                    {inv.receiverUsername && ` • Recipient: ${inv.receiverUsername}`}
                  </p>
                </div>

                {/* Actions */}
                <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                  {inv.status === "PENDING" && (
                    <>
                      <button
                        type="button"
                        onClick={() => handleRespond(inv.id, "ACCEPTED")}
                        style={{
                          background: "rgba(16, 185, 129, 0.2)",
                          border: "1px solid rgba(16, 185, 129, 0.5)",
                          color: "#34d399",
                          padding: "8px 16px",
                          borderRadius: "8px",
                          cursor: "pointer",
                          fontWeight: "700",
                          fontSize: "12px",
                        }}
                      >
                        ✓ Accept
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRespond(inv.id, "REJECTED")}
                        style={{
                          background: "rgba(239, 68, 68, 0.15)",
                          border: "1px solid rgba(239, 68, 68, 0.4)",
                          color: "#f87171",
                          padding: "8px 16px",
                          borderRadius: "8px",
                          cursor: "pointer",
                          fontWeight: "600",
                          fontSize: "12px",
                        }}
                      >
                        ✕ Reject
                      </button>
                    </>
                  )}

                  {inv.status === "ACCEPTED" && inv.graphId && (
                    <Link
                      to={`/graph/${inv.graphId}`}
                      style={{
                        background: "rgba(255, 255, 255, 0.08)",
                        border: "1px solid rgba(229, 20, 140, 0.3)",
                        color: "#f472b6",
                        padding: "8px 16px",
                        borderRadius: "8px",
                        textDecoration: "none",
                        fontWeight: "600",
                        fontSize: "12px",
                      }}
                    >
                      Open Workspace →
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Send Invite Modal */}
      {showSendModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(10, 6, 18, 0.85)",
            backdropFilter: "blur(8px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 2000,
            padding: "20px",
          }}
          onClick={() => setShowSendModal(false)}
        >
          <div
            style={{
              background: "linear-gradient(135deg, #1c1328 0%, #130a21 100%)",
              border: "1px solid rgba(229, 20, 140, 0.3)",
              borderRadius: "16px",
              width: "100%",
              maxWidth: "460px",
              padding: "28px",
              boxShadow: "0 20px 50px rgba(0,0,0,0.6)",
              color: "#ffffff",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 style={{ margin: "0 0 16px", fontSize: "18px", fontWeight: "700" }}>
              Invite Collaborator
            </h3>

            <form onSubmit={handleSendInvite}>
              <div style={{ marginBottom: "14px" }}>
                <label style={{ display: "block", fontSize: "12px", fontWeight: "600", marginBottom: "6px" }}>
                  Knowledge Graph
                </label>
                <select
                  value={inviteForm.graphId}
                  onChange={(e) => setInviteForm({ ...inviteForm, graphId: e.target.value })}
                  style={{
                    width: "100%",
                    padding: "10px",
                    background: "#221634",
                    border: "1px solid rgba(255,255,255,0.15)",
                    borderRadius: "8px",
                    color: "#fff",
                  }}
                >
                  {graphs.map((g) => (
                    <option key={g.id} value={g.id}>
                      {g.title}
                    </option>
                  ))}
                </select>
              </div>

              <div style={{ marginBottom: "14px" }}>
                <label style={{ display: "block", fontSize: "12px", fontWeight: "600", marginBottom: "6px" }}>
                  Recipient Username
                </label>
                <input
                  type="text"
                  placeholder="e.g. john_analyst or jane_doe"
                  value={inviteForm.receiverUsername}
                  onChange={(e) => setInviteForm({ ...inviteForm, receiverUsername: e.target.value })}
                  required
                  style={{
                    width: "100%",
                    padding: "10px",
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.15)",
                    borderRadius: "8px",
                    color: "#fff",
                    boxSizing: "border-box",
                  }}
                />
              </div>

              <div style={{ marginBottom: "20px" }}>
                <label style={{ display: "block", fontSize: "12px", fontWeight: "600", marginBottom: "6px" }}>
                  Access Permission Level
                </label>
                <select
                  value={inviteForm.accessLevel}
                  onChange={(e) => setInviteForm({ ...inviteForm, accessLevel: e.target.value })}
                  style={{
                    width: "100%",
                    padding: "10px",
                    background: "#221634",
                    border: "1px solid rgba(255,255,255,0.15)",
                    borderRadius: "8px",
                    color: "#fff",
                  }}
                >
                  <option value="READ">READ (View and query only)</option>
                  <option value="WRITE">WRITE (Create, modify nodes and edges)</option>
                </select>
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
                <button
                  type="button"
                  onClick={() => setShowSendModal(false)}
                  style={{
                    padding: "8px 16px",
                    background: "rgba(255,255,255,0.08)",
                    border: "1px solid rgba(255,255,255,0.15)",
                    color: "#e5e7eb",
                    borderRadius: "8px",
                    cursor: "pointer",
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={sending}
                  style={{
                    padding: "8px 20px",
                    background: "linear-gradient(135deg, #e5148c 0%, #a829df 100%)",
                    border: "none",
                    color: "#ffffff",
                    borderRadius: "8px",
                    cursor: sending ? "wait" : "pointer",
                    fontWeight: "700",
                  }}
                >
                  {sending ? "Sending..." : "Send Invitation"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Collaboration;
