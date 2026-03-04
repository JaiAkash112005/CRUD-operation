import React from 'react';

const StatsCards = ({ stats }) => {
  const statsData = [
    {
      label: 'Total Users',
      value: stats.totalUsers,
      icon: '👥',
      color: '#6366f1'
    },
    {
      label: 'Average Age',
      value: stats.avgAge,
      icon: '📊',
      color: '#10b981'
    },
    {
      label: 'Cities',
      value: stats.cities,
      icon: '🏙️',
      color: '#f59e0b'
    },
    {
      label: 'Youngest',
      value: stats.youngestAge,
      icon: '🎂',
      color: '#ec4899'
    }
  ];

  return (
    <div className="stats-grid">
      {statsData.map((stat, index) => (
        <div key={index} className="stat-card">
          <div 
            className="stat-number"
            style={{ color: stat.color }}
          >
            <span style={{ marginRight: '0.5rem' }}>{stat.icon}</span>
            {stat.value}
          </div>
          <div className="stat-label">{stat.label}</div>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;