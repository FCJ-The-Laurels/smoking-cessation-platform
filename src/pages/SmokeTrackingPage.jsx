import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Tabs,
  Tab,
  Alert,
} from '@mui/material';
import { Timeline, Add } from '@mui/icons-material';
import Layout from '../components/layout/Layout';
import StreakCounter from '../components/streak/StreakCounter';
import SmokeEventModal from '../components/smoke-events/SmokeEventModal';
import SmokeHistoryList from '../components/smoke-events/SmokeHistoryList';
import SmokeStatsChart from '../components/smoke-events/SmokeStatsChart';
import useDashboardData from '../hooks/dashboard/useDashboardData';
import useStreak from '../hooks/smoke-events/useStreak';
import useSmokeHistory from '../hooks/smoke-events/useSmokeHistory';
import useSmokeStats from '../hooks/smoke-events/useSmokeStats';

/**
 * Smoke Tracking Page
 *
 * Track smoke events, urges, and view statistics
 *
 * Features:
 * - Streak display
 * - Report smoke/urge events
 * - Event history
 * - Statistics charts (weekly/monthly)
 *
 * Route: /tracking
 * Protected: Yes (customer role)
 */
function SmokeTrackingPage() {
  const { data: dashboardData, isLoading: dashboardLoading } = useDashboardData();
  const activeProgram = dashboardData?.activeProgram;
  // Support both "id" (backend) and "programId" (legacy)
  const programId = activeProgram?.id || activeProgram?.programId;

  const { data: streakData, isLoading: streakLoading } = useStreak(
    programId,
    { enabled: !!programId }
  );

  const { data: history, isLoading: historyLoading } = useSmokeHistory(
    programId,
    { enabled: !!programId }
  );

  const [statsPeriod, setStatsPeriod] = useState('WEEK');
  const { data: stats, isLoading: statsLoading } = useSmokeStats(
    programId,
    statsPeriod,
    { enabled: !!programId }
  );

  const [showReportModal, setShowReportModal] = useState(false);
  const [activeTab, setActiveTab] = useState(0); // 0: Stats, 1: History

  // No active program
  if (!dashboardLoading && !activeProgram) {
    return (
      <Layout>
        <Box className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
          <Container maxWidth="lg" className="py-8">
            <Alert severity="warning">
              Bạn chưa có chương trình nào đang hoạt động.
            </Alert>
          </Container>
        </Box>
      </Layout>
    );
  }

  return (
    <Layout>
      <Box className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
        <Container maxWidth="lg" className="py-8">
          {/* Header */}
          <Box display="flex" alignItems="center" justifyContent="space-between" mb={4}>
            <Box display="flex" alignItems="center" gap={2}>
              <Timeline className="text-orange-600" style={{ fontSize: 48 }} />
              <Box>
                <Typography variant="h4" className="font-bold">
                  Theo dõi tiến trình
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Ghi nhận sự kiện và xem thống kê
                </Typography>
              </Box>
            </Box>
            <Button
              variant="contained"
              color="primary"
              startIcon={<Add />}
              onClick={() => setShowReportModal(true)}
            >
              Báo cáo sự kiện
            </Button>
          </Box>

          {/* Streak Display */}
          <Box mb={4}>
            <StreakCounter
              streakData={streakData}
              isLoading={streakLoading || dashboardLoading}
            />
          </Box>

          {/* Tabs */}
          <Box mb={3}>
            <Tabs
              value={activeTab}
              onChange={(e, newValue) => setActiveTab(newValue)}
              indicatorColor="primary"
              textColor="primary"
            >
              <Tab label="Thống kê" />
              <Tab label="Lịch sử" />
            </Tabs>
          </Box>

          {/* Tab Content */}
          {activeTab === 0 && (
            <Box>
              {/* Period Selector */}
              <Box mb={3} display="flex" gap={1}>
                <Button
                  variant={statsPeriod === 'WEEK' ? 'contained' : 'outlined'}
                  size="small"
                  onClick={() => setStatsPeriod('WEEK')}
                >
                  Tuần
                </Button>
                <Button
                  variant={statsPeriod === 'MONTH' ? 'contained' : 'outlined'}
                  size="small"
                  onClick={() => setStatsPeriod('MONTH')}
                >
                  Tháng
                </Button>
                <Button
                  variant={statsPeriod === 'ALL' ? 'contained' : 'outlined'}
                  size="small"
                  onClick={() => setStatsPeriod('ALL')}
                >
                  Tất cả
                </Button>
              </Box>

              {/* Stats Chart */}
              <SmokeStatsChart
                stats={stats}
                isLoading={statsLoading}
                period={statsPeriod}
              />
            </Box>
          )}

          {activeTab === 1 && (
            <Box>
              {/* History List */}
              <SmokeHistoryList events={history} isLoading={historyLoading} />
            </Box>
          )}

          {/* Report Modal */}
          <SmokeEventModal
            open={showReportModal}
            onClose={() => setShowReportModal(false)}
            programId={programId}
            currentStreak={streakData?.currentStreak || 0}
          />
        </Container>
      </Box>
    </Layout>
  );
}

export default SmokeTrackingPage;
