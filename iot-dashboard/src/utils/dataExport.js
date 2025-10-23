export const exportToCSV = (data, filename) => {
  const csv = [
    ["Timestamp", "Temperature", "Humidity"],
    ...data.map(d => [d.timestamp, d.temperature, d.humidity])
  ]
    .map(row => row.join(","))
    .join("\n");

  const blob = new Blob([csv], { type: "text/csv" });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  window.URL.revokeObjectURL(url);
};
