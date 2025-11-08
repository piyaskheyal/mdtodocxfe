import React, { useState, useRef } from 'react';
import { uploadFile, downloadFile } from '../services/api';
import LoadingSpinner from './LoadingSpinner';
import ErrorMessage from './ErrorMessage';
import DownloadButton from './DownloadButton';
import './FileUploader.css';

/**
 * File Uploader Component
 * Allows users to upload .md files with drag-and-drop support
 */
const FileUploader = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const validateFile = (file) => {
    if (!file) {
      return 'Please select a file';
    }

    // Check file extension
    const fileName = file.name.toLowerCase();
    if (!fileName.endsWith('.md')) {
      return 'Please select a valid Markdown file (.md)';
    }

    // Check file size (10MB limit)
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      return 'File size must be less than 10MB';
    }

    return null;
  };

  const handleFileSelect = (file) => {
    const validationError = validateFile(file);
    if (validationError) {
      setError(validationError);
      setSelectedFile(null);
      return;
    }

    setSelectedFile(file);
    setError('');
    setResult(null);
  };

  const handleFileInputChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();

    if (!selectedFile) {
      setError('Please select a file');
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await uploadFile(selectedFile);
      setResult(response);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (result) {
      downloadFile(result.download_url, result.filename);
    }
  };

  const handleReset = () => {
    setSelectedFile(null);
    setResult(null);
    setError('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleBrowseClick = () => {
    fileInputRef.current?.click();
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  return (
    <div className="file-uploader">
      <div className="uploader-header">
        <h2>Upload Markdown File</h2>
        <p className="uploader-description">
          Upload a .md file to convert it to DOCX format
        </p>
      </div>

      <form onSubmit={handleUpload}>
        <div
          className={`dropzone ${isDragging ? 'dragging' : ''} ${selectedFile ? 'has-file' : ''}`}
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          onClick={handleBrowseClick}
        >
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileInputChange}
            accept=".md"
            className="file-input"
            disabled={loading}
          />

          {!selectedFile ? (
            <div className="dropzone-content">
              <div className="upload-icon">📁</div>
              <p className="dropzone-text">
                <strong>Drag and drop</strong> your .md file here
              </p>
              <p className="dropzone-subtext">or</p>
              <button
                type="button"
                className="btn btn-outline"
                disabled={loading}
              >
                Browse Files
              </button>
              <p className="file-requirements">
                Accepts .md files up to 10MB
              </p>
            </div>
          ) : (
            <div className="file-info">
              <div className="file-icon">📄</div>
              <div className="file-details">
                <p className="file-name">{selectedFile.name}</p>
                <p className="file-size">{formatFileSize(selectedFile.size)}</p>
              </div>
              <button
                type="button"
                className="file-remove"
                onClick={(e) => {
                  e.stopPropagation();
                  handleReset();
                }}
                disabled={loading}
                aria-label="Remove file"
              >
                ×
              </button>
            </div>
          )}
        </div>

        {error && (
          <ErrorMessage 
            message={error} 
            onClose={() => setError('')} 
          />
        )}

        {loading && <LoadingSpinner message="Uploading and converting file..." />}

        {result && (
          <DownloadButton
            filename={result.filename}
            onDownload={handleDownload}
            onReset={handleReset}
          />
        )}

        <div className="form-actions">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading || !selectedFile}
          >
            {loading ? 'Uploading...' : 'Upload and Convert'}
          </button>
          {selectedFile && !loading && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleReset}
            >
              Clear
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default FileUploader;
