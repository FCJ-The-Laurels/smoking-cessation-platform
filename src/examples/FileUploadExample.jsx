import React, { useState } from 'react';
import FileUpload from '../components/ui/FileUpload';

/**
 * FileUpload Component Usage Examples
 */
const FileUploadExample = () => {
  const [uploadedUrls, setUploadedUrls] = useState([]);
  const [error, setError] = useState(null);

  const handleUploadComplete = (results) => {
    console.log('Upload complete:', results);
    setUploadedUrls(results.map(r => r.publicUrl));
    setError(null);
  };

  const handleUploadError = (err) => {
    console.error('Upload error:', err);
    setError(err.message);
  };

  return (
    <div style={{ padding: '40px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1>FileUpload Component Examples</h1>

      {/* Example 1: Basic Upload */}
      <section style={{ marginBottom: '60px' }}>
        <h2>1. Basic Upload (All File Types)</h2>
        <FileUpload
          onUploadComplete={handleUploadComplete}
          onUploadError={handleUploadError}
        />
      </section>

      {/* Example 2: Image Upload Only */}
      <section style={{ marginBottom: '60px' }}>
        <h2>2. Image Upload Only</h2>
        <FileUpload
          accept="image/*"
          maxSize={10 * 1024 * 1024} // 10MB
          onUploadComplete={(results) => {
            console.log('Images uploaded:', results);
          }}
        />
      </section>

      {/* Example 3: Multiple Files */}
      <section style={{ marginBottom: '60px' }}>
        <h2>3. Multiple Files Upload</h2>
        <FileUpload
          multiple={true}
          accept=".pdf,.doc,.docx,.txt,.md"
          onUploadComplete={(results) => {
            console.log(`Uploaded ${results.length} files`);
          }}
        />
      </section>

      {/* Example 4: Custom Styling */}
      <section style={{ marginBottom: '60px' }}>
        <h2>4. Custom Styling</h2>
        <FileUpload
          className="custom-upload"
          accept="image/*,video/*"
          multiple={true}
          onUploadComplete={handleUploadComplete}
        />
      </section>

      {/* Example 5: Avatar Upload */}
      <section style={{ marginBottom: '60px' }}>
        <h2>5. Avatar Upload (Single Image)</h2>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
          <FileUpload
            accept="image/*"
            maxSize={5 * 1024 * 1024} // 5MB
            multiple={false}
            onUploadComplete={(results) => {
              if (results[0]) {
                setUploadedUrls([results[0].publicUrl]);
              }
            }}
          />
          {uploadedUrls[0] && (
            <div style={{ flex: '0 0 200px' }}>
              <h3>Preview:</h3>
              <img
                src={uploadedUrls[0]}
                alt="Uploaded avatar"
                style={{
                  width: '100%',
                  borderRadius: '50%',
                  border: '3px solid #667eea'
                }}
              />
            </div>
          )}
        </div>
      </section>

      {/* Upload Results */}
      {uploadedUrls.length > 0 && (
        <section style={{ marginTop: '40px' }}>
          <h2>Recently Uploaded Files:</h2>
          <div style={{
            background: '#f8f9ff',
            padding: '20px',
            borderRadius: '10px',
            border: '1px solid #e0e4ff'
          }}>
            {uploadedUrls.map((url, index) => (
              <div
                key={index}
                style={{
                  background: 'white',
                  padding: '12px',
                  marginBottom: '10px',
                  borderRadius: '5px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px'
                }}
              >
                <span>✅</span>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ flex: 1, wordBreak: 'break-all' }}
                >
                  {url}
                </a>
                <button
                  onClick={() => navigator.clipboard.writeText(url)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '5px',
                    border: '1px solid #ddd',
                    background: 'white',
                    cursor: 'pointer'
                  }}
                >
                  📋 Copy
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Error Display */}
      {error && (
        <div style={{
          background: '#ffebee',
          border: '1px solid #f44336',
          padding: '15px',
          borderRadius: '5px',
          marginTop: '20px',
          color: '#c62828'
        }}>
          <strong>Error:</strong> {error}
        </div>
      )}
    </div>
  );
};

export default FileUploadExample;
