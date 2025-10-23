import React from "react";

const DeviceCard = ({ device, thresholds, onToggle }) => {
  const isTempAlert = device.temperature > thresholds.tempMax;
  const isHumAlert = device.humidity > thresholds.humMax;

  return (
    <div className={`device-card ${isTempAlert || isHumAlert ? "alert" : ""}`}>
      <h4>{device.name}</h4>
      <p>
        <strong>Temp:</strong>{" "}
        <span style={{ color: isTempAlert ? "red" : "inherit" }}>
          {device.temperature}°C
        </span>
      </p>
      <p>
        <strong>Humidity:</strong>{" "}
        <span style={{ color: isHumAlert ? "red" : "inherit" }}>
          {device.humidity}%
        </span>
      </p>
      <p>Status: {device.status ? "ON" : "OFF"}</p>
      <button onClick={() => onToggle(device.id)}>
        {device.status ? "Turn OFF" : "Turn ON"}
      </button>
    </div>
  );
};

export default DeviceCard;
