import React, { createContext, useState, useEffect } from "react";

// Step 1: Create the context
export const ThresholdContext = createContext();

// Step 2: Create a Provider component
export const ThresholdProvider = ({ children }) => {
  // Load thresholds from localStorage or set defaults
  const [thresholds, setThresholds] = useState(() => {
    const saved = localStorage.getItem("thresholds");
    return saved
      ? JSON.parse(saved)
      : {
          tempMin: 0,
          tempMax: 50,
          humMin: 20,
          humMax: 80,
        };
  });

  // Save thresholds to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("thresholds", JSON.stringify(thresholds));
  }, [thresholds]);

  // Function to update thresholds
  const updateThresholds = (newValues) => {
    setThresholds((prev) => ({ ...prev, ...newValues }));
  };

  return (
    <ThresholdContext.Provider value={{ thresholds, updateThresholds }}>
      {children}
    </ThresholdContext.Provider>
  );
};
