import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const LiveChart = ({ data }) => {
  // Prepare chart-friendly data
  const chartData = data.map((d, i) => ({
    name: d.name,
    Temperature: d.temperature,
    Humidity: d.humidity,
  }));

  return (
    <div style={{ width: "100%", height: 300 }}>
      <h3>Live Temperature & Humidity</h3>
      <ResponsiveContainer>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="Temperature" stroke="#ff7300" />
          <Line type="monotone" dataKey="Humidity" stroke="#387908" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default LiveChart;
