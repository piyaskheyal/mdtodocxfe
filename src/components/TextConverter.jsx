import React, { useState } from 'react';
import { convertText, downloadFile } from '../services/api';
import LoadingSpinner from './LoadingSpinner';
import ErrorMessage from './ErrorMessage';
import DownloadButton from './DownloadButton';
import './TextConverter.css';

/**
 * Text Converter Component
 * Allows users to paste markdown text and convert it to DOCX
 */
const TextConverter = () => {
  const [markdown, setMarkdown] = useState('');
  const [filename, setFilename] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  // Sample markdown for placeholder
  const sampleMarkdown = `# Hello World

This is a **bold** text and this is *italic*.

## Features

- Tables
- Lists
- Code blocks
- Math formulas

## Sample Table

| Name | Age | City |
|------|-----|------|
| John | 30  | NYC  |
| Jane | 25  | LA   |

## Code Example

\`\`\`python
def hello():
    print("Hello, World!")
\`\`\`

## Math Formula

The quadratic formula: $x = \\frac{-b \\pm \\sqrt{b^2-4ac}}{2a}$`;

  const handleConvert = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!markdown.trim()) {
      setError('Please enter some markdown text');
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await convertText(markdown, filename);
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
    setResult(null);
    setError('');
  };

  const handleClear = () => {
    setMarkdown('');
    setFilename('');
    setResult(null);
    setError('');
  };

  const handleLoadSample = () => {
    setMarkdown(sampleMarkdown);
    setResult(null);
    setError('');
  };

  return (
    <div className="text-converter">
      <div className="converter-header">
        <h2>Paste Markdown Text</h2>
        <p className="converter-description">
          Enter your markdown content below and convert it to a DOCX file
        </p>
      </div>

      <form onSubmit={handleConvert}>
        <div className="form-group">
          <label htmlFor="filename">
            Filename (optional)
            <span className="label-hint">Leave empty for auto-generated name</span>
          </label>
          <input
            type="text"
            id="filename"
            className="form-input"
            placeholder="my-document"
            value={filename}
            onChange={(e) => setFilename(e.target.value)}
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <div className="textarea-header">
            <label htmlFor="markdown">Markdown Content *</label>
            <button
              type="button"
              className="btn-link"
              onClick={handleLoadSample}
              disabled={loading}
            >
              Load Sample
            </button>
          </div>
          <textarea
            id="markdown"
            className="form-textarea"
            placeholder={sampleMarkdown}
            value={markdown}
            onChange={(e) => setMarkdown(e.target.value)}
            disabled={loading}
            rows={16}
          />
          <div className="textarea-footer">
            <span className="char-count">
              {markdown.length} characters
            </span>
          </div>
        </div>

        {error && (
          <ErrorMessage 
            message={error} 
            onClose={() => setError('')} 
          />
        )}

        {loading && <LoadingSpinner message="Converting markdown to DOCX..." />}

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
            disabled={loading || !markdown.trim()}
          >
            {loading ? 'Converting...' : 'Convert to DOCX'}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleClear}
            disabled={loading}
          >
            Clear
          </button>
        </div>
      </form>
    </div>
  );
};

export default TextConverter;
