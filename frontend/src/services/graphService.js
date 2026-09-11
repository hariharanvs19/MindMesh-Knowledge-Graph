import api from "./api";
import activityService from "./activityService";

const graphService = {

  // ============================================================
  // GET MY GRAPHS
  // ============================================================

  getMyGraphs: async (
    userId,
    page = 0,
    size = 10
  ) => {
    try {
      const response = await api.get("/graphs");
      const list = Array.isArray(response.data)
        ? response.data
        : (response.data?.content || []);

      return {
        content: list,
        items: list,
        totalElements: list.length,
        totalPages: Math.max(1, Math.ceil(list.length / size)),
        page,
        size,
      };
    } catch (err) {
      // If 400/401/403 (e.g. role check or unauthenticated), try public graphs
      if (err?.response?.status === 400 || err?.response?.status === 401 || err?.response?.status === 403) {
        try {
          const pub = await api.get("/graphs/public");
          const pubList = pub.data?.content || (Array.isArray(pub.data) ? pub.data : []);
          return {
            content: pubList,
            items: pubList,
            totalElements: pubList.length,
            totalPages: pub.data?.totalPages || Math.max(1, Math.ceil(pubList.length / size)),
            page,
            size,
          };
        } catch {
          // If public also fails, throw original err
        }
      }
      throw err;
    }
  },


  // ============================================================
  // CREATE KNOWLEDGE GRAPH
  // ============================================================

  createGraph: async (
    graph
  ) => {

    let storedUser = null;

    try {

      const userData =
        localStorage.getItem("user");

      if (userData) {

        storedUser =
          JSON.parse(userData);

      }

    } catch (error) {

      console.warn(
        "Unable to read stored user:",
        error
      );

    }

    const userId =
      graph?.owner?.id ||
      storedUser?.id ||
      storedUser?.userId ||
      storedUser?.accountId ||
      localStorage.getItem("userId") ||
      null;

    const graphPayload = {
      title: graph.title,
      domain: graph.domain?.trim() || "General",
      description: graph.description || "",
      isPublic: Boolean(graph.isPublic),
    };

    if (userId) {
      graphPayload.owner = {
        id: Number(userId),
      };
    } else if (graph?.owner) {
      graphPayload.owner = graph.owner;
    }

    const response =
      await api.post(
        "/graphs",
        graphPayload
      );

    try {
      activityService.logActivity(
        "CREATE",
        response.data?.title || graphPayload.title,
        userId,
        storedUser?.username
      );
    } catch {
      // Ignore logging error
    }

    return response.data;
  },


  // ============================================================
  // UPDATE KNOWLEDGE GRAPH
  // ============================================================

  updateGraph: async (
    id,
    graph
  ) => {

    const updatePayload = {
      title: graph.title,
      domain: graph.domain?.trim() || "General",
      description: graph.description || "",
      isPublic: Boolean(graph.isPublic),
    };

    const response =
      await api.put(
        `/graphs/${id}`,
        updatePayload
      );

    try {
      activityService.logActivity(
        "UPDATE",
        response.data?.title || updatePayload.title,
        null,
        null
      );
    } catch {
      // Ignore logging error
    }

    return response.data;
  },


  // ============================================================
  // DELETE KNOWLEDGE GRAPH
  // ============================================================

  deleteGraph: async (
    id
  ) => {

    const response =
      await api.delete(
        `/graphs/${id}`
      );

    try {
      activityService.logActivity(
        "DELETE",
        `KnowledgeGraph #${id}`,
        null,
        null
      );
    } catch {
      // Ignore logging error
    }

    return response.data;
  },


  // ============================================================
  // GET SINGLE KNOWLEDGE GRAPH
  // ============================================================

  getGraphById: async (
    id
  ) => {

    const response =
      await api.get(
        `/graphs/${id}`
      );

    return response.data;
  },

};


export default graphService;