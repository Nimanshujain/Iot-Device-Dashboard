import React, { useEffect, useState } from "react";
import { getDevices } from "../utils/fakeApi";
import LiveChart from "../components/Charts/LiveChart";

const LiveMonitor = () => {
  const [devices, setDevices] = useState([]);
  const [thresholds, setThresholds] = useState(
    JSON.parse(localStorage.getItem("thresholds")) || { tempMax: 50, humMax: 80 }
  );

  useEffect(() => {
    const devs = getDevices().map(d => ({
      ...d,
      temperature: randomVal(20, 50),
      humidity: randomVal(40, 90)
    }));
    setDevices(devs);

    const interval = setInterval(() => {
      setDevices(prev => prev.map(d => ({
        ...d,
        temperature: randomVal(20, 50),
        humidity: randomVal(40, 90)
      })));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const randomVal = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

  const toggleStatus = (id) => {
    setDevices(devices.map(d =>
      d.id === id ? { ...d, status: !d.status } : d
    ));
  };

  return (
    <div>
      <h3>Live Monitor</h3>
      <div className="device-grid">
        {devices.map(dev => (
          <div key={dev.id} className={`device-card ${dev.temperature > thresholds.tempMax ? 'alert' : ''}`}>
            <h4>{dev.name}</h4>
            <p>Temp: {dev.temperature}°C</p>
            <p>Humidity: {dev.humidity}%</p>
            <p>Status: {dev.status ? "ON" : "OFF"}</p>
            <button onClick={() => toggleStatus(dev.id)}>Toggle</button>
          </div>
        ))}
      </div>
      <LiveChart data={devices} />
    </div>
  );
};

export default LiveMonitor;
