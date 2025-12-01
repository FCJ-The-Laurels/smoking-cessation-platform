import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { formatFileSize, getFileIcon, isImage, getImagePreviewUrl, revokePreviewUrl } from '../../../service/file-upload.service';

/**
 * FilePreview Component
 * Preview individual file với option để remove
 */
const FilePreview = ({ file, onRemove, disabled = false }) => {
  const [previewUrl, setPreviewUrl] = useState(null);

  useEffect(() => {
    if (isImage(file)) {
      const url = getImagePreviewUrl(file);
      setPreviewUrl(url);

      // Cleanup
      return () => {
        if (url) {
          revokePreviewUrl(url);
        }
      };
    }
  }, [file]);

  const fileIcon = getFileIcon(file);
  const fileName = file.name;
  const fileSize = formatFileSize(file.size);

  return (
    <div className="file-preview">
      {/* File Thumbnail/Icon */}
      <div className="file-thumbnail">
        {previewUrl ? (
          <img src={previewUrl} alt={fileName} />
        ) : (
          <span className="file-icon">{fileIcon}</span>
        )}
      </div>

      {/* File Info */}
      <div className="file-info">
        <div className="file-name" title={fileName}>
          {fileName}
        </div>
        <div className="file-size">{fileSize}</div>
        <div className="file-type">{file.type || 'Unknown'}</div>
      </div>

      {/* Remove Button */}
      {!disabled && onRemove && (
        <button
          type="button"
          onClick={onRemove}
          className="remove-button"
          title="Remove file"
          aria-label={`Remove ${fileName}`}
        >
          ✕
        </button>
      )}
    </div>
  );
};

FilePreview.propTypes = {
  file: PropTypes.object.isRequired,
  onRemove: PropTypes.func,
  disabled: PropTypes.bool,
};

export default FilePreview;
