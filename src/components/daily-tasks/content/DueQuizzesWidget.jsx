import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  List,
  ListItem,
  ListItemText,
  ListItemButton,
  Chip,
  Skeleton,
} from '@mui/material';
import { Quiz, ChevronRight, Warning } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

/**
 * Due Quizzes Widget Component
 *
 * Displays quizzes that need to be completed.
 * Extracted from dashboard data (GET /api/me -> dueQuizzes).
 *
 * @param {Object} props
 * @param {Array} props.dueQuizzes - List of due quizzes
 * @param {boolean} props.isLoading - Loading state
 */
export function DueQuizzesWidget({ dueQuizzes, isLoading }) {
  const navigate = useNavigate();

  if (isLoading) {
    return (
      <Card elevation={3}>
        <CardContent>
          <Skeleton variant="text" width="60%" height={30} />
          <Skeleton variant="rectangular" height={60} className="mt-3" />
          <Skeleton variant="rectangular" height={60} className="mt-2" />
        </CardContent>
      </Card>
    );
  }

  const quizzes = dueQuizzes || [];

  return (
    <Card elevation={3}>
      <CardContent className="p-6">
        {/* Header */}
        <Box className="flex items-center gap-2 mb-4">
          <Box
            sx={{
              width: 40,
              height: 40,
              bgcolor: 'primary.main',
              borderRadius: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Quiz sx={{ color: 'white' }} />
          </Box>
          <Typography variant="h6" className="font-semibold">
            Bài kiểm tra
          </Typography>
          {quizzes.length > 0 && (
            <Chip
              label={quizzes.length}
              color="error"
              size="small"
              className="ml-auto"
            />
          )}
        </Box>

        {/* Quiz List */}
        {quizzes.length === 0 ? (
          <Box className="text-center py-4">
            <Typography variant="body2" color="text.secondary" className="mb-1">
              Không có bài kiểm tra nào cần làm
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Bạn đã hoàn thành tất cả bài kiểm tra!
            </Typography>
          </Box>
        ) : (
          <List className="p-0">
            {quizzes.map((quiz, index) => (
              <ListItemButton
                key={quiz.templateId || index}
                onClick={() => navigate(`/quiz/${quiz.templateId}`)}
                className="border rounded mb-2 hover:bg-blue-50 transition-colors"
              >
                <ListItemText
                  primary={
                    <Typography variant="body1" className="font-semibold">
                      {quiz.templateName}
                    </Typography>
                  }
                  secondary={
                    quiz.isOverdue ? (
                      <Chip
                        label="Quá hạn"
                        size="small"
                        color="error"
                        icon={<Warning />}
                        className="mt-1"
                      />
                    ) : (
                      <Typography variant="caption" color="text.secondary">
                        Nhấn để bắt đầu
                      </Typography>
                    )
                  }
                />
                <ChevronRight color="action" />
              </ListItemButton>
            ))}
          </List>
        )}
      </CardContent>
    </Card>
  );
}

export default DueQuizzesWidget;
