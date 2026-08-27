import { configureStore } from "@reduxjs/toolkit";

import authReducer from "./slices/authSlice";
import graphReducer from "./slices/graphSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    graphs: graphReducer,
  },
});

export default store;