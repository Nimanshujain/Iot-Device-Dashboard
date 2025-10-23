import React, { useState } from 'react';

const ThresholdSettings = () => {
  const [tempMax, setTempMax] = useState('');
  const [humMax, setHumMax] = useState('');

  const handleSave = () => {
    const thresholds = { tempMax, humMax };
    localStorage.setItem('thresholds', JSON.stringify(thresholds));
    alert('Thresholds saved!');
  };

  return (
    <div>
      <h3>Threshold Settings</h3>
      <input type="number" placeholder="Max Temperature" onChange={e => setTempMax(e.target.value)} />
      <input type="number" placeholder="Max Humidity" onChange={e => setHumMax(e.target.value)} />
      <button onClick={handleSave}>Save</button>
    </div>
  );
};

export default ThresholdSettings;
