import api from "./api";

const graphService = {

  getMyGraphs: async (
    userId,
    page = 0,
    size = 10
  ) => {

    const response =
      await api.get(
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


  createGraph: async (
    graph
  ) => {

    const response =
      await api.post(
        "/graphs",
        graph
      );

    return response.data;
  },


  deleteGraph: async (
    id
  ) => {

    const response =
      await api.delete(
        `/graphs/${id}`
      );

    return response.data;
  },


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