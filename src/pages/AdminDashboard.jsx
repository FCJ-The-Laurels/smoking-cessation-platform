import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Tabs,
  Tab,
  Card,
  CardContent,
  Grid,
  Avatar,
  CircularProgress,
} from '@mui/material';
import {
  Dashboard,
  People,
  PersonAdd,
  Shield,
} from '@mui/icons-material';
import Layout from '../components/layout/Layout';
import { useAuth } from '../contexts/AuthContext';
import ManageCoaches from '../components/admin/ManageCoaches';
import UserList from '../components/admin/UserList';
import UserDetailModal from '../components/admin/UserDetailModal';
import AssignCoachModal from '../components/admin/AssignCoachModal';
import AdminAnalytics from '../components/admin/AdminAnalytics';
import { useAdminStats } from '../hooks/admin/useAdminAnalytics';

function TabPanel({ children, value, index, ...other }) {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`admin-tabpanel-${index}`}
      aria-labelledby={`admin-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
    </div>
  );
}

const AdminDashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState(0);

  // Modal states
  const [selectedUser, setSelectedUser] = useState(null);
  const [userDetailOpen, setUserDetailOpen] = useState(false);
  const [assignCoachOpen, setAssignCoachOpen] = useState(false);

  // Fetch admin stats
  const { data: stats, isLoading: statsLoading } = useAdminStats();

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const handleViewUser = (user) => {
    setSelectedUser(user);
    setUserDetailOpen(true);
  };

  const handleAssignCoach = (user) => {
    setSelectedUser(user);
    setAssignCoachOpen(true);
  };

  const handleEditRole = (user) => {
    // TODO: Implement role edit modal
    console.log('Edit role for user:', user);
    alert(`Chức năng đổi vai trò cho ${user.fullName} sẽ được thêm sau`);
  };

  return (
    <Layout>
      <Box className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
        <Container maxWidth="xl" sx={{ py: 4 }}>
          {/* Header */}
          <Box mb={4}>
            <Box display="flex" alignItems="center" gap={2} mb={1}>
              <Avatar sx={{ bgcolor: 'error.main', width: 56, height: 56 }}>
                <Shield sx={{ fontSize: 32 }} />
              </Avatar>
              <Box>
                <Typography variant="h4" fontWeight="bold">
                  Admin Dashboard
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Chào mừng, {user?.name || user?.email} - Quản trị viên
                </Typography>
              </Box>
            </Box>
          </Box>

          {/* Quick Stats */}
          {statsLoading ? (
            <Box display="flex" justifyContent="center" py={2}>
              <CircularProgress size={24} />
            </Box>
          ) : (
            <Grid container spacing={2} mb={3}>
              <Grid item xs={6} sm={3}>
                <Card sx={{ bgcolor: 'primary.lighter' }}>
                  <CardContent sx={{ py: 2, '&:last-child': { pb: 2 } }}>
                    <Typography variant="h4" fontWeight="bold" color="primary.main">
                      {stats?.totalUsers || 0}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Người dùng
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={6} sm={3}>
                <Card sx={{ bgcolor: 'success.lighter' }}>
                  <CardContent sx={{ py: 2, '&:last-child': { pb: 2 } }}>
                    <Typography variant="h4" fontWeight="bold" color="success.main">
                      {stats?.activeCoaches || 0}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Huấn luyện viên
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={6} sm={3}>
                <Card sx={{ bgcolor: 'warning.lighter' }}>
                  <CardContent sx={{ py: 2, '&:last-child': { pb: 2 } }}>
                    <Typography variant="h4" fontWeight="bold" color="warning.main">
                      {stats?.newUsersToday || 0}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      User mới hôm nay
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={6} sm={3}>
                <Card sx={{ bgcolor: 'info.lighter' }}>
                  <CardContent sx={{ py: 2, '&:last-child': { pb: 2 } }}>
                    <Typography variant="h4" fontWeight="bold" color="info.main">
                      {stats?.systemHealth || 0}%
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Sức khỏe hệ thống
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          )}

          {/* Tabs */}
          <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 0 }}>
            <Tabs
              value={activeTab}
              onChange={handleTabChange}
              aria-label="admin dashboard tabs"
              variant="scrollable"
              scrollButtons="auto"
            >
              <Tab
                icon={<Dashboard />}
                iconPosition="start"
                label="Thống kê"
                id="admin-tab-0"
              />
              <Tab
                icon={<People />}
                iconPosition="start"
                label="Quản lý Users"
                id="admin-tab-1"
              />
              <Tab
                icon={<PersonAdd />}
                iconPosition="start"
                label="Quản lý Coaches"
                id="admin-tab-2"
              />
            </Tabs>
          </Box>

          {/* Tab Panels */}
          {/* Analytics Tab */}
          <TabPanel value={activeTab} index={0}>
            <AdminAnalytics />
          </TabPanel>

          {/* User Management Tab */}
          <TabPanel value={activeTab} index={1}>
            <Typography variant="h6" fontWeight="600" mb={2}>
              Quản lý người dùng
            </Typography>
            <UserList
              onViewUser={handleViewUser}
              onAssignCoach={handleAssignCoach}
              onEditRole={handleEditRole}
            />
          </TabPanel>

          {/* Coach Management Tab */}
          <TabPanel value={activeTab} index={2}>
            <ManageCoaches />
          </TabPanel>

          {/* Modals */}
          <UserDetailModal
            open={userDetailOpen}
            onClose={() => {
              setUserDetailOpen(false);
              setSelectedUser(null);
            }}
            user={selectedUser}
          />

          <AssignCoachModal
            open={assignCoachOpen}
            onClose={() => {
              setAssignCoachOpen(false);
              setSelectedUser(null);
            }}
            user={selectedUser}
          />
        </Container>
      </Box>
    </Layout>
  );
};

export default AdminDashboard;
