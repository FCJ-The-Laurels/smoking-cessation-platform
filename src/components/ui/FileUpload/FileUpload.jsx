import React, { useState, useRef, useCallback } from 'react';
import PropTypes from 'prop-types';
import { uploadFile, formatFileSize, getFileIcon, isImage, getImagePreviewUrl } from '../../../service/file-upload.service';
import FilePreview from './FilePreview';
import UploadProgress from './UploadProgress';
import './FileUpload.css';

/**
 * FileUpload Component
 * Drag & drop file upload với progress tracking
 */
const FileUpload = ({
  accept = null, // e.g., "image/*" or ".pdf,.doc"
  maxSize = 50 * 1024 * 1024, // 50MB default
  multiple = false,
  onUploadComplete = null,
  onUploadError = null,
  customFileName = null,
  showPreview = true,
  className = '',
  disabled = false,
}) => {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState(null);
  const [uploadedUrls, setUploadedUrls] = useState([]);

  const inputRef = useRef(null);

  /**
   * Handle file selection
   */
  const handleFiles = useCallback((files) => {
    setError(null);

    const fileList = Array.from(files);

    // Filter valid files
    const validFiles = fileList.filter(file => {
      if (file.size > maxSize) {
        setError(`File "${file.name}" exceeds maximum size of ${formatFileSize(maxSize)}`);
        return false;
      }
      return true;
    });

    if (validFiles.length === 0) return;

    if (multiple) {
      setSelectedFiles(prev => [...prev, ...validFiles]);
    } else {
      setSelectedFiles(validFiles.slice(0, 1));
    }
  }, [maxSize, multiple]);

  /**
   * Handle file input change
   */
  const handleFileInputChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFiles(e.target.files);
    }
  };

  /**
   * Handle drag events
   */
  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();

    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  /**
   * Handle drop
   */
  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files);
    }
  }, [handleFiles]);

  /**
   * Handle upload
   */
  const handleUpload = async () => {
    if (selectedFiles.length === 0 || uploading) return;

    setUploading(true);
    setError(null);
    setUploadProgress(0);

    try {
      const results = [];

      for (let i = 0; i < selectedFiles.length; i++) {
        const file = selectedFiles[i];

        const result = await uploadFile(file, {
          customFileName,
          maxSize,
          onProgress: (percent) => {
            const totalProgress = Math.round(
              ((i + percent / 100) / selectedFiles.length) * 100
            );
            setUploadProgress(totalProgress);
          },
        });

        results.push(result);
      }

      setUploadedUrls(results.map(r => r.publicUrl));

      if (onUploadComplete) {
        onUploadComplete(results);
      }

      // Clear selected files after successful upload
      setSelectedFiles([]);
      setUploadProgress(100);

      // Reset progress after a delay
      setTimeout(() => {
        setUploadProgress(0);
      }, 2000);

    } catch (err) {
      setError(err.message || 'Upload failed');
      if (onUploadError) {
        onUploadError(err);
      }
    } finally {
      setUploading(false);
    }
  };

  /**
   * Remove file from selection
   */
  const removeFile = (index) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index));
    setError(null);
  };

  /**
   * Clear all
   */
  const clearAll = () => {
    setSelectedFiles([]);
    setError(null);
    setUploadProgress(0);
    setUploadedUrls([]);
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  /**
   * Open file browser
   */
  const openFileBrowser = () => {
    if (inputRef.current && !disabled) {
      inputRef.current.click();
    }
  };

  return (
    <div className={`file-upload ${className}`}>
      {/* Drag & Drop Area */}
      <div
        className={`upload-area ${dragActive ? 'drag-active' : ''} ${disabled ? 'disabled' : ''}`}
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        onClick={openFileBrowser}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={handleFileInputChange}
          disabled={disabled}
          style={{ display: 'none' }}
        />

        <div className="upload-icon">📁</div>
        <div className="upload-text">
          <p className="upload-title">Click to select {multiple ? 'files' : 'file'}</p>
          <p className="upload-subtitle">or drag and drop here</p>
        </div>
        <div className="upload-info">
          <p>Max file size: {formatFileSize(maxSize)}</p>
          {accept && <p>Allowed types: {accept}</p>}
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="upload-error">
          <span className="error-icon">⚠️</span>
          <span>{error}</span>
        </div>
      )}

      {/* File Previews */}
      {showPreview && selectedFiles.length > 0 && (
        <div className="file-previews">
          <div className="previews-header">
            <h3>Selected Files ({selectedFiles.length})</h3>
            <button
              type="button"
              onClick={clearAll}
              className="clear-button"
              disabled={uploading}
            >
              Clear All
            </button>
          </div>

          <div className="previews-list">
            {selectedFiles.map((file, index) => (
              <FilePreview
                key={`${file.name}-${index}`}
                file={file}
                onRemove={() => removeFile(index)}
                disabled={uploading}
              />
            ))}
          </div>
        </div>
      )}

      {/* Upload Progress */}
      {uploading && (
        <UploadProgress
          progress={uploadProgress}
          filesCount={selectedFiles.length}
        />
      )}

      {/* Upload Button */}
      {selectedFiles.length > 0 && !uploading && (
        <button
          type="button"
          onClick={handleUpload}
          className="upload-button"
          disabled={disabled || selectedFiles.length === 0}
        >
          Upload {selectedFiles.length > 1 ? `${selectedFiles.length} Files` : 'File'}
        </button>
      )}

      {/* Uploaded URLs */}
      {uploadedUrls.length > 0 && !uploading && (
        <div className="upload-success">
          <div className="success-header">
            <span className="success-icon">✅</span>
            <span>Upload Successful!</span>
          </div>
          <div className="uploaded-urls">
            {uploadedUrls.map((url, index) => (
              <div key={index} className="uploaded-url">
                <a href={url} target="_blank" rel="noopener noreferrer">
                  {url}
                </a>
                <button
                  type="button"
                  onClick={() => navigator.clipboard.writeText(url)}
                  className="copy-button"
                  title="Copy URL"
                >
                  📋
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

FileUpload.propTypes = {
  accept: PropTypes.string,
  maxSize: PropTypes.number,
  multiple: PropTypes.bool,
  onUploadComplete: PropTypes.func,
  onUploadError: PropTypes.func,
  customFileName: PropTypes.string,
  showPreview: PropTypes.bool,
  className: PropTypes.string,
  disabled: PropTypes.bool,
};

export default FileUpload;
