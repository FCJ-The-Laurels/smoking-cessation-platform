import React from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  CircularProgress,
  Alert,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Chip,
  LinearProgress,
} from '@mui/material';
import {
  TrendingUp,
  PersonAdd,
  Upgrade,
  PersonAddAlt,
  EmojiEvents,
  LocalFireDepartment,
} from '@mui/icons-material';
import { Line, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { useAdminAnalytics } from '../../hooks/admin/useAdminAnalytics';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const activityIcons = {
  USER_REGISTERED: PersonAdd,
  SUBSCRIPTION_UPGRADED: Upgrade,
  COACH_ASSIGNED: PersonAddAlt,
  PROGRAM_COMPLETED: EmojiEvents,
};

const activityColors = {
  USER_REGISTERED: 'success',
  SUBSCRIPTION_UPGRADED: 'warning',
  COACH_ASSIGNED: 'primary',
  PROGRAM_COMPLETED: 'info',
};

/**
 * AdminAnalytics - Analytics dashboard with charts and stats
 */
function AdminAnalytics() {
  const { data: analytics, isLoading, error } = useAdminAnalytics();

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" py={4}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error">
        Không thể tải dữ liệu thống kê
      </Alert>
    );
  }

  // User Growth Chart Data
  const userGrowthData = {
    labels: analytics?.userGrowth?.map(d => d.month) || [],
    datasets: [
      {
        label: 'Người dùng',
        data: analytics?.userGrowth?.map(d => d.users) || [],
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const userGrowthOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: { beginAtZero: true },
    },
  };

  // Subscription Distribution Chart Data
  const subscriptionData = {
    labels: analytics?.subscriptionDistribution?.map(d => d.name) || [],
    datasets: [
      {
        data: analytics?.subscriptionDistribution?.map(d => d.value) || [],
        backgroundColor: analytics?.subscriptionDistribution?.map(d => d.color) || [],
        borderWidth: 0,
      },
    ],
  };

  const subscriptionOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
      },
    },
  };

  return (
    <Box>
      {/* Overview Stats */}
      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ bgcolor: 'primary.main', color: 'white' }}>
            <CardContent>
              <Typography variant="h3" fontWeight="bold">
                {analytics?.overview?.totalUsers || 0}
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                Tổng người dùng
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ bgcolor: 'success.main', color: 'white' }}>
            <CardContent>
              <Typography variant="h3" fontWeight="bold">
                {analytics?.overview?.activeUsers || 0}
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                Đang hoạt động
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ bgcolor: 'warning.main', color: 'white' }}>
            <CardContent>
              <Typography variant="h3" fontWeight="bold">
                {analytics?.overview?.premiumUsers + analytics?.overview?.vipUsers || 0}
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                Premium + VIP
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ bgcolor: 'info.main', color: 'white' }}>
            <CardContent>
              <Typography variant="h3" fontWeight="bold">
                {analytics?.overview?.totalCoaches || 0}
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                Huấn luyện viên
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        {/* User Growth Chart */}
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight="600" mb={2}>
                <TrendingUp sx={{ verticalAlign: 'middle', mr: 1 }} />
                Tăng trưởng người dùng
              </Typography>
              <Box height={300}>
                <Line data={userGrowthData} options={userGrowthOptions} />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Subscription Distribution */}
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" fontWeight="600" mb={2}>
                Phân bố gói đăng ký
              </Typography>
              <Box height={250} display="flex" justifyContent="center">
                <Doughnut data={subscriptionData} options={subscriptionOptions} />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Program Stats */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight="600" mb={2}>
                Thống kê chương trình
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Box textAlign="center" p={2} bgcolor="success.lighter" borderRadius={1}>
                    <Typography variant="h4" fontWeight="bold" color="success.main">
                      {analytics?.programStats?.activePrograms || 0}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Đang hoạt động
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={6}>
                  <Box textAlign="center" p={2} bgcolor="info.lighter" borderRadius={1}>
                    <Typography variant="h4" fontWeight="bold" color="info.main">
                      {analytics?.programStats?.completedPrograms || 0}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Hoàn thành
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12}>
                  <Box p={2} bgcolor="grey.100" borderRadius={1}>
                    <Box display="flex" justifyContent="space-between" mb={1}>
                      <Typography variant="body2">Tỷ lệ hoàn thành TB</Typography>
                      <Typography variant="body2" fontWeight="600">
                        {analytics?.programStats?.averageCompletionRate || 0}%
                      </Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={analytics?.programStats?.averageCompletionRate || 0}
                      sx={{ height: 8, borderRadius: 4 }}
                    />
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Top Performers */}
        <Grid item xs={12} md={6}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" fontWeight="600" mb={2}>
                <EmojiEvents sx={{ verticalAlign: 'middle', mr: 1, color: 'warning.main' }} />
                Top người dùng xuất sắc
              </Typography>
              <List disablePadding>
                {analytics?.topPerformers?.map((user, index) => (
                  <ListItem key={user.userId} disablePadding sx={{ py: 1 }}>
                    <ListItemAvatar>
                      <Avatar
                        sx={{
                          bgcolor: index === 0 ? 'warning.main' : index === 1 ? 'grey.400' : 'warning.light',
                          width: 40,
                          height: 40,
                        }}
                      >
                        {index + 1}
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={user.name}
                      secondary={
                        <Box display="flex" gap={1} mt={0.5}>
                          <Chip
                            icon={<LocalFireDepartment sx={{ fontSize: 14 }} />}
                            label={`${user.streak} ngày`}
                            size="small"
                            color="warning"
                            variant="outlined"
                          />
                          <Chip
                            label={`${user.completionRate}%`}
                            size="small"
                            color="success"
                            variant="outlined"
                          />
                        </Box>
                      }
                      secondaryTypographyProps={{ component: 'div' }}
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Recent Activity */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight="600" mb={2}>
                Hoạt động gần đây
              </Typography>
              <List disablePadding>
                {analytics?.recentActivity?.map((activity, index) => {
                  const IconComponent = activityIcons[activity.type] || PersonAdd;
                  const color = activityColors[activity.type] || 'default';

                  return (
                    <ListItem key={index} disablePadding sx={{ py: 1 }}>
                      <ListItemAvatar>
                        <Avatar sx={{ bgcolor: `${color}.lighter` }}>
                          <IconComponent sx={{ color: `${color}.main` }} />
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={
                          <Box display="flex" alignItems="center" gap={1}>
                            {activity.type === 'USER_REGISTERED' && (
                              <>Người dùng mới: <strong>{activity.user}</strong></>
                            )}
                            {activity.type === 'SUBSCRIPTION_UPGRADED' && (
                              <>
                                <strong>{activity.user}</strong> nâng cấp từ {activity.from} lên {activity.to}
                              </>
                            )}
                            {activity.type === 'COACH_ASSIGNED' && (
                              <>
                                <strong>{activity.user}</strong> được gán Coach {activity.coach}
                              </>
                            )}
                            {activity.type === 'PROGRAM_COMPLETED' && (
                              <>
                                <strong>{activity.user}</strong> hoàn thành chương trình
                              </>
                            )}
                          </Box>
                        }
                        secondary={new Date(activity.timestamp).toLocaleString('vi-VN')}
                      />
                    </ListItem>
                  );
                })}
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}

export default AdminAnalytics;
