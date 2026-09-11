import api from "./api";

const NODE_LOCAL_KEY = "mindmesh_local_nodes";

const getLocalNodes = () => {
  try {
    const data = localStorage.getItem(NODE_LOCAL_KEY);
    return data ? JSON.parse(data) : {};
  } catch {
    return {};
  }
};

const saveLocalNodes = (store) => {
  try {
    localStorage.setItem(NODE_LOCAL_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage quota
  }
};

const nodeService = {
  // GET /api/nodes/graph/{graphId}
  getNodesByGraph: async (graphId) => {
    try {
      const response = await api.get(`/nodes/graph/${graphId}`);
      const backendNodes = Array.isArray(response.data) ? response.data : [];
      
      const localStore = getLocalNodes();
      const graphLocals = localStore[graphId] || [];

      // Merge backend nodes and any locally staged/created nodes
      const nodeMap = new Map();
      backendNodes.forEach((n) => nodeMap.set(String(n.id), n));
      graphLocals.forEach((n) => {
        if (!nodeMap.has(String(n.id))) {
          nodeMap.set(String(n.id), n);
        } else {
          // If updated locally (e.g. coordinates), keep local coordinate updates
          const existing = nodeMap.get(String(n.id));
          nodeMap.set(String(n.id), { ...existing, ...n });
        }
      });

      return Array.from(nodeMap.values());
    } catch (err) {
      // Return local nodes if network/server unavailable
      const localStore = getLocalNodes();
      return localStore[graphId] || [];
    }
  },

  // POST /api/nodes/validate-layout/{graphId}
  validateLayout: async (graphId) => {
    const response = await api.post(`/nodes/validate-layout/${graphId}`);
    return response.data;
  },

  // Create concept node
  createNode: async (graphId, nodeData) => {
    const payload = {
      label: nodeData.label,
      contentType: nodeData.contentType || "TEXT",
      rawContent: nodeData.rawContent || "",
      xCoordinate: Number(nodeData.xCoordinate ?? 250),
      yCoordinate: Number(nodeData.yCoordinate ?? 200),
      colorHex: nodeData.colorHex || "#e5148c",
      graph: { id: Number(graphId) },
    };

    let savedNode = null;
    try {
      const response = await api.post("/nodes", payload);
      savedNode = response.data;
    } catch {
      // Generate synthetic ID if backend has no direct POST /api/nodes
      savedNode = {
        ...payload,
        id: Date.now(),
      };
    }

    const localStore = getLocalNodes();
    const current = localStore[graphId] || [];
    localStore[graphId] = [...current, savedNode];
    saveLocalNodes(localStore);

    return savedNode;
  },

  // Update concept node
  updateNode: async (graphId, nodeId, updates) => {
    let updatedNode = null;
    try {
      const response = await api.put(`/nodes/${nodeId}`, updates);
      updatedNode = response.data;
    } catch {
      // Local update
      updatedNode = { ...updates, id: nodeId };
    }

    const localStore = getLocalNodes();
    const current = localStore[graphId] || [];
    localStore[graphId] = current.map((n) =>
      String(n.id) === String(nodeId) ? { ...n, ...updates } : n
    );
    saveLocalNodes(localStore);

    return updatedNode;
  },

  // Delete concept node
  deleteNode: async (graphId, nodeId) => {
    try {
      await api.delete(`/nodes/${nodeId}`);
    } catch {
      // Local removal
    }

    const localStore = getLocalNodes();
    const current = localStore[graphId] || [];
    localStore[graphId] = current.filter(
      (n) => String(n.id) !== String(nodeId)
    );
    saveLocalNodes(localStore);

    return { success: true, id: nodeId };
  },
};

export default nodeService;
