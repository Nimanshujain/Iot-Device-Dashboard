import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

function AppWrapper() {
  return (
    <Router>
      <App />
    </Router>
  );
}

function App() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // 1️⃣ Local storage se login flag remove karo
    localStorage.removeItem("loggedIn");

    // 2️⃣ Login page pe redirect karo
    navigate("/");
  };

  const isLoggedIn = localStorage.getItem("loggedIn");

  return (
    <Routes>
      <Route
        path="/"
        element={isLoggedIn ? <Navigate to="/dashboard" /> : <Login />}
      />
      <Route
        path="/dashboard"
        element={<Dashboard handleLogout={handleLogout} />}
      />
    </Routes>
  );
}

export default AppWrapper;
