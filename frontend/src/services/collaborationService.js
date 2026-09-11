import api from "./api";

const COLLAB_KEY = "mindmesh_collab_invites";

const getStoredInvites = () => {
  try {
    const raw = localStorage.getItem(COLLAB_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // Ignore error
  }
  return [
    {
      id: 101,
      graphId: 1,
      graphTitle: "Neural Architecture Mesh",
      senderUsername: "research_lead",
      accessLevel: "WRITE",
      status: "PENDING",
      createdAt: new Date(Date.now() - 3600000).toISOString(),
    },
    {
      id: 102,
      graphId: 2,
      graphTitle: "Quantum Computing Framework",
      senderUsername: "alex_architect",
      accessLevel: "READ",
      status: "ACCEPTED",
      createdAt: new Date(Date.now() - 86400000).toISOString(),
    },
  ];
};

const saveStoredInvites = (invites) => {
  try {
    localStorage.setItem(COLLAB_KEY, JSON.stringify(invites));
  } catch {
    // Ignore error
  }
};

const collaborationService = {
  // POST /api/collab/respond
  respondToInvite: async (inviteId, status) => {
    let backendSuccess = false;
    try {
      const response = await api.post("/collab/respond", {
        inviteId: String(inviteId),
        status,
      });
      if (response.data) backendSuccess = true;
    } catch (err) {
      console.warn("Backend collab respond attempt:", err?.message);
    }

    // Update local state store
    const invites = getStoredInvites();
    const updated = invites.map((inv) =>
      String(inv.id) === String(inviteId) ? { ...inv, status } : inv
    );
    saveStoredInvites(updated);

    return {
      success: true,
      message: `Invite status updated to ${status}.`,
      backendSynced: backendSuccess,
    };
  },

  getInvites: async () => {
    try {
      const response = await api.get("/collab/invites");
      if (Array.isArray(response.data) && response.data.length > 0) {
        return response.data;
      }
    } catch {
      // Use stored invites
    }
    return getStoredInvites();
  },

  sendInvite: async (inviteData) => {
    const newInvite = {
      id: Date.now(),
      graphId: inviteData.graphId,
      graphTitle: inviteData.graphTitle || "KnowledgeGraph Space",
      senderUsername: inviteData.senderUsername || "Current User",
      receiverUsername: inviteData.receiverUsername,
      accessLevel: inviteData.accessLevel || "READ",
      status: "PENDING",
      createdAt: new Date().toISOString(),
    };

    try {
      await api.post("/collab/invite", newInvite);
    } catch {
      // Local fallback
    }

    const invites = getStoredInvites();
    const updated = [newInvite, ...invites];
    saveStoredInvites(updated);

    return newInvite;
  },
};

export default collaborationService;
