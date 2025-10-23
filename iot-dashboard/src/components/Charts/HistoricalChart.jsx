import React from "react";
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const HistoricalChart = ({ data }) => {
  return (
    <div style={{ width: "100%", height: 400 }}>
      <h3>Historical Temperature & Humidity</h3>
      <ResponsiveContainer>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="timestamp" tickFormatter={(t) => t.slice(11, 16)} />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="temperature" stroke="#ff0000" />
          <Line type="monotone" dataKey="humidity" stroke="#0088ff" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default HistoricalChart;
