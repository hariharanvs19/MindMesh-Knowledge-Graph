import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../store/slices/authSlice";

function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const user = useSelector((state) => state.auth?.user);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  const role = user?.role || user?.domainRole;

  const isAdmin =
    role === "ADMIN" ||
    role === "admin";

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">MindMesh</Link>
      </div>

      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/graphs">Mind Graphs</Link>
        <Link to="/activity">Activity logs</Link>

        {isAdmin && (
          <Link
            to="/admin"
            className="admin-button"
            data-testid="admin-button"
          >
            Admin Panel
          </Link>
        )}
      </div>

      <div className="navbar-user">
        <span data-testid="current-username">
          {user?.username || "Guest"}
        </span>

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