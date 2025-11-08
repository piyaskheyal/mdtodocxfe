/**
 * API Service for Markdown to DOCX Converter
 * Handles all communication with the backend API
 */

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

/**
 * Convert markdown text to DOCX
 * @param {string} markdown - The markdown text to convert
 * @param {string} filename - Optional custom filename
 * @returns {Promise<Object>} Response with download URL and filename
 */
export async function convertText(markdown, filename = '') {
  try {
    const response = await fetch(`${API_BASE_URL}/convert/text`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ 
        markdown, 
        filename: filename || undefined 
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Conversion failed');
    }

    return await response.json();
  } catch (error) {
    if (error.message) {
      throw error;
    }
    throw new Error('Failed to connect to the server. Please ensure the backend is running.');
  }
}

/**
 * Upload markdown file and convert to DOCX
 * @param {File} file - The .md file to upload
 * @returns {Promise<Object>} Response with download URL and filename
 */
export async function uploadFile(file) {
  try {
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch(`${API_BASE_URL}/convert/upload`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Upload failed');
    }

    return await response.json();
  } catch (error) {
    if (error.message) {
      throw error;
    }
    throw new Error('Failed to connect to the server. Please ensure the backend is running.');
  }
}

/**
 * Download DOCX file
 * @param {string} downloadUrl - The download URL from the conversion response
 * @param {string} filename - The filename for the downloaded file
 */
export function downloadFile(downloadUrl, filename) {
  const link = document.createElement('a');
  link.href = `${API_BASE_URL}${downloadUrl}`;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Check backend health
 * @returns {Promise<Object>} Health status
 */
export async function checkHealth() {
  try {
    const response = await fetch(`${API_BASE_URL}/health`);
    
    if (!response.ok) {
      throw new Error('Health check failed');
    }

    return await response.json();
  } catch (error) {
    throw new Error('Backend server is not responding');
  }
}
