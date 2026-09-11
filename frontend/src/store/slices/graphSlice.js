import {
  createSlice,
  createAsyncThunk,
} from "@reduxjs/toolkit";

import graphService from "../../services/graphService";


const initialState = {

  items: [],

  totalPages: 0,

  totalElements: 0,

  loading: false,

  error: null,

};


export const fetchMyGraphs =
  createAsyncThunk(

    "graphs/fetchMyGraphs",

    async (
      {
        userId,
        page = 0,
        size = 10,
      },
      thunkAPI
    ) => {

      try {

        const response =
          await graphService.getMyGraphs(
            userId,
            page,
            size
          );

        return response;

      } catch (error) {

        return thunkAPI.rejectWithValue(

          error?.response?.data?.message ||
          error?.response?.data ||
          "Unable to load graphs."

        );

      }

    }

  );


export const createGraph =
  createAsyncThunk(

    "graphs/createGraph",

    async (
      graph,
      thunkAPI
    ) => {

      try {

        return await graphService.createGraph(
          graph
        );

      } catch (error) {

        return thunkAPI.rejectWithValue(

          error?.response?.data?.message ||
          error?.response?.data ||
          "Unable to create graph."

        );

      }

    }

  );


export const deleteGraph =
  createAsyncThunk(

    "graphs/deleteGraph",

    async (
      id,
      thunkAPI
    ) => {

      try {

        const response =
          await graphService.deleteGraph(
            id
          );

        return {

          id,

          message:
            typeof response === "string"
              ? response
              : "KnowledgeGraph deleted successfully.",

        };

      } catch (error) {

        return thunkAPI.rejectWithValue(

          error?.response?.data?.message ||
          error?.response?.data ||
          "Unable to delete graph."

        );

      }

    }

  );


const graphSlice =
  createSlice({

    name: "graphs",

    initialState,

    reducers: {

      clearGraphError: (
        state
      ) => {

        state.error = null;

      },


      clearGraphs: (
        state
      ) => {

        state.items = [];

        state.totalPages = 0;

        state.totalElements = 0;

        state.error = null;

      },

    },


    extraReducers: (
      builder
    ) => {


      /* ==========================
         FETCH
      =========================== */

      builder

        .addCase(
          fetchMyGraphs.pending,
          (state) => {

            state.loading = true;

            state.error = null;

          }
        )


        .addCase(
          fetchMyGraphs.fulfilled,
          (
            state,
            action
          ) => {

            state.loading = false;

            state.error = null;

            const response =
              action.payload || {};

            if (Array.isArray(response)) {
              state.items = response;
              state.totalPages = 1;
              state.totalElements = response.length;
            } else {
              state.items =
                response.content ||
                response.items ||
                [];

              state.totalPages =
                response.totalPages ||
                0;

              state.totalElements =
                response.totalElements ??
                state.items.length;
            }

          }
        )


        .addCase(
          fetchMyGraphs.rejected,
          (
            state,
            action
          ) => {

            state.loading = false;

            state.items = [];

            state.totalPages = 0;

            state.totalElements = 0;

            state.error =
              action.payload ||
              "Unable to load graphs.";

          }
        );


      /* ==========================
         CREATE
      =========================== */

      builder

        .addCase(
          createGraph.fulfilled,
          (
            state,
            action
          ) => {

            state.error = null;

            if (action.payload) {

              state.items.unshift(
                action.payload
              );

              state.totalElements += 1;

            }

          }
        )


        .addCase(
          createGraph.rejected,
          (
            state,
            action
          ) => {

            state.error =
              action.payload ||
              "Unable to create graph.";

          }
        );


      /* ==========================
         DELETE
         
         T11
      =========================== */

      builder

        .addCase(
          deleteGraph.fulfilled,
          (
            state,
            action
          ) => {

            state.error = null;

            const deletedId =
              action.payload?.id;


            /*
             * Remove deleted graph
             */

            state.items =
              state.items.filter(
                (graph) =>
                  graph.id !==
                  deletedId
              );


            /*
             * Update count
             */

            state.totalElements =
              Math.max(
                0,
                state.totalElements - 1
              );


            /*
             * When last graph is deleted,
             * GraphList receives [] and
             * renders EmptyState.
             */

            if (
              state.items.length === 0
            ) {

              state.items = [];

            }

          }
        )


        .addCase(
          deleteGraph.rejected,
          (
            state,
            action
          ) => {

            state.error =
              action.payload ||
              "Unable to delete graph.";

          }
        );

    },

  });


export const {
  clearGraphError,
  clearGraphs,
} = graphSlice.actions;


export default graphSlice.reducer;