import React from 'react';
import { Box, Alert } from '@mui/material';
import { detectContentType } from '../../../utils/contentTypeDetector';
import QuizContent from './QuizContent';
import AudioContent from './AudioContent';
import ReadContent from './ReadContent';
import WarmContent from './WarmContent';

/**
 * Content Renderer Component
 * 
 * Switch case component to render appropriate content based on moduleType and payload
 * 
 * Content Types:
 * - QUIZ: TASK + payload.quiz.question
 * - AUDIO: AUDIO + payload.watch
 * - READ: EDU + payload.read
 * - WARM: WARM + payload.title/message
 * 
 * @param {Object} props
 * @param {string} props.moduleType - Module type: 'TASK' | 'AUDIO' | 'EDU' | 'WARM'
 * @param {Object} props.payload - Content payload JSONB from database
 * @param {Function} props.onComplete - Callback when content is completed (for QUIZ)
 */
export function ContentRenderer({ moduleType, payload, onComplete }) {
  // Debug logging
  console.log('[ContentRenderer] Debug:', {
    moduleType,
    payload,
    payloadKeys: payload ? Object.keys(payload) : [],
  });

  // Detect content type from moduleType and payload
  const contentType = detectContentType(moduleType, payload);

  console.log('[ContentRenderer] Detected contentType:', contentType);

  // Switch case to render appropriate component
  switch (contentType) {
    case 'QUIZ':
      return (
        <Box>
          <QuizContent payload={payload} onComplete={onComplete} />
        </Box>
      );

    case 'AUDIO':
      return (
        <Box>
          <AudioContent payload={payload} />
        </Box>
      );

    case 'READ':
      return (
        <Box>
          <ReadContent payload={payload} />
        </Box>
      );

    case 'WARM':
      return (
        <Box>
          <WarmContent payload={payload} />
        </Box>
      );

    case 'JOURNAL':
      // JOURNAL is similar to QUIZ but for journal entries
      return (
        <Box>
          <QuizContent payload={payload} onComplete={onComplete} />
        </Box>
      );

    default:
      return (
        <Alert severity="warning">
          Không thể xác định loại nội dung. ModuleType: {moduleType}, Payload: {JSON.stringify(payload)}
        </Alert>
      );
  }
}

export default ContentRenderer;

