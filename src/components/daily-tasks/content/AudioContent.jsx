import React from 'react';
import {
  Box,
  Typography,
  Alert,
} from '@mui/material';

/**
 * Audio Content Component
 * 
 * Renders YouTube video embed from payload.watch
 * Format: {"watch":"https://www.youtube.com/watch?v=..."}
 * 
 * @param {Object} props
 * @param {Object} props.payload - Content payload with watch URL
 */
export function AudioContent({ payload }) {
  const watchUrl = payload?.watch || '';

  // Extract YouTube video ID from URL
  const getYouTubeId = (url) => {
    if (!url) return null;
    const regExp =
      /^.*((youtu.be\/)|(v\/)|(\/u\/\w\/)|(embed\/)|(watch\?))\??v?=?([^#&?]*).*/;
    const match = url.match(regExp);
    return match && match[7].length === 11 ? match[7] : null;
  };

  const videoId = getYouTubeId(watchUrl);

  if (!watchUrl) {
    return (
      <Alert severity="warning">
        Không tìm thấy URL video trong nội dung.
      </Alert>
    );
  }

  if (!videoId) {
    return (
      <Alert severity="error">
        URL video không hợp lệ: {watchUrl}
      </Alert>
    );
  }

  return (
    <Box>
      <Box sx={{ position: 'relative', paddingBottom: '56.25%', height: 0, mb: 2 }}>
        <iframe
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
          }}
          src={`https://www.youtube.com/embed/${videoId}`}
          title="Video hướng dẫn"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </Box>
      {watchUrl && (
        <Typography variant="caption" color="text.secondary">
          Nguồn: <a href={watchUrl} target="_blank" rel="noopener noreferrer">{watchUrl}</a>
        </Typography>
      )}
    </Box>
  );
}

export default AudioContent;



