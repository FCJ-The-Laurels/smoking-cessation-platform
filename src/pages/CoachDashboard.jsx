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
  Button,
  Chip,
  Avatar,
  CircularProgress,
  Paper,
  Badge,
} from '@mui/material';
import {
  Dashboard,
  TrendingUp,
  Create,
  Chat as ChatIcon,
  Article,
  Edit,
  Delete,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import { useAuth } from '../contexts/AuthContext';
import ChatMessageWindow from '../components/chat/ChatMessageWindow';
import { useAppSyncConversations } from '../hooks/chat/useAppSyncConversations';
import { blogService } from '../service/blog.service';

function TabPanel({ children, value, index, ...other }) {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`coach-tabpanel-${index}`}
      aria-labelledby={`coach-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
    </div>
  );
}

const CoachDashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState(0);
  const [selectedConversation, setSelectedConversation] = useState(null);
  
  // Blog management state
  const [coachBlogs, setCoachBlogs] = useState([]);
  const [blogsLoading, setBlogsLoading] = useState(false);

  // Fetch conversations
  const { conversations, loading: conversationsLoading } = useAppSyncConversations();
  
  // Count unread messages for coach
  const unreadCount = (conversations || []).reduce((sum, c) => sum + (c.unreadCountCoach || 0), 0);

  // Fetch coach's blogs when tab changes to blogs tab
  React.useEffect(() => {
    const fetchBlogs = async () => {
      if (!user?.sub) return;
      setBlogsLoading(true);
      try {
        const blogs = await blogService.getBlogsByAuthor(user.sub);
        setCoachBlogs(blogs || []);
      } catch (error) {
        console.error('Failed to load coach blogs:', error);
        setCoachBlogs([]);
      } finally {
        setBlogsLoading(false);
      }
    };
    
    if (activeTab === 2 && user?.sub) {
      fetchBlogs();
    }
  }, [activeTab, user?.sub]);
  
  const handleDeleteBlog = async (blogId) => {
    if (!window.confirm('Ban co chac muon xoa bai viet nay?')) return;
    try {
      await blogService.deleteBlog(blogId);
      setCoachBlogs(prev => prev.filter(b => b.id !== blogId));
    } catch (error) {
      console.error('Failed to delete blog:', error);
      alert('Xoa bai viet that bai');
    }
  };

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const handleCreateContent = () => {
    navigate('/blogs/create');
  };

  return (
    <Layout>
      <Box className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
        <Container maxWidth="xl" sx={{ py: 4 }}>
          {/* Header */}
          <Box mb={4}>
            <Box display="flex" alignItems="center" gap={2} mb={1}>
              <Avatar sx={{ bgcolor: 'primary.main', width: 56, height: 56 }}>
                <TrendingUp sx={{ fontSize: 32 }} />
              </Avatar>
              <Box>
                <Typography variant="h4" fontWeight="bold">
                  Coach Dashboard
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Chao mung, {user?.name || user?.email}
                </Typography>
              </Box>
            </Box>
          </Box>

          {/* Tabs - Only 3 tabs: Overview, Messages, Blogs */}
          <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 0 }}>
            <Tabs
              value={activeTab}
              onChange={handleTabChange}
              aria-label="coach dashboard tabs"
            >
              <Tab
                icon={<Dashboard />}
                iconPosition="start"
                label="Tong quan"
                id="coach-tab-0"
              />
              <Tab
                icon={
                  <Badge badgeContent={unreadCount} color="error">
                    <ChatIcon />
                  </Badge>
                }
                iconPosition="start"
                label="Tin nhan"
                id="coach-tab-1"
              />
              <Tab
                icon={<Article />}
                iconPosition="start"
                label={`Bai viet (${coachBlogs.length})`}
                id="coach-tab-2"
              />
            </Tabs>
          </Box>

          {/* Tab Panels */}
          
          {/* Overview Tab */}
          <TabPanel value={activeTab} index={0}>
            <Grid container spacing={3}>
              {/* Welcome Card */}
              <Grid item xs={12}>
                <Card sx={{ bgcolor: 'primary.main', color: 'white' }}>
                  <CardContent sx={{ py: 4 }}>
                    <Typography variant="h5" fontWeight="bold" mb={1}>
                      Xin chao, {user?.name || 'Coach'}!
                    </Typography>
                    <Typography variant="body1" sx={{ opacity: 0.9 }}>
                      Chao mung ban den voi Coach Dashboard. Tai day ban co the quan ly tin nhan voi khach hang va viet bai chia se kien thuc.
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>

              {/* Quick Stats */}
              <Grid item xs={12} sm={6} md={4}>
                <Card sx={{ height: '100%' }}>
                  <CardContent>
                    <Box display="flex" alignItems="center" justifyContent="space-between">
                      <Box>
                        <Typography variant="h3" fontWeight="bold" color="primary">
                          {conversations?.length || 0}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Cuoc tro chuyen
                        </Typography>
                      </Box>
                      <ChatIcon sx={{ fontSize: 48, color: 'primary.light' }} />
                    </Box>
                  </CardContent>
                </Card>
              </Grid>

              <Grid item xs={12} sm={6} md={4}>
                <Card sx={{ height: '100%' }}>
                  <CardContent>
                    <Box display="flex" alignItems="center" justifyContent="space-between">
                      <Box>
                        <Typography variant="h3" fontWeight="bold" color="error">
                          {unreadCount}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Tin nhan chua doc
                        </Typography>
                      </Box>
                      <Badge badgeContent={unreadCount} color="error">
                        <ChatIcon sx={{ fontSize: 48, color: 'grey.400' }} />
                      </Badge>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>

              <Grid item xs={12} sm={6} md={4}>
                <Card sx={{ height: '100%' }}>
                  <CardContent>
                    <Box display="flex" alignItems="center" justifyContent="space-between">
                      <Box>
                        <Typography variant="h3" fontWeight="bold" color="success.main">
                          {coachBlogs.length}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Bai viet da dang
                        </Typography>
                      </Box>
                      <Article sx={{ fontSize: 48, color: 'success.light' }} />
                    </Box>
                  </CardContent>
                </Card>
              </Grid>

              {/* Quick Actions */}
              <Grid item xs={12}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" fontWeight="600" mb={2}>
                      Thao tac nhanh
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={12} sm={6} md={4}>
                        <Button
                          variant="outlined"
                          fullWidth
                          startIcon={
                            <Badge badgeContent={unreadCount} color="error">
                              <ChatIcon />
                            </Badge>
                          }
                          onClick={() => setActiveTab(1)}
                          sx={{ py: 2 }}
                        >
                          Xem tin nhan
                        </Button>
                      </Grid>
                      <Grid item xs={12} sm={6} md={4}>
                        <Button
                          variant="outlined"
                          fullWidth
                          startIcon={<Article />}
                          onClick={() => setActiveTab(2)}
                          sx={{ py: 2 }}
                        >
                          Quan ly bai viet
                        </Button>
                      </Grid>
                      <Grid item xs={12} sm={6} md={4}>
                        <Button
                          variant="contained"
                          fullWidth
                          startIcon={<Create />}
                          onClick={handleCreateContent}
                          sx={{ py: 2 }}
                        >
                          Viet bai moi
                        </Button>
                      </Grid>
                    </Grid>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </TabPanel>

          {/* Chat Tab */}
          <TabPanel value={activeTab} index={1}>
            <Paper sx={{ height: '70vh', display: 'flex', overflow: 'hidden', borderRadius: 2 }}>
              {/* Conversation List */}
              <Box sx={{ width: 320, borderRight: 1, borderColor: 'divider', bgcolor: 'background.paper' }}>
                <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
                  <Typography variant="h6" fontWeight="600">
                    Cuoc tro chuyen
                  </Typography>
                </Box>
                <Box sx={{ overflow: 'auto', height: 'calc(100% - 60px)' }}>
                  {conversationsLoading ? (
                    <Box display="flex" justifyContent="center" py={4}>
                      <CircularProgress size={24} />
                    </Box>
                  ) : (conversations || []).length === 0 ? (
                    <Typography sx={{ p: 2 }} color="text.secondary" textAlign="center">
                      Chua co cuoc tro chuyen nao
                    </Typography>
                  ) : (
                    (conversations || []).map((conv) => (
                      <Box
                        key={conv.conversationId}
                        onClick={() => setSelectedConversation(conv)}
                        sx={{
                          p: 2,
                          borderBottom: '1px solid',
                          borderColor: 'divider',
                          cursor: 'pointer',
                          bgcolor: selectedConversation?.conversationId === conv.conversationId 
                            ? 'primary.lighter' 
                            : 'transparent',
                          '&:hover': { bgcolor: 'grey.100' },
                        }}
                      >
                        <Box display="flex" alignItems="center" gap={1}>
                          <Avatar sx={{ width: 40, height: 40, bgcolor: 'primary.main' }}>
                            {conv.customerName?.charAt(0) || 'U'}
                          </Avatar>
                          <Box flex={1}>
                            <Box display="flex" justifyContent="space-between" alignItems="center">
                              <Typography fontWeight="600">
                                {conv.customerName || 'Khach hang'}
                              </Typography>
                              {conv.unreadCountCoach > 0 && (
                                <Chip 
                                  label={conv.unreadCountCoach} 
                                  size="small" 
                                  color="error"
                                  sx={{ height: 20, minWidth: 20 }}
                                />
                              )}
                            </Box>
                            <Typography variant="body2" color="text.secondary" noWrap>
                              {conv.lastMessageText || '...'}
                            </Typography>
                          </Box>
                        </Box>
                      </Box>
                    ))
                  )}
                </Box>
              </Box>

              {/* Chat Window */}
              <Box flex={1} bgcolor="background.paper">
                <ChatMessageWindow room={selectedConversation} isCoach={true} />
              </Box>
            </Paper>
          </TabPanel>

          {/* Blogs Tab */}
          <TabPanel value={activeTab} index={2}>
            <Card>
              <CardContent>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                  <Typography variant="h6" fontWeight="600">
                    Bai viet cua toi
                  </Typography>
                  <Button
                    variant="contained"
                    startIcon={<Create />}
                    onClick={handleCreateContent}
                  >
                    Viet bai moi
                  </Button>
                </Box>

                {blogsLoading ? (
                  <Box display="flex" justifyContent="center" py={4}>
                    <CircularProgress size={32} />
                  </Box>
                ) : coachBlogs.length === 0 ? (
                  <Box textAlign="center" py={4}>
                    <Article sx={{ fontSize: 64, color: 'text.disabled', mb: 2 }} />
                    <Typography color="text.secondary" mb={2}>
                      Ban chua co bai viet nao
                    </Typography>
                    <Button
                      variant="outlined"
                      startIcon={<Create />}
                      onClick={handleCreateContent}
                    >
                      Tao bai viet dau tien
                    </Button>
                  </Box>
                ) : (
                  <Grid container spacing={2}>
                    {coachBlogs.map((blog) => (
                      <Grid item xs={12} sm={6} md={4} key={blog.id}>
                        <Card variant="outlined" sx={{ height: '100%' }}>
                          {blog.imageUrl && (
                            <Box
                              component="img"
                              src={blog.imageUrl}
                              alt={blog.title}
                              sx={{
                                width: '100%',
                                height: 160,
                                objectFit: 'cover',
                              }}
                            />
                          )}
                          <CardContent>
                            <Typography variant="h6" fontWeight="600" noWrap mb={1}>
                              {blog.title}
                            </Typography>
                            <Typography
                              variant="body2"
                              color="text.secondary"
                              sx={{
                                display: '-webkit-box',
                                WebkitLineClamp: 2,
                                WebkitBoxOrient: 'vertical',
                                overflow: 'hidden',
                                mb: 2,
                              }}
                            >
                              {blog.content?.replace(/<[^>]*>/g, '').substring(0, 100)}...
                            </Typography>
                            <Typography variant="caption" color="text.disabled" display="block" mb={2}>
                              {blog.createdAt ? new Date(blog.createdAt).toLocaleDateString('vi-VN') : ''}
                            </Typography>
                            <Box display="flex" gap={1}>
                              <Button
                                size="small"
                                variant="outlined"
                                startIcon={<Edit />}
                                onClick={() => navigate(`/blogs/${blog.id}/edit`)}
                              >
                                Sua
                              </Button>
                              <Button
                                size="small"
                                variant="outlined"
                                color="error"
                                startIcon={<Delete />}
                                onClick={() => handleDeleteBlog(blog.id)}
                              >
                                Xoa
                              </Button>
                            </Box>
                          </CardContent>
                        </Card>
                      </Grid>
                    ))}
                  </Grid>
                )}
              </CardContent>
            </Card>
          </TabPanel>
        </Container>
      </Box>
    </Layout>
  );
};

export default CoachDashboard;
