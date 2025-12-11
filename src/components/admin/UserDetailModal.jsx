import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Box,
  Typography,
  Avatar,
  Chip,
  Grid,
  Card,
  CardContent,
  Divider,
  List,
  ListItem,
  ListItemText,
  CircularProgress,
  Alert,
  LinearProgress,
} from '@mui/material';
import {
  Close,
  Person,
  Email,
  Phone,
  CalendarToday,
  LocalFireDepartment,
  EmojiEvents,
  TrendingUp,
  CheckCircle,
} from '@mui/icons-material';
import { useUserDetails } from '../../hooks/admin/useUserDetails';
import { ROLE_OPTIONS, TIER_OPTIONS, STATUS_OPTIONS } from '../../mocks/adminMockData';

const roleColors = {
  CUSTOMER: 'default',
  COACH: 'primary',
  ADMIN: 'error',
};

/**
 * UserDetailModal - Modal showing detailed user information
 *
 * @param {Object} props
 * @param {boolean} props.open - Whether modal is open
 * @param {Function} props.onClose - Callback when closed
 * @param {Object} props.user - Basic user object with at least id
 */
function UserDetailModal({ open, onClose, user }) {
  const { data: details, isLoading, error } = useUserDetails(user?.id, {
    enabled: open && !!user?.id,
  });

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{ sx: { minHeight: '60vh' } }}
    >
      <DialogTitle>
        <Box display="flex" alignItems="center" justifyContent="space-between">
          <Box display="flex" alignItems="center" gap={2}>
            <Avatar sx={{ width: 56, height: 56, bgcolor: 'primary.main' }}>
              {user?.fullName?.charAt(0) || <Person />}
            </Avatar>
            <Box>
              <Typography variant="h6" fontWeight="600">
                {user?.fullName || 'Chi tiết người dùng'}
              </Typography>
              <Box display="flex" gap={1} mt={0.5}>
                <Chip
                  label={ROLE_OPTIONS.find(r => r.value === user?.role)?.label || user?.role}
                  color={roleColors[user?.role]}
                  size="small"
                />
                {user?.tier && (
                  <Chip label={user.tier} size="small" variant="outlined" />
                )}
              </Box>
            </Box>
          </Box>
          <IconButton onClick={onClose} size="small">
            <Close />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent dividers>
        {isLoading && (
          <Box display="flex" justifyContent="center" alignItems="center" minHeight={300}>
            <CircularProgress />
          </Box>
        )}

        {error && (
          <Alert severity="error">
            Không thể tải thông tin người dùng
          </Alert>
        )}

        {!isLoading && !error && details && (
          <Grid container spacing={3}>
            {/* Basic Info */}
            <Grid item xs={12} md={6}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="subtitle1" fontWeight="600" mb={2}>
                    Thông tin cơ bản
                  </Typography>
                  <Box display="flex" flexDirection="column" gap={1.5}>
                    <Box display="flex" alignItems="center" gap={1}>
                      <Email fontSize="small" color="action" />
                      <Typography variant="body2">{details.email}</Typography>
                    </Box>
                    <Box display="flex" alignItems="center" gap={1}>
                      <Phone fontSize="small" color="action" />
                      <Typography variant="body2">{details.phone || 'Chưa cập nhật'}</Typography>
                    </Box>
                    <Box display="flex" alignItems="center" gap={1}>
                      <CalendarToday fontSize="small" color="action" />
                      <Typography variant="body2">
                        Tham gia: {new Date(details.createdAt).toLocaleDateString('vi-VN')}
                      </Typography>
                    </Box>
                    <Box display="flex" alignItems="center" gap={1}>
                      <Typography variant="body2" color="text.secondary">
                        Đăng nhập cuối: {details.lastLoginAt
                          ? new Date(details.lastLoginAt).toLocaleString('vi-VN')
                          : 'Chưa bao giờ'}
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            {/* Stats */}
            {details.stats && (
              <Grid item xs={12} md={6}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography variant="subtitle1" fontWeight="600" mb={2}>
                      Thống kê
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={6}>
                        <Box textAlign="center" p={1} bgcolor="warning.lighter" borderRadius={1}>
                          <LocalFireDepartment sx={{ color: 'orange', mb: 0.5 }} />
                          <Typography variant="h5" fontWeight="bold">
                            {details.stats.currentStreak}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Streak hiện tại
                          </Typography>
                        </Box>
                      </Grid>
                      <Grid item xs={6}>
                        <Box textAlign="center" p={1} bgcolor="success.lighter" borderRadius={1}>
                          <CheckCircle sx={{ color: 'success.main', mb: 0.5 }} />
                          <Typography variant="h5" fontWeight="bold">
                            {details.stats.tasksCompleted}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Bài tập hoàn thành
                          </Typography>
                        </Box>
                      </Grid>
                      <Grid item xs={6}>
                        <Box textAlign="center" p={1} bgcolor="info.lighter" borderRadius={1}>
                          <EmojiEvents sx={{ color: 'warning.main', mb: 0.5 }} />
                          <Typography variant="h5" fontWeight="bold">
                            {details.stats.badgesEarned}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Huy hiệu
                          </Typography>
                        </Box>
                      </Grid>
                      <Grid item xs={6}>
                        <Box textAlign="center" p={1} bgcolor="grey.100" borderRadius={1}>
                          <Typography variant="h5" fontWeight="bold">
                            {details.stats.quizzesCompleted}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Quiz hoàn thành
                          </Typography>
                        </Box>
                      </Grid>
                    </Grid>
                  </CardContent>
                </Card>
              </Grid>
            )}

            {/* Program Info */}
            {details.program && (
              <Grid item xs={12} md={6}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography variant="subtitle1" fontWeight="600" mb={2}>
                      Chương trình
                    </Typography>
                    <Typography variant="body2" color="text.secondary" mb={1}>
                      {details.program.templateName}
                    </Typography>
                    <Box display="flex" justifyContent="space-between" mb={0.5}>
                      <Typography variant="body2">
                        Ngày {details.program.currentDay}/{details.program.totalDays}
                      </Typography>
                      <Typography variant="body2" fontWeight="600">
                        {Math.round((details.program.currentDay / details.program.totalDays) * 100)}%
                      </Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={(details.program.currentDay / details.program.totalDays) * 100}
                      sx={{ height: 8, borderRadius: 4 }}
                    />
                    <Box display="flex" gap={1} mt={1}>
                      <Chip
                        label={details.program.status === 'ACTIVE' ? 'Đang hoạt động' : details.program.status}
                        color={details.program.status === 'ACTIVE' ? 'success' : 'default'}
                        size="small"
                      />
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            )}

            {/* Subscription */}
            {details.subscription && (
              <Grid item xs={12} md={6}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography variant="subtitle1" fontWeight="600" mb={2}>
                      Gói đăng ký
                    </Typography>
                    <Box display="flex" alignItems="center" gap={1} mb={1}>
                      <Chip
                        label={details.subscription.tier}
                        color={details.subscription.tier === 'VIP' ? 'warning' : 'primary'}
                      />
                      {details.subscription.autoRenew && (
                        <Chip label="Tự động gia hạn" size="small" variant="outlined" color="success" />
                      )}
                    </Box>
                    <Typography variant="body2" color="text.secondary">
                      Bắt đầu: {new Date(details.subscription.startDate).toLocaleDateString('vi-VN')}
                    </Typography>
                    {details.subscription.expiresAt && (
                      <Typography variant="body2" color="text.secondary">
                        Hết hạn: {new Date(details.subscription.expiresAt).toLocaleDateString('vi-VN')}
                      </Typography>
                    )}
                  </CardContent>
                </Card>
              </Grid>
            )}

            {/* Assigned Coach */}
            {details.assignedCoach && (
              <Grid item xs={12} md={6}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography variant="subtitle1" fontWeight="600" mb={2}>
                      Coach được gán
                    </Typography>
                    <Box display="flex" alignItems="center" gap={2}>
                      <Avatar sx={{ bgcolor: 'primary.main' }}>
                        {details.assignedCoach.name?.charAt(0)}
                      </Avatar>
                      <Box>
                        <Typography variant="body1" fontWeight="500">
                          {details.assignedCoach.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {details.assignedCoach.email}
                        </Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            )}

            {/* Recent Activity */}
            {details.recentActivity && details.recentActivity.length > 0 && (
              <Grid item xs={12}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography variant="subtitle1" fontWeight="600" mb={2}>
                      Hoạt động gần đây
                    </Typography>
                    <List dense disablePadding>
                      {details.recentActivity.slice(0, 5).map((activity, index) => (
                        <ListItem key={index} disablePadding sx={{ py: 0.5 }}>
                          <ListItemText
                            primary={activity.description}
                            secondary={new Date(activity.timestamp).toLocaleString('vi-VN')}
                          />
                        </ListItem>
                      ))}
                    </List>
                  </CardContent>
                </Card>
              </Grid>
            )}
          </Grid>
        )}
      </DialogContent>
    </Dialog>
  );
}

export default UserDetailModal;
