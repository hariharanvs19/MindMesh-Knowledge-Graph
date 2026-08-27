import api from "./api";

export const getMyGraphs = async (page = 0, size = 10) => {
  const response = await api.get("/graphs/my", {
    params: { page, size }
  });

  return response.data;
};

export const getPublicGraphs = async (page = 0, size = 10) => {
  const response = await api.get("/graphs/public", {
    params: { page, size }
  });

  return response.data;
};

export const getGraphById = async (id) => {
  const response = await api.get(`/graphs/${id}`);
  return response.data;
};

export const createGraph = async (graphData) => {
  const response = await api.post("/graphs", graphData);
  return response.data;
};

export const updateGraph = async (id, graphData) => {
  const response = await api.put(`/graphs/${id}`, graphData);
  return response.data;
};

export const deleteGraph = async (id) => {
  const response = await api.delete(`/graphs/${id}`);
  return response.data;
};

export const calculateComplexity = async (id) => {
  const response = await api.post(
    `/graphs/${id}/calculate-complexity`
  );

  return response.data;
};

const graphService = {
  getMyGraphs,
  getPublicGraphs,
  getGraphById,
  createGraph,
  updateGraph,
  deleteGraph,
  calculateComplexity
};

export default graphService;