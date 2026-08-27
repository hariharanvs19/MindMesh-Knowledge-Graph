import {
  createSlice,
  createAsyncThunk,
} from "@reduxjs/toolkit";

import * as authService from "../../services/authService";

export const loginUser = createAsyncThunk(
  "auth/login",
  async (credentials, { rejectWithValue }) => {
    try {
      const data = await authService.login(
        credentials
      );

      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
          "Login failed"
      );
    }
  }
);

const savedUser = localStorage.getItem("user");
const savedToken = localStorage.getItem("token");

const initialState = {
  user: savedUser
    ? JSON.parse(savedUser)
    : null,

  token: savedToken || null,

  loading: false,

  error: null,
};

const authSlice = createSlice({
  name: "auth",

  initialState,

  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.loading = false;
      state.error = null;

      authService.logout();
    },

    clearError: (state) => {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder

      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(
        loginUser.fulfilled,
        (state, action) => {
          state.loading = false;

          const data = action.payload;

          /*
           Supports backend responses such as:

           {
             token: "...",
             user: {
               id: 1,
               username: "...",
               role: "RESEARCH_STRATEGIST"
             }
           }
          */

          state.token = data.token;

          state.user =
            data.user || {
              id: data.id,
              username: data.username,
              role: data.role,
            };

          if (data.token) {
            localStorage.setItem(
              "token",
              data.token
            );
          }

          localStorage.setItem(
            "user",
            JSON.stringify(state.user)
          );
        }
      )

      .addCase(
        loginUser.rejected,
        (state, action) => {
          state.loading = false;

          state.error =
            action.payload || "Login failed";
        }
      );
  },
});

export const {
  logout,
  clearError,
} = authSlice.actions;

export default authSlice.reducer;