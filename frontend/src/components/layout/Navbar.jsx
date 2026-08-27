import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../redux/authSlice";

function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const user = useSelector((state) => state.auth?.user);

  const username =
    user?.username ||
    localStorage.getItem("username") ||
    "User";

  const role =
    user?.role ||
    localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.clear();

    dispatch(logout());

    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/dashboard">
          MindMesh
        </Link>
      </div>

      <div className="navbar-links">
        <Link to="/dashboard">
          Dashboard
        </Link>

        {role === "RESEARCH_STRATEGIST" && (
          <Link to="/graphs">
            My Graphs
          </Link>
        )}

        <Link to="/public-graphs">
          Public Graphs
        </Link>
      </div>

      <div className="navbar-user">
        <span>
          {username}
        </span>

        <button
          type="button"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;