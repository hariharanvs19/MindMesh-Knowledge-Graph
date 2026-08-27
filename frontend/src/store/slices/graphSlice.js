import {
  createSlice,
  createAsyncThunk,
} from "@reduxjs/toolkit";

import * as graphService from "../../services/graphService";

export const fetchMyGraphs = createAsyncThunk(
  "graphs/fetchMyGraphs",

  async (
    { page = 0, size = 10 } = {},
    { rejectWithValue }
  ) => {
    try {
      const data =
        await graphService.getMyGraphs(
          page,
          size
        );

      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
          "Failed to fetch graphs"
      );
    }
  }
);

export const createGraph = createAsyncThunk(
  "graphs/createGraph",

  async (
    graphData,
    { rejectWithValue }
  ) => {
    try {
      const data =
        await graphService.createGraph(
          graphData
        );

      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
          "Failed to create graph"
      );
    }
  }
);

export const updateGraph = createAsyncThunk(
  "graphs/updateGraph",

  async (
    { id, graphData },
    { rejectWithValue }
  ) => {
    try {
      const data =
        await graphService.updateGraph(
          id,
          graphData
        );

      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
          "Failed to update graph"
      );
    }
  }
);

export const deleteGraph = createAsyncThunk(
  "graphs/deleteGraph",

  async (id, { rejectWithValue }) => {
    try {
      await graphService.deleteGraph(id);

      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
          "Failed to delete graph"
      );
    }
  }
);

const initialState = {
  items: [],
  loading: false,
  error: null,
  totalPages: 0,
  currentPage: 0,
};

const graphSlice = createSlice({
  name: "graphs",

  initialState,

  reducers: {
    clearGraphError: (state) => {
      state.error = null;
    },

    clearGraphs: (state) => {
      state.items = [];
      state.totalPages = 0;
      state.currentPage = 0;
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder

      // FETCH MY GRAPHS

      .addCase(
        fetchMyGraphs.pending,
        (state) => {
          state.loading = true;
          state.error = null;
        }
      )

      .addCase(
        fetchMyGraphs.fulfilled,
        (state, action) => {
          state.loading = false;

          const data = action.payload;

          /*
           Supports Spring Page response:
           {
             content: [],
             totalPages: 1,
             number: 0
           }
          */

          if (Array.isArray(data)) {
            state.items = data;
            state.totalPages = 1;
            state.currentPage = 0;
          } else {
            state.items =
              data.content || [];

            state.totalPages =
              data.totalPages || 0;

            state.currentPage =
              data.number || 0;
          }
        }
      )

      .addCase(
        fetchMyGraphs.rejected,
        (state, action) => {
          state.loading = false;

          state.error =
            action.payload ||
            "Failed to fetch graphs";
        }
      )

      // CREATE GRAPH

      .addCase(
        createGraph.pending,
        (state) => {
          state.loading = true;
          state.error = null;
        }
      )

      .addCase(
        createGraph.fulfilled,
        (state, action) => {
          state.loading = false;

          state.items.push(
            action.payload
          );
        }
      )

      .addCase(
        createGraph.rejected,
        (state, action) => {
          state.loading = false;

          state.error =
            action.payload ||
            "Failed to create graph";
        }
      )

      // UPDATE GRAPH

      .addCase(
        updateGraph.pending,
        (state) => {
          state.loading = true;
          state.error = null;
        }
      )

      .addCase(
        updateGraph.fulfilled,
        (state, action) => {
          state.loading = false;

          const updatedGraph =
            action.payload;

          const index =
            state.items.findIndex(
              (graph) =>
                graph.id ===
                updatedGraph.id
            );

          if (index !== -1) {
            state.items[index] =
              updatedGraph;
          }
        }
      )

      .addCase(
        updateGraph.rejected,
        (state, action) => {
          state.loading = false;

          state.error =
            action.payload ||
            "Failed to update graph";
        }
      )

      // DELETE GRAPH

      .addCase(
        deleteGraph.pending,
        (state) => {
          state.loading = true;
          state.error = null;
        }
      )

      .addCase(
        deleteGraph.fulfilled,
        (state, action) => {
          state.loading = false;

          state.items =
            state.items.filter(
              (graph) =>
                graph.id !==
                action.payload
            );
        }
      )

      .addCase(
        deleteGraph.rejected,
        (state, action) => {
          state.loading = false;

          state.error =
            action.payload ||
            "Failed to delete graph";
        }
      );
  },
});

export const {
  clearGraphError,
  clearGraphs,
} = graphSlice.actions;

export default graphSlice.reducer;