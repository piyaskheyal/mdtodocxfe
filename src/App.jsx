import React, { useState, useEffect } from 'react';
import TextConverter from './components/TextConverter';
import FileUploader from './components/FileUploader';
import { checkHealth } from './services/api';
import './App.css';

/**
 * Main App Component
 * Provides tab navigation between text conversion and file upload
 */
function App() {
  const [activeTab, setActiveTab] = useState('text');
  const [backendStatus, setBackendStatus] = useState('checking');

  useEffect(() => {
    // Check backend health on mount
    const checkBackend = async () => {
      try {
        await checkHealth();
        setBackendStatus('healthy');
      } catch (error) {
        setBackendStatus('error');
      }
    };

    checkBackend();
  }, []);

  return (
    <div className="app">
      <header className="app-header">
        <div className="container">
          <div className="header-content">
            <h1 className="app-title">
              <span className="title-icon">📝</span>
              Markdown to DOCX Converter
            </h1>
            <p className="app-subtitle">
              Convert your Markdown files to Microsoft Word documents
            </p>
          </div>
          {backendStatus === 'error' && (
            <div className="backend-status error">
              <span className="status-icon">⚠️</span>
              Backend server is not responding. Please ensure it's running on http://localhost:8000
            </div>
          )}
          {backendStatus === 'healthy' && (
            <div className="backend-status healthy">
              <span className="status-icon">✓</span>
              Connected to backend
            </div>
          )}
        </div>
      </header>

      <main className="app-main">
        <div className="container">
          <div className="tabs">
            <button
              className={`tab ${activeTab === 'text' ? 'active' : ''}`}
              onClick={() => setActiveTab('text')}
            >
              <span className="tab-icon">✍️</span>
              Paste Text
            </button>
            <button
              className={`tab ${activeTab === 'upload' ? 'active' : ''}`}
              onClick={() => setActiveTab('upload')}
            >
              <span className="tab-icon">📤</span>
              Upload File
            </button>
          </div>

          <div className="tab-content">
            {activeTab === 'text' && <TextConverter />}
            {activeTab === 'upload' && <FileUploader />}
          </div>
        </div>
      </main>

      <footer className="app-footer">
        <div className="container">
          <p className="footer-text">
            Powered by <strong>Pandoc</strong> • Built with <strong>React</strong> and <strong>FastAPI</strong>
          </p>
          <p className="footer-info">
            Supports tables, code blocks, math formulas, and more
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
