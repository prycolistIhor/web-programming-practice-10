import React from 'react';

const ActivityCard = ({ title, currentTime, previousTime, color, period }) => (
  <div className="activity-card" style={{ borderTop: `5px solid ${color}` }}>
    <div className="activity-header" style={{ backgroundColor: color }}></div>
    <div className="activity-content">
      <div className="activity-title">
        <h3>{title}</h3>
        <span className="dots">...</span>
      </div>
      <p className="time-current">{currentTime}hrs</p>
      <p className="time-previous">
        {period} - {previousTime}hrs
      </p>
    </div>
  </div>
);

export default ActivityCard;

