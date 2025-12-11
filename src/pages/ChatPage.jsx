import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Paper,
  Grid,
  Avatar,
  Chip,
  useMediaQuery,
  useTheme,
  IconButton,
  Drawer,
  Alert,
  Button,
  CircularProgress,
} from '@mui/material';
import {
  Chat,
  ArrowBack,
  Menu as MenuIcon,
  Upgrade,
  PersonAdd,
} from '@mui/icons-material';
import Layout from '../components/layout/Layout';
import ChatMessageWindow from '../components/chat/ChatMessageWindow';
import { useAppSyncConversations } from '../hooks/chat/useAppSyncConversations';
import { useCreateConversation } from '../hooks/chat/useCreateConversation';
import { useSubscriptionTier } from '../hooks/useSubscriptionTier';
import { UpgradeModal } from '../components/payment/UpgradeModal';
import { CoachSelectionModal } from '../components/coach/CoachSelectionModal';
import { SUBSCRIPTION_TIERS } from '../constants/subscriptionTiers';
import { toast } from 'react-toastify';

/**
 * ChatPage - Main chat interface for VIP users
 *
 * Features:
 * - Room list on left (desktop) or drawer (mobile)
 * - Message window on right
 * - Real-time messaging (mock)
 *
 * Route: /chat
 * Protected: Yes (VIP users only)
 */
