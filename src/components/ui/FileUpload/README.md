# FileUpload Component

React component để upload files lên AWS S3 thông qua Lambda pre-signed URLs với drag & drop support.

## 🎯 Features

- ✅ Drag & Drop interface
- ✅ Multiple files upload
- ✅ Image preview
- ✅ Upload progress tracking
- ✅ File type validation
- ✅ File size validation
- ✅ Responsive design
- ✅ Error handling
- ✅ Copy uploaded URL

## 📦 Installation

Component đã được tạo sẵn trong project. Import và sử dụng:

```javascript
import FileUpload from './components/ui/FileUpload';
```

## 🚀 Usage

### Basic Usage

```javascript
import FileUpload from './components/ui/FileUpload';

function MyComponent() {
  const handleUploadComplete = (results) => {
    console.log('Uploaded files:', results);
    results.forEach(result => {
      console.log('File URL:', result.publicUrl);
    });
  };

  const handleUploadError = (error) => {
    console.error('Upload error:', error);
  };

  return (
    <FileUpload
      onUploadComplete={handleUploadComplete}
      onUploadError={handleUploadError}
    />
  );
}
```

### Advanced Usage

```javascript
<FileUpload
  // Allowed file types
  accept="image/*,.pdf,.doc,.docx"

  // Maximum file size (50MB)
  maxSize={50 * 1024 * 1024}

  // Allow multiple files
  multiple={true}

  // Custom filename
  customFileName="my-file"

  // Show/hide preview
  showPreview={true}

  // Callbacks
  onUploadComplete={(results) => {
    console.log('Upload complete:', results);
  }}
  onUploadError={(error) => {
    console.error('Upload error:', error);
  }}

  // Custom className
  className="my-custom-upload"

  // Disabled state
  disabled={false}
/>
```

## 📋 Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `accept` | string | `null` | Allowed file types (e.g., "image/*", ".pdf,.doc") |
| `maxSize` | number | `50MB` | Maximum file size in bytes |
| `multiple` | boolean | `false` | Allow multiple file selection |
| `customFileName` | string | `null` | Custom filename for uploaded file |
| `showPreview` | boolean | `true` | Show file preview before upload |
| `onUploadComplete` | function | `null` | Callback when upload completes |
| `onUploadError` | function | `null` | Callback when upload fails |
| `className` | string | `''` | Custom CSS class |
| `disabled` | boolean | `false` | Disable upload |

## 📊 Callback Data

### onUploadComplete(results)

```javascript
results = [
  {
    success: true,
    publicUrl: "https://leaflungs-images.s3.ap-southeast-1.amazonaws.com/uuid.png",
    key: "uuid.png",
    metadata: {
      contentType: "image/png",
      fileSize: 1024000,
      bucket: "leaflungs-images"
    }
  }
]
```

### onUploadError(error)

```javascript
error = {
  message: "Error message",
  // ... other error details
}
```

## 🎨 Styling

Component sử dụng CSS modules. Bạn có thể override styles:

```css
/* Custom styles */
.my-custom-upload .upload-area {
  border-color: #your-color;
}

.my-custom-upload .upload-button {
  background: #your-gradient;
}
```

## 🔧 Configuration

### Setup Environment Variables

Tạo `.env` file:

```bash
VITE_FILE_UPLOAD_ENDPOINT=https://your-api-gateway-endpoint/upload
```

### API Config

File đã được config tại `src/config/api.config.js`:

```javascript
fileUpload: {
  getPresignedUrl: import.meta.env.VITE_FILE_UPLOAD_ENDPOINT,
  bucket: 'leaflungs-images',
  region: 'ap-southeast-1',
  maxFileSize: 50 * 1024 * 1024,
  allowedTypes: { ... }
}
```

## 📝 Examples

### Example 1: Image Upload Only

```javascript
<FileUpload
  accept="image/*"
  maxSize={10 * 1024 * 1024} // 10MB
  onUploadComplete={(results) => {
    console.log('Images uploaded:', results);
  }}
/>
```

### Example 2: Document Upload

```javascript
<FileUpload
  accept=".pdf,.doc,.docx"
  multiple={true}
  onUploadComplete={(results) => {
    // Save URLs to database
    saveDocuments(results.map(r => r.publicUrl));
  }}
/>
```

### Example 3: Avatar Upload

```javascript
const [avatarUrl, setAvatarUrl] = useState('');

<FileUpload
  accept="image/*"
  maxSize={5 * 1024 * 1024} // 5MB
  multiple={false}
  onUploadComplete={(results) => {
    setAvatarUrl(results[0].publicUrl);
  }}
/>

{avatarUrl && <img src={avatarUrl} alt="Avatar" />}
```

### Example 4: Multiple Files with Progress

```javascript
const [uploadProgress, setUploadProgress] = useState(0);

<FileUpload
  multiple={true}
  onUploadComplete={(results) => {
    console.log(`Uploaded ${results.length} files`);
  }}
  onUploadError={(error) => {
    alert(error.message);
  }}
/>
```

## 🛠️ Service Methods

File upload service (`src/service/file-upload.service.js`):

```javascript
import {
  uploadFile,
  formatFileSize,
  validateFileType,
  validateFileSize,
  getFileIcon,
  isImage,
} from '../service/file-upload.service';

// Upload single file
const result = await uploadFile(file, {
  customFileName: 'my-file',
  maxSize: 50 * 1024 * 1024,
  onProgress: (percent) => {
    console.log(`Upload progress: ${percent}%`);
  }
});

// Upload multiple files
const results = await uploadFiles(files, {
  onProgress: (totalPercent, currentFile) => {
    console.log(`Total: ${totalPercent}%, Current: ${currentFile.name}`);
  },
  onFileComplete: (file, result) => {
    console.log(`${file.name} uploaded:`, result.publicUrl);
  }
});
```

## 🎯 Supported File Types

- **Images**: PNG, JPG, GIF, WEBP, SVG, BMP, TIFF
- **Documents**: PDF, DOC, DOCX, XLS, XLSX, PPT, PPTX
- **Text**: TXT, MD, HTML, CSS, JS, JSON, XML, CSV
- **Audio**: MP3, WAV, WEBM, OGG, AAC, FLAC, M4A
- **Video**: MP4, MPEG, WEBM, OGV, MOV, AVI, MKV
- **Archives**: ZIP, RAR, 7Z, TAR, GZ

## 🔒 Security

- Client-side validation (file type, size)
- Server-side validation via Lambda
- Pre-signed URLs with 5-minute expiration
- S3 bucket with blocked public access
- CORS configured for frontend domain

## 🐛 Troubleshooting

### Error: "Failed to get upload URL"

- Check `VITE_FILE_UPLOAD_ENDPOINT` in `.env`
- Verify API Gateway is deployed
- Check Lambda function logs

### Error: "Upload failed"

- Verify S3 CORS configuration
- Check file size limit
- Verify file type is allowed

### Error: "File size exceeds maximum"

- Default max: 50MB
- Adjust `maxSize` prop if needed
- Check Lambda timeout (should be > upload time)

## 📚 Related Files

```
src/
├── components/ui/FileUpload/
│   ├── FileUpload.jsx         # Main component
│   ├── FilePreview.jsx        # File preview
│   ├── UploadProgress.jsx     # Progress bar
│   ├── FileUpload.css         # Styles
│   ├── index.js               # Exports
│   └── README.md              # This file
├── service/
│   └── file-upload.service.js # Upload service
└── config/
    └── api.config.js          # API configuration
```

## 📄 License

MIT
