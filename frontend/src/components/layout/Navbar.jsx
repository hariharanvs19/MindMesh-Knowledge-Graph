import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../store/slices/authSlice";
import "./Navbar.css";

function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const user = useSelector((state) => state.auth?.user);

  const role = user?.role || user?.domainRole;

  const isAdmin =
    role === "ADMIN" ||
    role === "admin";

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <nav className="navbar">

      {/* Logo */}
      <div className="navbar-brand">
        <Link to="/">
          MindMesh
        </Link>
      </div>

      {/* Navigation */}
      <div className="navbar-links">

        <Link to="/">
          Home
        </Link>

        <Link to="/dashboard">
          Dashboard
        </Link>

        <Link to="/graphs">
          Mind Graphs
        </Link>

        <Link to="/search">
          Search
        </Link>

        <Link to="/collaboration">
          Collaboration
        </Link>

        <Link to="/activity">
          Activity Logs
        </Link>

        <Link to="/insights">
          Insights
        </Link>

        {/* T6: ADMIN ONLY */}
        {isAdmin && (
          <Link
            to="/admin"
            data-testid="admin-button"
            className="admin-button"
          >
            Admin Panel
          </Link>
        )}

      </div>

      {/* User section */}
      <div className="navbar-user">

        {user && (
          <span data-testid="current-username">
            {user.username ||
              user.name ||
              "User"}
          </span>
        )}

        {user && (
          <button
            type="button"
            onClick={handleLogout}
          >
            Logout
          </button>
        )}

      </div>

    </nav>
  );
}

export default Navbar;