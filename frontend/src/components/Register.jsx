import {
  createAsyncThunk,
  createSlice
} from "@reduxjs/toolkit";

import { registerUser } from "../store/slices/authSlice";


// ============================================================
// INITIAL STATE
// ============================================================

const initialState = {
  user: null,
  loading: false,
  error: null,
  success: false
};


// ============================================================
// REGISTER THUNK
// ============================================================

export const registerUser = createAsyncThunk(
  "auth/register",
  async (userData, thunkAPI) => {

    try {

      const response =
        await authService.register(userData);

      return response;

    } catch (error) {

      return thunkAPI.rejectWithValue(
        error?.response?.data?.message ||
        "Registration failed. Please try again."
      );

    }

  }
);


// ============================================================
// LOGIN THUNK
// ============================================================

export const loginUser = createAsyncThunk(
  "auth/login",
  async (credentials, thunkAPI) => {

    try {

      const response =
        await authService.login(credentials);

      // Backend returns accessToken
      if (response?.accessToken) {

        localStorage.setItem(
          "token",
          response.accessToken
        );
      }

      // Store user information
      const user = {
        id: response.id,
        username: response.username,
        role: response.role
      };

      localStorage.setItem(
        "user",
        JSON.stringify(user)
      );

      return user;

    } catch (error) {

      return thunkAPI.rejectWithValue(
        error?.response?.data?.message ||
        error?.message ||
        "Login failed. Please check your credentials."
      );

    }

  }
);


// ============================================================
// SLICE
// ============================================================

const authSlice = createSlice({

  name: "auth",

  initialState,

  reducers: {

    login: (state, action) => {

      state.user = action.payload;
      state.error = null;

    },

    logout: (state) => {

      state.user = null;
      state.error = null;
      state.success = false;

      localStorage.removeItem("token");
      localStorage.removeItem("user");

    },

    clearError: (state) => {

      state.error = null;

    }

  },

  extraReducers: (builder) => {

    // ============================
    // REGISTER
    // ============================

    builder

      .addCase(
        registerUser.pending,
        (state) => {

          state.loading = true;
          state.error = null;
          state.success = false;

        }
      )

      .addCase(
        registerUser.fulfilled,
        (state) => {

          state.loading = false;
          state.success = true;
          state.error = null;

        }
      )

      .addCase(
        registerUser.rejected,
        (state, action) => {

          state.loading = false;
          state.success = false;

          state.error =
            action.payload ||
            "Registration failed.";

        }
      );


    // ============================
    // LOGIN
    // ============================

    builder

      .addCase(
        loginUser.pending,
        (state) => {

          state.loading = true;
          state.error = null;

        }
      )

      .addCase(
        loginUser.fulfilled,
        (state, action) => {

          state.loading = false;
          state.user = action.payload;
          state.error = null;
          state.success = true;

        }
      )

      .addCase(
        loginUser.rejected,
        (state, action) => {

          state.loading = false;
          state.user = null;

          state.error =
            action.payload ||
            "Login failed.";

        }
      );

  }

});


// ============================================================
// EXPORTS
// ============================================================

export const {
  login,
  logout,
  clearError
} = authSlice.actions;

export default authSlice.reducer;