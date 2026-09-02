import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Login from "./components/Login";
import Register from "./components/Register";
import GraphList from "./components/graphs/GraphList";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Login */}
        <Route
          path="/login"
          element={<Login />}
        />

        {/* Register */}
        <Route
          path="/register"
          element={<Register />}
        />

        {/* Mind Graphs */}
        <Route
          path="/graphs"
          element={<GraphList />}
        />

        {/* Default route */}
        <Route
          path="/"
          element={
            <Navigate
              to="/graphs"
              replace
            />
          }
        />

        {/* Unknown route */}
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
  );
}

export default App;