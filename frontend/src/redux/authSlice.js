import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import authService from "../services/authService";

export const loginUser = createAsyncThunk(
  "auth/login",
  async (credentials) => {
    return await authService.login(credentials);
  }
);

const initialState = {
  user: null,
  token: localStorage.getItem("token") || null,
  loading: false,
  error: null
};

const authSlice = createSlice({
  name: "auth",

  initialState,

  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.error = null;

      localStorage.removeItem("token");
    },

    clearError: (state) => {
      state.error = null;
    }
  },

  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;

        const data = action.payload;

        state.token =
          data.token ||
          data.jwt ||
          null;

        state.user =
          data.user || {
            id: data.id,
            username: data.username,
            role: data.role
          };

        if (state.token) {
          localStorage.setItem(
            "token",
            state.token
          );
        }
      })

      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;

        state.error =
          action.error?.message ||
          "Login failed";
      });
  }
});

export const {
  logout,
  clearError
} = authSlice.actions;

export default authSlice.reducer;