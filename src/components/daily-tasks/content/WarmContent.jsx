import React from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Alert,
} from '@mui/material';
import { Favorite } from '@mui/icons-material';

/**
 * Warm Content Component
 * 
 * Renders motivational message from payload.title or payload.message
 * Format: {"title":"..."} or {"message":"..."}
 * 
 * @param {Object} props
 * @param {Object} props.payload - Content payload with title or message
 */
export function WarmContent({ payload }) {
  const title = payload?.title || '';
  const message = payload?.message || '';
  const content = title || message;

  if (!content) {
    return (
      <Alert severity="warning">
        Không tìm thấy nội dung động viên trong payload.
      </Alert>
    );
  }

  return (
    <Card
      sx={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
      }}
    >
      <CardContent>
        <Box display="flex" alignItems="flex-start" gap={2}>
          <Favorite sx={{ fontSize: 40, mt: 0.5 }} />
          <Box flex={1}>
            <Typography variant="h5" className="font-bold" mb={2}>
              {title || 'Lời nhắn động viên'}
            </Typography>
            {(message || title) && (
              <Typography variant="body1" sx={{ fontSize: '1.1rem', lineHeight: 1.8 }}>
                {message || title}
              </Typography>
            )}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}

export default WarmContent;



