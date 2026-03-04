import React, { useEffect } from 'react';

const Toast = ({ message, type }) => {
  const getIcon = () => {
    switch (type) {
      case 'success':
        return '✅';
      case 'error':
        return '❌';
      case 'warning':
        return '⚠️';
      default:
        return 'ℹ️';
    }
  };

  return (
    <div className={`toast ${type}`}>
      <span style={{ marginRight: '0.5rem' }}>{getIcon()}</span>
      {message}
    </div>
  );
};

export default Toast;