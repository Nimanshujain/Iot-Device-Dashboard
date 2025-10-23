import React, { useState } from "react";
import { exportToCSV } from "../utils/dataExport";
import HistoricalChart from "../components/Charts/HistoricalChart";

const generateData = () => {
  const now = new Date();
  return Array.from({ length: 50 }, (_, i) => ({
    timestamp: new Date(now - i * 3600 * 1000).toISOString(),
    temperature: Math.random() * 30 + 20,
    humidity: Math.random() * 40 + 40
  }));
};

const HistoricalData = () => {
  const [data] = useState(generateData());

  return (
    <div>
      <h3>Historical Data</h3>
      <button onClick={() => exportToCSV(data, "historical_data.csv")}>
        Export CSV
      </button>
      <HistoricalChart data={data} />
    </div>
  );
};

export default HistoricalData;
