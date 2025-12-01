import React from 'prop-types';
import PropTypes from 'prop-types';

/**
 * UploadProgress Component
 * Progress bar cho file upload
 */
const UploadProgress = ({ progress, filesCount = 1 }) => {
  const percentage = Math.min(100, Math.max(0, progress));

  return (
    <div className="upload-progress">
      <div className="progress-header">
        <span className="progress-label">
          Uploading {filesCount > 1 ? `${filesCount} files` : 'file'}...
        </span>
        <span className="progress-percentage">{percentage}%</span>
      </div>

      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${percentage}%` }}
          role="progressbar"
          aria-valuenow={percentage}
          aria-valuemin="0"
          aria-valuemax="100"
        >
          {percentage > 10 && <span className="progress-text">{percentage}%</span>}
        </div>
      </div>

      {percentage === 100 && (
        <div className="progress-complete">
          <span className="complete-icon">✅</span>
          <span>Upload complete!</span>
        </div>
      )}
    </div>
  );
};

UploadProgress.propTypes = {
  progress: PropTypes.number.isRequired,
  filesCount: PropTypes.number,
};

export default UploadProgress;
