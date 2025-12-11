import React from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  LinearProgress,
  Chip,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Avatar,
} from '@mui/material';
import {
  LocalFireDepartment,
  CheckCircle,
  RadioButtonUnchecked,
  SmokingRooms,
  EmojiEvents,
  Timeline,
  CalendarToday,
  TrendingUp,
} from '@mui/icons-material';

const taskTypeIcons = {
  READ: '📖',
  EXERCISE: '🏃',
  QUIZ: '📝',
  CHECKIN: '✅',
  JOURNAL: '📓',
  WATCH: '🎬',
  LISTEN: '🎧',
};

const activityTypeColors = {
  TASK_COMPLETED: 'success',
  BADGE_EARNED: 'warning',
  STREAK_MILESTONE: 'info',
  SMOKE_EVENT: 'error',
};

/**
 * UserProgressDetail - Detailed view of user's progress
 *
 * Shows:
 * - Program info & progress
 * - Streak stats
 * - Today's tasks
 * - Recent smoke events
 * - Badges earned
 * - Activity timeline
 *
 * @param {Object} props
 * @param {Object} props.progress - User progress data from useUserProgress hook
 */
function UserProgressDetail({ progress }) {
  if (!progress) {
    return (
      <Box textAlign="center" py={4}>
        <Typography color="text.secondary">
          Không có dữ liệu tiến độ
        </Typography>
      </Box>
    );
  }

  const {
    fullName,
    programInfo,
    streak,
    todayTasks,
    smokeEvents,
    badges,
    recentActivity,
  } = progress;

  const progressPercent = Math.round((programInfo.currentDay / programInfo.totalDays) * 100);

  return (
    <Box>
      {/* Program Overview */}
      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Box display="flex" alignItems="center" gap={1} mb={2}>
            <TrendingUp color="primary" />
            <Typography variant="h6" fontWeight="600">
              Tiến độ chương trình
            </Typography>
          </Box>

          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <Typography variant="body2" color="text.secondary" mb={1}>
                {programInfo.templateName}
              </Typography>
              <Box display="flex" justifyContent="space-between" mb={0.5}>
                <Typography variant="body2">
                  Ngày {programInfo.currentDay} / {programInfo.totalDays}
                </Typography>
                <Typography variant="body2" fontWeight="600">
                  {progressPercent}%
                </Typography>
              </Box>
              <LinearProgress
                variant="determinate"
                value={progressPercent}
                sx={{ height: 10, borderRadius: 5 }}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <Box display="flex" gap={2}>
                <Box textAlign="center" p={1}>
                  <Typography variant="caption" color="text.secondary">
                    Trạng thái
                  </Typography>
                  <Chip
                    label={programInfo.status === 'ACTIVE' ? 'Đang hoạt động' : programInfo.status}
                    color={programInfo.status === 'ACTIVE' ? 'success' : 'warning'}
                    size="small"
                    sx={{ mt: 0.5 }}
                  />
                </Box>
                <Box textAlign="center" p={1}>
                  <Typography variant="caption" color="text.secondary">
                    Ngày bắt đầu
                  </Typography>
                  <Typography variant="body2" fontWeight="500">
                    {new Date(programInfo.startDate).toLocaleDateString('vi-VN')}
                  </Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      <Grid container spacing={2}>
        {/* Streak Card */}
        <Grid item xs={12} sm={6} md={4}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Box display="flex" alignItems="center" gap={1} mb={2}>
                <LocalFireDepartment sx={{ color: 'orange' }} />
                <Typography variant="subtitle1" fontWeight="600">
                  Streak
                </Typography>
              </Box>

              <Box display="flex" justifyContent="space-around">
                <Box textAlign="center">
                  <Typography variant="h3" fontWeight="bold" color="warning.main">
                    {streak.current}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Hiện tại
                  </Typography>
                </Box>
                <Divider orientation="vertical" flexItem />
                <Box textAlign="center">
                  <Typography variant="h3" fontWeight="bold" color="text.secondary">
                    {streak.longest}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Dài nhất
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Today's Tasks */}
        <Grid item xs={12} sm={6} md={8}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
                <Box display="flex" alignItems="center" gap={1}>
                  <CalendarToday color="primary" />
                  <Typography variant="subtitle1" fontWeight="600">
                    Bài tập hôm nay
                  </Typography>
                </Box>
                <Chip
                  label={`${todayTasks.completed}/${todayTasks.total}`}
                  color={todayTasks.completed === todayTasks.total ? 'success' : 'default'}
                  size="small"
                />
              </Box>

              {todayTasks.tasks.length === 0 ? (
                <Typography variant="body2" color="text.secondary">
                  Không có bài tập
                </Typography>
              ) : (
                <List dense disablePadding>
                  {todayTasks.tasks.map((task, index) => (
                    <ListItem key={task.id} disablePadding sx={{ py: 0.5 }}>
                      <ListItemIcon sx={{ minWidth: 32 }}>
                        {task.status === 'COMPLETED' ? (
                          <CheckCircle color="success" fontSize="small" />
                        ) : (
                          <RadioButtonUnchecked color="disabled" fontSize="small" />
                        )}
                      </ListItemIcon>
                      <ListItemText
                        primary={
                          <Box display="flex" alignItems="center" gap={1}>
                            <span>{taskTypeIcons[task.type] || '📋'}</span>
                            <Typography
                              variant="body2"
                              sx={{
                                textDecoration: task.status === 'COMPLETED' ? 'line-through' : 'none',
                                color: task.status === 'COMPLETED' ? 'text.secondary' : 'text.primary',
                              }}
                            >
                              {task.title}
                            </Typography>
                          </Box>
                        }
                      />
                    </ListItem>
                  ))}
                </List>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Smoke Events */}
        <Grid item xs={12} sm={6}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Box display="flex" alignItems="center" gap={1} mb={2}>
                <SmokingRooms color="error" />
                <Typography variant="subtitle1" fontWeight="600">
                  Sự kiện gần đây
                </Typography>
              </Box>

              {smokeEvents.length === 0 ? (
                <Box textAlign="center" py={2}>
                  <Typography variant="body2" color="success.main">
                    Không có sự kiện hút thuốc
                  </Typography>
                </Box>
              ) : (
                <List dense disablePadding>
                  {smokeEvents.slice(0, 3).map((event) => (
                    <ListItem key={event.id} disablePadding sx={{ py: 0.5 }}>
                      <ListItemText
                        primary={
                          <Box display="flex" alignItems="center" gap={1}>
                            <Chip
                              label={event.eventType === 'SMOKE' ? 'Hút' : 'Thèm'}
                              color={event.eventType === 'SMOKE' ? 'error' : 'warning'}
                              size="small"
                            />
                            {event.puffs && (
                              <Typography variant="body2">
                                {event.puffs} hơi
                              </Typography>
                            )}
                          </Box>
                        }
                        secondary={`${new Date(event.eventAt).toLocaleDateString('vi-VN')} - ${event.reason}`}
                      />
                    </ListItem>
                  ))}
                </List>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Badges */}
        <Grid item xs={12} sm={6}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Box display="flex" alignItems="center" gap={1} mb={2}>
                <EmojiEvents sx={{ color: 'gold' }} />
                <Typography variant="subtitle1" fontWeight="600">
                  Huy hiệu đã đạt ({badges.length})
                </Typography>
              </Box>

              {badges.length === 0 ? (
                <Typography variant="body2" color="text.secondary">
                  Chưa có huy hiệu
                </Typography>
              ) : (
                <Box display="flex" flexWrap="wrap" gap={1}>
                  {badges.map((badge) => (
                    <Chip
                      key={badge.code}
                      icon={<EmojiEvents sx={{ fontSize: 16 }} />}
                      label={badge.name}
                      variant="outlined"
                      color="warning"
                      size="small"
                    />
                  ))}
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Activity Timeline */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" gap={1} mb={2}>
                <Timeline color="primary" />
                <Typography variant="subtitle1" fontWeight="600">
                  Hoạt động gần đây
                </Typography>
              </Box>

              {recentActivity.length === 0 ? (
                <Typography variant="body2" color="text.secondary">
                  Chưa có hoạt động
                </Typography>
              ) : (
                <List dense disablePadding>
                  {recentActivity.slice(0, 5).map((activity, index) => (
                    <ListItem key={index} disablePadding sx={{ py: 0.75 }}>
                      <ListItemIcon sx={{ minWidth: 40 }}>
                        <Avatar
                          sx={{
                            width: 28,
                            height: 28,
                            bgcolor: `${activityTypeColors[activity.type]}.light`,
                          }}
                        >
                          {activity.type === 'TASK_COMPLETED' && <CheckCircle sx={{ fontSize: 16, color: 'success.main' }} />}
                          {activity.type === 'BADGE_EARNED' && <EmojiEvents sx={{ fontSize: 16, color: 'warning.main' }} />}
                          {activity.type === 'STREAK_MILESTONE' && <LocalFireDepartment sx={{ fontSize: 16, color: 'info.main' }} />}
                          {activity.type === 'SMOKE_EVENT' && <SmokingRooms sx={{ fontSize: 16, color: 'error.main' }} />}
                        </Avatar>
                      </ListItemIcon>
                      <ListItemText
                        primary={activity.description}
                        secondary={new Date(activity.timestamp).toLocaleString('vi-VN')}
                      />
                    </ListItem>
                  ))}
                </List>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}

export default UserProgressDetail;
