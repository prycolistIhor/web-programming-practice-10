import React from 'react';

const ToggleButton = ({ active, onClick, label }) => (
  <button
    className={`toggle-btn ${active ? 'active' : ''}`}
    onClick={onClick}
    data-view={label.toLowerCase()}
  >
    {label}
  </button>
);

export default ToggleButton;

