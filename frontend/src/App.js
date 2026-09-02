import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import { Provider } from "react-redux";
import store from "./store";
import "./App.css";

import Login from "./components/Login";
import Register from "./components/Register";
import GraphList from "./components/graphs/GraphList";

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>

          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/register"
            element={<Register />}
          />

          <Route
            path="/graphs"
            element={<GraphList />}
          />

          <Route
            path="/"
            element={
              <Navigate
                to="/graphs"
                replace
              />
            }
          />

          <Route
            path="*"
            element={
              <Navigate
                to="/graphs"
                replace
              />
            }
          />

        </Routes>
      </BrowserRouter>
    </Provider>
  );
}

export default App;