function ChatPage() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [upgradeModalOpen, setUpgradeModalOpen] = useState(false);
  const [coachModalOpen, setCoachModalOpen] = useState(false);
  const [selectingCoach, setSelectingCoach] = useState(false);

  const { conversations, loading: loadingConversations } = useAppSyncConversations();
  const { createConversation, loading: creatingConversation } = useCreateConversation();
  const { tier, isTrial, isTrialExpired, canAccessFeature } = useSubscriptionTier();
  
  const unreadTotal = (conversations || []).reduce((sum, c) => {
    return sum + (c.unreadCountCustomer || 0) + (c.unreadCountCoach || 0);
  }, 0);

  // Kiểm tra quyền chat với coach
  const canChatWithCoach = canAccessFeature('CHAT_WITH_COACH');
  const needsUpgrade = !canChatWithCoach || (isTrialExpired && !tier);

  // Handler khi user chọn coach - tạo conversation mới
  const handleSelectCoach = async (coach) => {
    console.log('[ChatPage] Selected coach object:', coach);
    console.log('[ChatPage] coach.id:', coach?.id);
    console.log('[ChatPage] coach.sub:', coach?.sub);
    
    setSelectingCoach(true);
    try {
      // Tạo conversation với coach qua AppSync mutation
      // Pass full coach object to get name saved in conversation
      const coachForConversation = {
        id: coach?.id || coach?.sub,
        name: coach?.name || coach?.fullName || coach?.email || 'Coach',
        email: coach?.email,
      };
      console.log('[ChatPage] Using coach:', coachForConversation);
      
      const newConversation = await createConversation(coachForConversation);
      
      if (newConversation) {
        toast.success(`Da ket noi voi Coach ${coach.name || coach.email}!`);
        // Auto-select conversation mới tạo
        setSelectedRoom(newConversation);
      }
      
      setCoachModalOpen(false);
    } catch (error) {
      console.error('Error creating conversation with coach:', error);
      toast.error('Khong the ket noi voi Coach. Vui long thu lai.');
    } finally {
      setSelectingCoach(false);
    }
  };

  const handleSelectRoom = (room) => {
    setSelectedRoom(room);
    if (isMobile) {
      setMobileDrawerOpen(false);
    }
  };

  const handleBackToList = () => {
    setSelectedRoom(null);
  };

  // Room list component
  const RoomListContent = (
    <Box height="100%" display="flex" flexDirection="column">
      {/* Header */}
      <Box
        sx={{
          p: 2,
          bgcolor: 'grey.100',
          borderBottom: 1,
          borderColor: 'divider',
        }}
      >
        <Box display="flex" alignItems="center" gap={1}>
          <Chat color="primary" />
          <Typography variant="h6" fontWeight="600">
            Tin nhắn
          </Typography>
          {unreadTotal > 0 && (
            <Chip
              label={unreadTotal}
              color="error"
              size="small"
              sx={{ height: 20, minWidth: 20 }}
            />
          )}
        </Box>
      </Box>

      {/* Room list */}
      <Box flex={1} overflow="auto">
        {/* Conversation list */}
        <Box sx={{ overflow: 'auto', height: '100%' }}>
          {loadingConversations ? (
            <Box sx={{ p: 2, display: 'flex', justifyContent: 'center' }}>
              <CircularProgress size={24} />
            </Box>
          ) : (conversations || []).length === 0 ? (
            <Box sx={{ p: 3, textAlign: 'center' }}>
              <PersonAdd sx={{ fontSize: 48, color: 'text.secondary', mb: 2 }} />
              <Typography color="text.secondary" gutterBottom>
                Chua co hoi thoai nao
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Chon mot Coach de bat dau tro chuyen
              </Typography>
              <Button
                variant="contained"
                startIcon={selectingCoach || creatingConversation ? null : <PersonAdd />}
                onClick={() => setCoachModalOpen(true)}
                disabled={selectingCoach || creatingConversation}
              >
                {selectingCoach || creatingConversation ? (
                  <>
                    <CircularProgress size={20} sx={{ mr: 1 }} />
                    Dang xu ly...
                  </>
                ) : 'Chon Coach'}
              </Button>
            </Box>
          ) : (
            (conversations || []).map((c) => (
              <Box
                key={c.conversationId}
                onClick={() => handleSelectRoom(c)}
                sx={{
                  p: 2,
                  borderBottom: '1px solid',
                  borderColor: 'divider',
                  bgcolor: selectedRoom?.conversationId === c.conversationId ? 'primary.lighter' : 'transparent',
                  cursor: 'pointer',
                }}
              >
                <Typography fontWeight={600}>
                  {c.coachName || c.customerName || 'Cuộc trò chuyện'}
                </Typography>
                <Typography variant="body2" color="text.secondary" noWrap>
                  {c.lastMessageText || '...'}
                </Typography>
              </Box>
            ))
          )}
        </Box>
      </Box>
    </Box>
  );

  return (
    <Layout>
      <Box
        sx={{
          minHeight: { xs: 'calc(100vh - 128px)', md: 'calc(100vh - 160px)' },
          bgcolor: 'grey.100',
          py: { xs: 0, md: 3 },
        }}
      >
        <Container maxWidth="xl" sx={{ height: '100%', px: { xs: 0, md: 3 } }}>
          {/* Banner khi đang trial hoặc cần nâng cấp */}
          {isTrial && !isTrialExpired && (
            <Alert 
              severity="info" 
              sx={{ mb: 2 }}
              action={
                <Button
                  color="inherit"
                  size="small"
                  onClick={() => setUpgradeModalOpen(true)}
                  startIcon={<Upgrade />}
                >
                  Nâng cấp
                </Button>
              }
            >
              Bạn đang dùng Trial 3 dịch vụ. Để mở khóa chat coach, nâng cấp tier.
            </Alert>
          )}

          {needsUpgrade && (
            <Alert 
              severity="warning" 
              sx={{ mb: 2 }}
              action={
                <Button
                  color="inherit"
                  size="small"
                  onClick={() => setUpgradeModalOpen(true)}
                  startIcon={<Upgrade />}
                >
                  Nâng cấp ngay
                </Button>
              }
            >
              Bạn cần nâng cấp tier để sử dụng tính năng chat với coach. Tier mở khóa tính năng (chat coach, cộng đồng, ...).
            </Alert>
          )}

          <Paper
            elevation={0}
            sx={{
              height: { xs: 'calc(100vh - 128px)', md: '75vh' },
              minHeight: 400,
              display: 'flex',
              overflow: 'hidden',
              borderRadius: { xs: 0, md: 2 },
              border: { xs: 'none', md: 1 },
              borderColor: 'divider',
              opacity: needsUpgrade ? 0.6 : 1,
              pointerEvents: needsUpgrade ? 'none' : 'auto',
            }}
          >
            {/* Desktop Layout */}
            {!isMobile && (
              <>
                {/* Room List - Left Panel */}
                <Box
                  sx={{
                    width: 320,
                    borderRight: 1,
                    borderColor: 'divider',
                    bgcolor: 'background.paper',
                  }}
                >
                  {RoomListContent}
                </Box>

                {/* Chat Window - Right Panel */}
                <Box flex={1} bgcolor="background.paper">
                  <ChatMessageWindow 
                    room={selectedRoom} 
                    onUpgrade={() => setUpgradeModalOpen(true)}
                  />
                </Box>
              </>
            )}

            {/* Mobile Layout */}
            {isMobile && (
              <>
                {/* Mobile Drawer for Room List */}
                <Drawer
                  anchor="left"
                  open={mobileDrawerOpen}
                  onClose={() => setMobileDrawerOpen(false)}
                  PaperProps={{
                    sx: { width: '80%', maxWidth: 320 },
                  }}
                >
                  {RoomListContent}
                </Drawer>

                {/* Mobile Chat View */}
                <Box flex={1} display="flex" flexDirection="column">
                  {selectedRoom ? (
                    <>
                      {/* Back button header */}
                      <Box
                        sx={{
                          p: 1,
                          bgcolor: 'primary.main',
                          color: 'white',
                          display: 'flex',
                          alignItems: 'center',
                        }}
                      >
                        <IconButton
                          color="inherit"
                          onClick={handleBackToList}
                          sx={{ mr: 1 }}
                        >
                          <ArrowBack />
                        </IconButton>
                        <Avatar
                          sx={{
                            width: 36,
                            height: 36,
                            bgcolor: 'white',
                            color: 'primary.main',
                            mr: 1,
                          }}
                        >
                          {selectedRoom.otherParticipant?.name?.charAt(0)}
                        </Avatar>
                        <Box>
                          <Typography variant="subtitle1" fontWeight="500">
                            {selectedRoom.otherParticipant?.name}
                          </Typography>
                        </Box>
                      </Box>
                      <Box flex={1}>
                        <ChatMessageWindow 
                          room={selectedRoom} 
                          onUpgrade={() => setUpgradeModalOpen(true)}
                        />
                      </Box>
                    </>
                  ) : (
                    <>
                      {/* Show room list on mobile when no room selected */}
                      <Box
                        sx={{
                          p: 2,
                          bgcolor: 'grey.100',
                          borderBottom: 1,
                          borderColor: 'divider',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 1,
                        }}
                      >
                        <Chat color="primary" />
                        <Typography variant="h6" fontWeight="600">
                          Tin nhắn
                        </Typography>
                        {unreadTotal > 0 && (
                          <Chip
                            label={unreadTotal}
                            color="error"
                            size="small"
                          />
                        )}
                      </Box>
                      <Box flex={1} overflow="auto" bgcolor="background.paper">
                        {RoomListContent}
                      </Box>
                    </>
                  )}
                </Box>
              </>
            )}
          </Paper>

          {/* Upgrade Modal */}
          <UpgradeModal
            open={upgradeModalOpen}
            onClose={() => setUpgradeModalOpen(false)}
          />

          {/* Coach Selection Modal */}
          <CoachSelectionModal
            open={coachModalOpen}
            onClose={() => setCoachModalOpen(false)}
            onSelect={handleSelectCoach}
          />
        </Container>
      </Box>
    </Layout>
  );
}

export default ChatPage;
