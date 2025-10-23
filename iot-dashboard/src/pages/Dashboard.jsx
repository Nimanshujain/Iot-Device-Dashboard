import React, { useState } from "react";

import LiveMonitor from "./LiveMonitor";
import ThresholdSettings from "./ThresholdSettings";
import HistoricalData from "./HistoricalData";
import "./Dashboard.css";

const Dashboard = ({ handleLogout }) => {
  const [activeTab, setActiveTab] = useState("");



  return (
    <div className="dashboard-container">
      <h2 className="dashboard-title">IoT Device Dashboard</h2>

      {/* Buttons Section */}
      <div className="tab-bar">
        <button
          className={`tab ${activeTab === "live" ? "active" : ""}`}
          onClick={() => setActiveTab("live")}
        >
          Live Monitor
        </button>
        <button
          className={`tab ${activeTab === "threshold" ? "active" : ""}`}
          onClick={() => setActiveTab("threshold")}
        >
          Threshold Settings
        </button>
        <button
          className={`tab ${activeTab === "history" ? "active" : ""}`}
          onClick={() => setActiveTab("history")}
        >
          Historical Data
        </button>
      </div>

      {/* Tab Content */}
      <div className="tab-content">
        {activeTab === "live" && <LiveMonitor />}
        {activeTab === "threshold" && <ThresholdSettings />}
        {activeTab === "history" && <HistoricalData />}
      </div>

      {/* Logout Button at Bottom */}
      <div className="logout-container">
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
