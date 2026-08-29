import api from "./api";

const graphService = {
  getMyGraphs: async (
    userId,
    page = 0,
    size = 10
  ) => {
    const response = await api.get(
      "/graphs/my",
      {
        params: {
          userId,
          page,
          size,
        },
      }
    );

    return response.data;
  },

  getPublicGraphs: async (
    page = 0,
    size = 10
  ) => {
    const response = await api.get(
      "/graphs/public",
      {
        params: {
          page,
          size,
        },
      }
    );

    return response.data;
  },

  searchGraphs: async (query) => {
    const response = await api.get(
      "/graphs/search",
      {
        params: {
          query,
        },
      }
    );

    return response.data;
  },

  getGraphById: async (id) => {
    const response = await api.get(
      `/graphs/${id}`
    );

    return response.data;
  },

  createGraph: async (graph) => {
    const response = await api.post(
      "/graphs",
      graph
    );

    return response.data;
  },

  updateGraph: async (
    id,
    graph
  ) => {
    const response = await api.put(
      `/graphs/${id}`,
      graph
    );

    return response.data;
  },

  deleteGraph: async (id) => {
    const response = await api.delete(
      `/graphs/${id}`
    );

    /*
     * Backend returns:
     * "KnowledgeGraph deleted successfully."
     */

    return response.data;
  },

  calculateComplexity: async (
    id
  ) => {
    const response = await api.post(
      `/graphs/${id}/calculate-complexity`
    );

    return response.data;
  },

  getNodes: async (graphId) => {
    const response = await api.get(
      `/nodes/graph/${graphId}`
    );

    return response.data;
  },

  validateLayout: async (
    graphId
  ) => {
    const response = await api.post(
      `/nodes/validate-layout/${graphId}`
    );

    return response.data;
  },

  getEdges: async (graphId) => {
    const response = await api.get(
      `/edges/graph/${graphId}`
    );

    return response.data;
  },

  createEdge: async (edge) => {
    const response = await api.post(
      "/edges",
      edge
    );

    return response.data;
  },

  getActivity: async () => {
    const response = await api.get(
      "/graphs/activity"
    );

    return response.data;
  },

  getAllActivity: async () => {
    const response = await api.get(
      "/graphs/activity/all"
    );

    return response.data;
  },

  getStats: async () => {
    const response = await api.get(
      "/insights/stats"
    );

    return response.data;
  },
};

export default graphService;