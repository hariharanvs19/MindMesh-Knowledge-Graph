import api from "./api";

const graphService = {

  // Get graphs belonging to the current user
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


  // Create a new KnowledgeGraph
  createGraph: async (
    graph
  ) => {
    const response = await api.post(
      "/graphs",
      graph
    );

    return response.data;
  },


  // Update an existing KnowledgeGraph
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


  // Delete a KnowledgeGraph
  deleteGraph: async (
    id
  ) => {
    const response = await api.delete(
      `/graphs/${id}`
    );

    return response.data;
  },


  // Get a single KnowledgeGraph
  getGraphById: async (
    id
  ) => {
    const response = await api.get(
      `/graphs/${id}`
    );

    return response.data;
  },

};


export default graphService;