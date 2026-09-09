import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import "./App.css";

import Login from "./components/Login";
import Register from "./components/Register";
import Account from "./components/Account";
import GraphList from "./components/graphs/GraphList";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Landing / default */}
        <Route
          path="/"
          element={<Navigate to="/login" replace />}
        />

        {/* Authentication */}
        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        {/* User account */}
        <Route
          path="/account"
          element={<Account />}
        />

        {/* Knowledge graphs */}
        <Route
          path="/graphs"
          element={<GraphList />}
        />

        {/* Unknown route */}
        <Route
          path="*"
          element={<Navigate to="/login" replace />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;