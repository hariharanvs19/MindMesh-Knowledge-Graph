import api from "./api";

const insightService = {
  // GET /api/insights/stats
  getPlatformStats: async () => {
    try {
      const response = await api.get("/insights/stats");
      return response.data;
    } catch (err) {
      console.warn("Unable to fetch insights stats from backend:", err);
      return {
        totalGraphs: 0,
        totalUsers: 0,
        publicGraphs: 0,
        avgComplexity: 0.0,
        totalNodes: 0,
        networkDensity: 0.0,
      };
    }
  },
};

export default insightService;
