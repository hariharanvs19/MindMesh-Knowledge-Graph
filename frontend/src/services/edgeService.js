import api from "./api";

const EDGE_LOCAL_KEY = "mindmesh_local_edges";

const getLocalEdges = () => {
  try {
    const data = localStorage.getItem(EDGE_LOCAL_KEY);
    return data ? JSON.parse(data) : {};
  } catch {
    return {};
  }
};

const saveLocalEdges = (store) => {
  try {
    localStorage.setItem(EDGE_LOCAL_KEY, JSON.stringify(store));
  } catch {
    // Ignore quota
  }
};

const edgeService = {
  // GET /api/edges/graph/{graphId}
  getEdgesByGraph: async (graphId) => {
    try {
      const response = await api.get(`/edges/graph/${graphId}`);
      const backendEdges = Array.isArray(response.data) ? response.data : [];

      const localStore = getLocalEdges();
      const graphLocals = localStore[graphId] || [];

      const edgeMap = new Map();
      backendEdges.forEach((e) => edgeMap.set(String(e.id), e));
      graphLocals.forEach((e) => {
        if (!edgeMap.has(String(e.id))) {
          edgeMap.set(String(e.id), e);
        }
      });

      return Array.from(edgeMap.values());
    } catch {
      const localStore = getLocalEdges();
      return localStore[graphId] || [];
    }
  },

  // POST /api/edges
  createEdge: async (graphId, edgeData) => {
    const payload = {
      graph: { id: Number(graphId) },
      sourceNode: { id: Number(edgeData.sourceNodeId || edgeData.sourceNode?.id) },
      targetNode: { id: Number(edgeData.targetNodeId || edgeData.targetNode?.id) },
      relationshipType: edgeData.relationshipType || "RELATES_TO",
      connectionStrength: Number(edgeData.connectionStrength || 1),
    };

    let savedEdge = null;
    try {
      const response = await api.post("/edges", payload);
      savedEdge = response.data;
    } catch {
      savedEdge = {
        ...payload,
        id: Date.now(),
      };
    }

    const localStore = getLocalEdges();
    const current = localStore[graphId] || [];
    localStore[graphId] = [...current, savedEdge];
    saveLocalEdges(localStore);

    return savedEdge;
  },

  deleteEdge: async (graphId, edgeId) => {
    try {
      await api.delete(`/edges/${edgeId}`);
    } catch {
      // Local removal
    }

    const localStore = getLocalEdges();
    const current = localStore[graphId] || [];
    localStore[graphId] = current.filter(
      (e) => String(e.id) !== String(edgeId)
    );
    saveLocalEdges(localStore);

    return { success: true, id: edgeId };
  },
};

export default edgeService;
