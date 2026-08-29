import {
  createSlice,
  createAsyncThunk,
} from "@reduxjs/toolkit";

import authService from "../../services/authService";

let storedUser = null;

try {
  const saved =
    localStorage.getItem("user");

  if (saved) {
    storedUser = JSON.parse(saved);
  }
} catch (error) {
  storedUser = null;
}

const initialState = {
  user: storedUser,
  loading: false,
  error: null,
};

export const login =
  createAsyncThunk(
    "auth/login",
    async (
      { username, password },
      thunkAPI
    ) => {
      try {
        return await authService.login(
          username,
          password
        );
      } catch (error) {
        return thunkAPI.rejectWithValue(
          error?.response?.data?.message ||
            error?.response?.data ||
            "Login failed."
        );
      }
    }
  );

const authSlice = createSlice({
  name: "auth",

  initialState,

  reducers: {
    logout: (state) => {
      state.user = null;
      state.error = null;
      authService.logout();
    },

    clearError: (state) => {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder

      .addCase(
        login.pending,
        (state) => {
          state.loading = true;
          state.error = null;
        }
      )

      .addCase(
        login.fulfilled,
        (state, action) => {
          state.loading = false;
          state.user =
            action.payload;
          state.error = null;
        }
      )

      .addCase(
        login.rejected,
        (state, action) => {
          state.loading = false;
          state.error =
            action.payload ||
            "Login failed.";
        }
      );
  },
});

export const {
  logout,
  clearError,
} = authSlice.actions;

export default authSlice.reducer;