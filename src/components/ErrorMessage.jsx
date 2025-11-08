import React from 'react';
import './ErrorMessage.css';

/**
 * Error Message Component
 * Displays error messages with proper styling
 */
const ErrorMessage = ({ message, onClose }) => {
  if (!message) return null;

  return (
    <div className="error-container">
      <div className="error-content">
        <span className="error-icon">⚠️</span>
        <span className="error-text">{message}</span>
        {onClose && (
          <button className="error-close" onClick={onClose} aria-label="Close error">
            ×
          </button>
        )}
      </div>
    </div>
  );
};

export default ErrorMessage;
