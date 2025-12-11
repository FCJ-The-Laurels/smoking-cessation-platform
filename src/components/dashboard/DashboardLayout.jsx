import React, { useEffect } from 'react';
import { Box, Container, Grid, Typography, Button, Card, CardContent, LinearProgress, Skeleton } from '@mui/material';
import { EmojiEvents, TrendingUp, PlayArrow } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import useDashboardData from '../../hooks/dashboard/useDashboardData';
import useStreakInfo from '../../hooks/dashboard/useStreakInfo';
import StreakDisplay from './StreakDisplay';
import ProgramStatusCard from './ProgramStatusCard';
import DueQuizzesWidget from '../daily-tasks/content/DueQuizzesWidget';

/**
 * Dashboard Layout Component
 *
 * Main dashboard layout with responsive grid:
 * - Desktop: 3-column grid
 * - Tablet: 2-column grid
 * - Mobile: 1-column stack
 *
 * Displays:
 * - Program status
 * - Streak display
 * - Due quizzes
 * - Quick actions
 */
export function DashboardLayout() {
  const navigate = useNavigate();
  const { data: dashboardData, isLoading } = useDashboardData();
  const { data: streakInfo, isLoading: streakLoading } = useStreakInfo();

  const activeProgram = dashboardData?.activeProgram || null;
  const dueQuizzes = dashboardData?.dueQuizzes || [];

  // Auto-redirect to onboarding if no active program
  useEffect(() => {
    if (!isLoading && dashboardData && !activeProgram) {
      console.log('[Dashboard] No active program found, redirecting to onboarding');
      navigate('/onboarding', { replace: true });
    }
  }, [isLoading, dashboardData, activeProgram, navigate]);

  return (
    <Box sx={{ background: 'linear-gradient(135deg, #f8fbff 0%, #eef4ff 100%)', minHeight: '100vh', py: 6 }}>
      <Container maxWidth="xl">
        {/* Hero */}
        <Card
          elevation={3}
          sx={{
            mb: 4,
            overflow: 'hidden',
            background: 'linear-gradient(135deg, #e0f3ff 0%, #f3f8ff 50%, #fff 100%)',
            border: '1px solid #e6eefc',
          }}
        >
          <CardContent sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, alignItems: 'center', justifyContent: 'space-between' }}>
            <Box>
              <Typography variant="h4" fontWeight={700} gutterBottom>
                Bảng điều khiển
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Theo dõi tiến trình và bắt đầu nhiệm vụ hôm nay.
              </Typography>
            </Box>

            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', minWidth: 260 }}>
              {isLoading ? (
                <Skeleton variant="rounded" width={260} height={56} />
              ) : (
                <Button
                  variant="contained"
                  size="large"
                  startIcon={<PlayArrow />}
                  onClick={() => navigate('/tasks')}
                  sx={{ px: 3, background: '#1e88e5' }}
                >
                  Nhiệm vụ hôm nay
                </Button>
              )}
              <Button variant="text" onClick={() => navigate('/tracking')} startIcon={<TrendingUp />}>
                Theo dõi tiến trình
              </Button>
            </Box>
          </CardContent>
        </Card>

        {/* Main Content Area */}
        <Grid container spacing={3}>
          {/* Left: 3 Main Cards */}
          <Grid item xs={12} lg={9}>
            <Grid container spacing={3}>
              {/* Card 1: Program Status */}
              <Grid item xs={12} md={4}>
                <ProgramStatusCard
                  activeProgram={activeProgram}
                  isLoading={isLoading}
                />
              </Grid>

              {/* Card 2: Streak Display */}
              <Grid item xs={12} md={4}>
                <StreakDisplay
                  streakInfo={streakInfo}
                  isLoading={streakLoading}
                />
              </Grid>

              {/* Card 3: Due Quizzes */}
              <Grid item xs={12} md={4}>
                <DueQuizzesWidget
                  dueQuizzes={dueQuizzes}
                  isLoading={isLoading}
                />
              </Grid>
            </Grid>
          </Grid>

          {/* Right: Action Buttons + quick info */}
          <Grid item xs={12} lg={3}>
            <Box className="flex flex-col gap-3 h-full">
              <Card elevation={2}>
                <CardContent>
                  <Typography variant="subtitle1" fontWeight={700} gutterBottom>
                    Huy hiệu & Tiến trình
                  </Typography>
                  <Button
                    variant="outlined"
                    size="large"
                    startIcon={<EmojiEvents />}
                    onClick={() => navigate('/badges')}
                    fullWidth
                    sx={{ mb: 2 }}
                  >
                    Xem huy hiệu
                  </Button>
                  <Button
                    variant="outlined"
                    size="large"
                    startIcon={<TrendingUp />}
                    onClick={() => navigate('/tracking')}
                    fullWidth
                  >
                    Theo dõi tiến trình
                  </Button>
                </CardContent>
              </Card>

              <Card elevation={1}>
                <CardContent>
                  <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                    Tiến độ hôm nay
                  </Typography>
                  {isLoading ? (
                    <Skeleton variant="rounded" height={12} />
                  ) : (
                    <>
                      <LinearProgress
                        variant="determinate"
                        value={Math.min(
                          (activeProgram?.currentDay || 0) / (activeProgram?.totalDays || 1) * 100,
                          100
                        )}
                        sx={{ height: 10, borderRadius: 5, mb: 1 }}
                      />
                      <Typography variant="caption" color="text.secondary">
                        Ngày {activeProgram?.currentDay || 0}/{activeProgram?.totalDays || 0}
                      </Typography>
                    </>
                  )}
                </CardContent>
              </Card>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

export default DashboardLayout;
