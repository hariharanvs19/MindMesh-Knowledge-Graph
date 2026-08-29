import api from "./api";

const authService = {
  login: async (username, password) => {
    const response = await api.post("/auth/login", {
      username,
      password,
    });

    if (response.data) {
      localStorage.setItem("user", JSON.stringify(response.data));
    }

    return response.data;
  },

  register: async (username, email, password, role) => {
    const response = await api.post("/auth/register", {
      username,
      email,
      password,
      role,
    });

    return response.data;
  },

  logout: () => {
    localStorage.removeItem("user");
  },
};

export default authService;