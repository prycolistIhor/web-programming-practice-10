import React, { useState, useEffect } from 'react';
import ProfileCard from './components/ProfileCard';
import ActivityCard from './components/ActivityCard';
import ToggleButton from './components/ToggleButton';
import { fetchData } from './utils/fetchData';
import './App.css';

const App = () => {
  const [activities, setActivities] = useState([]);
  const [currentView, setCurrentView] = useState('weekly');

  useEffect(() => {
    fetchData()
      .then((data) => setActivities(data))
      .catch((err) => {
        console.error(err);
        setActivities([]);
      });
  }, []);

  const handleToggle = (view) => {
    setCurrentView(view);
  };

  const renderActivities = () => {
    const period = currentView === 'daily' ? 'Yesterday' : 'Last Week';
    const colors = {
      Work: '#ff8c6b',
      Play: '#56c2e6',
      Study: '#ff5e7d',
      Exercise: '#4bc0a0',
      Social: '#b18cf3',
      'Self Care': '#f8d36e',
    };

    return activities.map((activity) => {
      const timeframe = activity.timeframes[currentView];
      const color = colors[activity.title] || '#666';

      return (
        <ActivityCard
          key={activity.title}
          title={activity.title}
          currentTime={timeframe.current}
          previousTime={timeframe.previous}
          color={color}
          period={period}
        />
      );
    });
  };

  return (
    <main className="container">
      <aside className="sidebar">
        <ProfileCard />
        <div className="view-toggle">
          <ToggleButton active={currentView === 'daily'} onClick={() => handleToggle('daily')} label="Daily" />
          <ToggleButton active={currentView === 'weekly'} onClick={() => handleToggle('weekly')} label="Weekly" />
        </div>
      </aside>

      <section className="activities-grid">{renderActivities()}</section>
    </main>
  );
};

export default App;
