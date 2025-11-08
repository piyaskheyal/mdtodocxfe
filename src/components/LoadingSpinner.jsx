import React from 'react';
import './LoadingSpinner.css';

/**
 * Loading Spinner Component
 * Displays an animated spinner during async operations
 */
const LoadingSpinner = ({ message = 'Processing...' }) => {
  return (
    <div className="loading-container">
      <div className="spinner"></div>
      <p className="loading-message">{message}</p>
    </div>
  );
};

export default LoadingSpinner;
