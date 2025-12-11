import React from 'react';
import { Box, Container, Typography, Alert, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { Assignment } from '@mui/icons-material';
import Layout from '../components/layout/Layout';
import TaskList from '../components/daily-tasks/TaskList';
import useDashboardData from '../hooks/dashboard/useDashboardData';
import useTodayTasks from '../hooks/daily-tasks/useTodayTasks';

/**
 * Daily Tasks Page
 *
 * Displays today's tasks for the active program
 *
 * Features:
 * - Shows tasks grouped by status (PENDING, COMPLETED, SKIPPED)
 * - Progress tracking
 * - Task completion/skip actions
 * - Content viewing modal
 *
 * Route: /tasks
 * Protected: Yes (customer role)
 *
 * Error states:
 * - No active program → Redirect to onboarding
 * - Program paused → Show alert with resume option
 * - No tasks for today → Show info message
 */
function DailyTasksPage() {
  const navigate = useNavigate();
  const { data: dashboardData, isLoading: dashboardLoading } = useDashboardData();
  const activeProgram = dashboardData?.activeProgram;
  // Support both "id" (backend) and "programId" (legacy)
  const programId = activeProgram?.id || activeProgram?.programId;

  const {
    data: tasks,
    isLoading: tasksLoading,
    isError,
  } = useTodayTasks(programId, {
    enabled: !!programId,
  });

  // No active program
  if (!dashboardLoading && !activeProgram) {
    return (
      <Layout>
        <Box className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
          <Container maxWidth="lg" className="py-8">
            <Alert severity="warning" sx={{ mb: 2 }}>
              Bạn chưa có chương trình nào đang hoạt động.
            </Alert>
            <Button
              variant="contained"
              onClick={() => navigate('/onboarding')}
            >
              Bắt đầu chương trình
            </Button>
          </Container>
        </Box>
      </Layout>
    );
  }

  // Program paused
  if (activeProgram?.status === 'PAUSED') {
    return (
      <Layout>
        <Box className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
          <Container maxWidth="lg" className="py-8">
            <Alert severity="info" sx={{ mb: 2 }}>
              Chương trình của bạn đang tạm dừng. Vui lòng tiếp tục để xem bài tập.
            </Alert>
            <Button
              variant="contained"
              onClick={() => navigate('/program/settings')}
            >
              Quản lý chương trình
            </Button>
          </Container>
        </Box>
      </Layout>
    );
  }

  // Error fetching tasks
  if (isError) {
    return (
      <Layout>
        <Box className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
          <Container maxWidth="lg" className="py-8">
            <Alert severity="error">
              Không thể tải bài tập. Vui lòng thử lại sau.
            </Alert>
          </Container>
        </Box>
      </Layout>
    );
  }

  return (
    <Layout>
      <Box className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
        <Container maxWidth="lg" className="py-8">
          {/* Header */}
          <Box className="flex items-center gap-3 mb-6">
            <Assignment className="text-blue-600" style={{ fontSize: 48 }} />
            <Box>
              <Typography variant="h4" className="font-bold">
                Bài tập hôm nay
              </Typography>
              {activeProgram && (
                <Typography variant="body1" color="text.secondary">
                  {activeProgram.planTemplateName} - Ngày {activeProgram.currentDay || 1}
                </Typography>
              )}
            </Box>
          </Box>

          {/* Task List */}
          <TaskList
            tasks={tasks}
            programId={programId}
            dayNumber={activeProgram?.currentDay || 1}
            isLoading={dashboardLoading || tasksLoading}
          />
        </Container>
      </Box>
    </Layout>
  );
}

export default DailyTasksPage;
