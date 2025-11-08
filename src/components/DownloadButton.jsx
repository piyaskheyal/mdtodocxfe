import React from 'react';
import './DownloadButton.css';

/**
 * Download Button Component
 * Displays a success message with download button
 */
const DownloadButton = ({ filename, onDownload, onReset }) => {
  return (
    <div className="download-container">
      <div className="success-message">
        <span className="success-icon">✓</span>
        <span className="success-text">Conversion successful!</span>
      </div>
      <div className="download-actions">
        <button className="btn btn-download" onClick={onDownload}>
          <span className="download-icon">⬇</span>
          Download {filename}
        </button>
        {onReset && (
          <button className="btn btn-secondary" onClick={onReset}>
            Convert Another
          </button>
        )}
      </div>
    </div>
  );
};

export default DownloadButton;
