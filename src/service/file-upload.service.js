/**
 * File Upload Service
 * Service để xử lý upload files lên AWS S3 thông qua Lambda pre-signed URLs
 */

import { BACKEND_API } from '../config/api.config';

/**
 * Format file size
 */
export const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
};

/**
 * Validate file type
 */
export const validateFileType = (file, allowedTypes = null) => {
  if (!allowedTypes) return true;

  const fileType = file.type.toLowerCase();

  // If allowedTypes is an array
  if (Array.isArray(allowedTypes)) {
    return allowedTypes.some(type => {
      if (type.includes('*')) {
        // Handle wildcards like "image/*"
        const pattern = type.replace('*', '.*');
        return new RegExp(pattern).test(fileType);
      }
      return fileType === type;
    });
  }

  // If allowedTypes is an object with categories
  if (typeof allowedTypes === 'object') {
    return Object.values(allowedTypes)
      .flat()
      .some(type => fileType === type);
  }

  return false;
};

/**
 * Validate file size
 */
export const validateFileSize = (file, maxSize = 50 * 1024 * 1024) => {
  return file.size <= maxSize;
};

/**
 * Get pre-signed URL from Lambda
 */
export const getPresignedUrl = async (file, customFileName = null) => {
  try {
    const endpoint = BACKEND_API.fileUpload.getPresignedUrl;

    const response = await fetch(endpoint, {
      method: 'POST',
      mode: 'cors',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contentType: file.type || 'application/octet-stream',
        fileSize: file.size,
        fileName: customFileName || file.name,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `HTTP ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();

    if (!data.success) {
      throw new Error(data.message || 'Failed to get upload URL');
    }

    return data;
  } catch (error) {
    console.error('Error getting presigned URL:', error);
    throw error;
  }
};

/**
 * Upload file to S3 using pre-signed URL
 */
export const uploadToS3 = async (uploadUrl, file, onProgress = null) => {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();

    // Track upload progress
    if (onProgress) {
      xhr.upload.addEventListener('progress', (e) => {
        if (e.lengthComputable) {
          const percentComplete = Math.round((e.loaded / e.total) * 100);
          onProgress(percentComplete, e.loaded, e.total);
        }
      });
    }

    // Handle completion
    xhr.addEventListener('load', () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        resolve({
          success: true,
          status: xhr.status,
        });
      } else {
        reject(new Error(`Upload failed: ${xhr.statusText}`));
      }
    });

    // Handle errors
    xhr.addEventListener('error', () => {
      reject(new Error('Network error during upload'));
    });

    xhr.addEventListener('abort', () => {
      reject(new Error('Upload aborted'));
    });

    // Start upload
    xhr.open('PUT', uploadUrl);
    xhr.setRequestHeader('Content-Type', file.type || 'application/octet-stream');
    xhr.send(file);

    // Return xhr for potential abort
    return xhr;
  });
};

/**
 * Complete file upload flow
 * Returns the public URL of the uploaded file
 */
export const uploadFile = async (file, options = {}) => {
  const {
    customFileName = null,
    onProgress = null,
    maxSize = BACKEND_API.fileUpload.maxFileSize,
    allowedTypes = BACKEND_API.fileUpload.allowedTypes,
  } = options;

  try {
    // Validate file size
    if (!validateFileSize(file, maxSize)) {
      throw new Error(`File size exceeds maximum allowed size of ${formatFileSize(maxSize)}`);
    }

    // Validate file type
    if (allowedTypes && !validateFileType(file, allowedTypes)) {
      throw new Error(`File type "${file.type}" is not allowed`);
    }

    // Step 1: Get pre-signed URL
    const uploadData = await getPresignedUrl(file, customFileName);

    // Step 2: Upload to S3
    await uploadToS3(uploadData.uploadUrl, file, onProgress);

    // Step 3: Return public URL
    return {
      success: true,
      publicUrl: uploadData.publicUrl,
      key: uploadData.key,
      metadata: uploadData.metadata,
    };
  } catch (error) {
    console.error('Upload error:', error);
    throw error;
  }
};

/**
 * Upload multiple files
 */
export const uploadFiles = async (files, options = {}) => {
  const {
    onProgress = null,
    onFileComplete = null,
  } = options;

  const results = [];
  let completedCount = 0;

  for (const file of files) {
    try {
      const fileProgress = (percent) => {
        if (onProgress) {
          const totalProgress = Math.round(
            ((completedCount + percent / 100) / files.length) * 100
          );
          onProgress(totalProgress, file);
        }
      };

      const result = await uploadFile(file, {
        ...options,
        onProgress: fileProgress,
      });

      results.push({
        file,
        success: true,
        ...result,
      });

      completedCount++;

      if (onFileComplete) {
        onFileComplete(file, result);
      }
    } catch (error) {
      results.push({
        file,
        success: false,
        error: error.message,
      });
    }
  }

  return results;
};

/**
 * Get file icon based on type
 */
export const getFileIcon = (file) => {
  const type = file.type.toLowerCase();

  if (type.startsWith('image/')) return '🖼️';
  if (type.startsWith('video/')) return '🎬';
  if (type.startsWith('audio/')) return '🎵';
  if (type === 'application/pdf') return '📄';
  if (type.includes('word')) return '📝';
  if (type.includes('excel') || type.includes('spreadsheet')) return '📊';
  if (type.includes('powerpoint') || type.includes('presentation')) return '📊';
  if (type.startsWith('text/')) return '📃';
  if (type.includes('zip') || type.includes('rar') || type.includes('compressed')) return '📦';

  return '📁';
};

/**
 * Check if file is an image
 */
export const isImage = (file) => {
  return file.type.startsWith('image/');
};

/**
 * Generate image preview URL
 */
export const getImagePreviewUrl = (file) => {
  if (!isImage(file)) return null;
  return URL.createObjectURL(file);
};

/**
 * Cleanup preview URL
 */
export const revokePreviewUrl = (url) => {
  if (url) {
    URL.revokeObjectURL(url);
  }
};

export default {
  formatFileSize,
  validateFileType,
  validateFileSize,
  getPresignedUrl,
  uploadToS3,
  uploadFile,
  uploadFiles,
  getFileIcon,
  isImage,
  getImagePreviewUrl,
  revokePreviewUrl,
};
