import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("loggedIn");
    navigate("/");
  };

  return (
    <nav className="navbar">
      <h2 className="logo">IoT Dashboard</h2>
      <div className="nav-links">
        <NavLink to="/dashboard/live" activeclassname="active">
          Live Monitor
        </NavLink>
        <NavLink to="/dashboard/thresholds" activeclassname="active">
          Threshold Settings
        </NavLink>
        <NavLink to="/dashboard/history" activeclassname="active">
          Historical Data
        </NavLink>
      </div>
      <button className="logout-btn" onClick={handleLogout}>
        Logout
      </button>
    </nav>
  );
};

export default Navbar;
