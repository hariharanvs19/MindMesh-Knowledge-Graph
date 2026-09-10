import api from "./api";

const graphService = {

  // ============================================================
  // GET MY GRAPHS
  // ============================================================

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


  // ============================================================
  // CREATE KNOWLEDGE GRAPH
  // ============================================================

  createGraph: async (
    graph
  ) => {

    /*
     * IMPORTANT
     *
     * Do NOT change the login system.
     *
     * The backend KnowledgeGraph requires an owner.
     * We obtain the already logged-in user's information
     * from the existing Redux/localStorage flow.
     *
     * This does not change the GraphForm fields or the
     * existing test-case structure.
     */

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


    /*
     * Try all existing user-id locations.
     */

    const userId =
      storedUser?.id ||
      storedUser?.userId ||
      storedUser?.accountId ||
      localStorage.getItem("userId") ||
      null;


    /*
     * Build the request without modifying
     * the original graph object.
     */

    const graphPayload = {

      ...graph,

    };


    /*
     * Backend KnowledgeGraph has:
     *
     * owner -> SystemAccount
     *
     * Therefore send the owner reference when
     * the logged-in user's ID is available.
     */

    if (
      userId &&
      !graphPayload.owner
    ) {

      graphPayload.owner = {
        id: userId,
      };

    }


    /*
     * Send POST /api/graphs
     */

    const response =
      await api.post(
        "/graphs",
        graphPayload
      );

    return response.data;
  },


  // ============================================================
  // UPDATE KNOWLEDGE GRAPH
  // ============================================================

  updateGraph: async (
    id,
    graph
  ) => {

    const response =
      await api.put(
        `/graphs/${id}`,
        graph
      );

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