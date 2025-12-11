import React from 'react';
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Alert,
  Link,
} from '@mui/material';
import { OpenInNew, Article } from '@mui/icons-material';

/**
 * Read Content Component
 * 
 * Renders article link from payload.read
 * Format: {"read":"https://..."}
 * 
 * @param {Object} props
 * @param {Object} props.payload - Content payload with read URL
 */
export function ReadContent({ payload }) {
  const readUrl = payload?.read || '';

  if (!readUrl) {
    return (
      <Alert severity="warning">
        Không tìm thấy URL bài viết trong nội dung.
      </Alert>
    );
  }

  return (
    <Card>
      <CardContent>
        <Box display="flex" alignItems="center" gap={2} mb={2}>
          <Article color="primary" />
          <Typography variant="h6" className="font-semibold">
            Bài viết đọc thêm
          </Typography>
        </Box>

        <Typography variant="body1" color="text.secondary" mb={3}>
          Hãy đọc bài viết này để hiểu rõ hơn về chủ đề. Bạn có thể mở link trong tab mới để đọc và quay lại hoàn thành bài tập sau.
        </Typography>

        <Box display="flex" gap={2} flexWrap="wrap">
          <Button
            variant="contained"
            startIcon={<OpenInNew />}
            href={readUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Mở bài viết
          </Button>
          <Button
            variant="outlined"
            component={Link}
            href={readUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {readUrl}
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}

export default ReadContent;



