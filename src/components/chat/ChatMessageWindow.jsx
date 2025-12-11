import React, { useState, useRef, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  TextField,
  IconButton,
  Avatar,
  CircularProgress,
  Alert,
  Divider,
  Chip,
  Button,
} from '@mui/material';
import {
  Send,
  AttachFile,
  Person,
  Check,
  DoneAll,
  Upgrade,
} from '@mui/icons-material';
import { useAppSyncMessages } from '../../hooks/chat/useAppSyncMessages';
import { useAuth } from '../../contexts/AuthContext';
import { useSubscriptionTier } from '../../hooks/useSubscriptionTier';
import { format } from 'date-fns';
import { vi } from 'date-fns/locale';

/**
 * ChatMessageWindow - Message display and input for a chat room
 *
 * @param {Object} props
 * @param {Object} props.room - Chat room object
 */
function ChatMessageWindow({ room, onUpgrade }) {
  const [messageText, setMessageText] = useState('');
  const messagesEndRef = useRef(null);
  const { user } = useAuth();
  const { canAccessFeature, isTrial, isTrialExpired, tier } = useSubscriptionTier();

  const {
    messages,
    loading,
    error,
    sending,
    sendMessage,
  } = useAppSyncMessages(room?.conversationId);

  // Kiem tra user la coach hay customer
  const userGroups = user?.groups || user?.['cognito:groups'] || [];
  const isCoach = userGroups.includes('coach') || room?.coachId === user?.sub;
  
  // Coach luon duoc chat, customer can check tier
  const otherName = isCoach 
    ? (room?.customerName || 'Khach hang') 
    : (room?.coachName || 'Coach');
  
  // Chi check tier cho customer, coach luon duoc phep chat
  const canChat = isCoach || canAccessFeature('CHAT_WITH_COACH');
  const needsUpgrade = !isCoach && (!canChat || (isTrialExpired && !tier));

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSend = async () => {
    if (!messageText.trim() || sending) return;
    try {
      await sendMessage(messageText.trim());
      setMessageText('');
    } catch (err) {
      console.error('Failed to send message:', err);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // No room selected
  if (!room) {
    return (
      <Box
        display="flex"
        flexDirection="column"
        alignItems="center"
        justifyContent="center"
        height="100%"
        bgcolor="grey.50"
      >
        <Person sx={{ fontSize: 64, color: 'text.disabled', mb: 2 }} />
        <Typography variant="h6" color="text.secondary">
          Chọn một cuộc trò chuyện
        </Typography>
        <Typography variant="body2" color="text.secondary">
          để bắt đầu nhắn tin với Coach
        </Typography>
      </Box>
    );
  }

  return (
    <Box display="flex" flexDirection="column" height="100%">
      {/* Chat Header */}
      <Box
        sx={{
          p: 2,
          bgcolor: 'primary.main',
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          gap: 2,
        }}
      >
        <Avatar sx={{ bgcolor: 'white', color: 'primary.main' }}>
          <Person />
        </Avatar>
        <Box flex={1}>
          <Box display="flex" alignItems="center" gap={1}>
            <Typography variant="h6">{otherName}</Typography>
            {room?.coachId && (
              <Chip
                label="Coach"
                size="small"
                sx={{
                  bgcolor: 'rgba(255,255,255,0.2)',
                  color: 'white',
                  height: 20,
                  fontSize: 11,
                }}
              />
            )}
          </Box>
        </Box>
      </Box>

      <Divider />

      {/* Upgrade Banner nếu cần */}
      {needsUpgrade && (
        <Alert 
          severity="warning" 
          sx={{ m: 2, mb: 0 }}
          action={
            onUpgrade && (
              <Button
                color="inherit"
                size="small"
                onClick={onUpgrade}
                startIcon={<Upgrade />}
              >
                Nâng cấp
              </Button>
            )
          }
        >
          {isTrial && !isTrialExpired 
            ? 'Bạn đang dùng Trial 3 dịch vụ. Để mở khóa chat coach, nâng cấp tier.'
            : 'Bạn cần nâng cấp tier để sử dụng tính năng chat với coach. Tier mở khóa tính năng (chat coach, cộng đồng, ...).'}
        </Alert>
      )}

      {/* Messages Area */}
      <Box
        sx={{
          flexGrow: 1,
          p: 2,
          overflowY: 'auto',
          bgcolor: 'grey.50',
        }}
      >
        {loading && (
          <Box display="flex" justifyContent="center" py={4}>
            <CircularProgress />
          </Box>
        )}

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            Không thể tải tin nhắn
          </Alert>
        )}

        {!loading && !error && messages.length === 0 && (
          <Box textAlign="center" py={4}>
            <Typography color="text.secondary">
              Chưa có tin nhắn. Hãy bắt đầu cuộc trò chuyện!
            </Typography>
          </Box>
        )}

        {/* Message bubbles */}
        {messages.map((msg, index) => {
          const isOwn = msg.senderId === user?.sub;
          const showAvatar = !isOwn && (
            index === 0 || messages[index - 1]?.senderId !== msg.senderId
          );
          const showTime = index === messages.length - 1 ||
            messages[index + 1]?.senderId !== msg.senderId;

          return (
            <Box
              key={msg.messageId || msg.id}
              sx={{
                display: 'flex',
                flexDirection: isOwn ? 'row-reverse' : 'row',
                alignItems: 'flex-end',
                mb: showTime ? 2 : 0.5,
                gap: 1,
              }}
            >
              {/* Avatar for other user */}
              {!isOwn && (
                <Box sx={{ width: 32, flexShrink: 0 }}>
                  {showAvatar && (
                    <Avatar
                      sx={{
                        width: 32,
                        height: 32,
                        bgcolor: 'primary.main',
                        fontSize: 14,
                      }}
                    >
                      {msg.senderName?.charAt(0)}
                    </Avatar>
                  )}
                </Box>
              )}

              {/* Message bubble */}
              <Box
                sx={{
                  maxWidth: '70%',
                  px: 2,
                  py: 1,
                  borderRadius: 2,
                  borderTopLeftRadius: isOwn ? 16 : 4,
                  borderTopRightRadius: isOwn ? 4 : 16,
                  bgcolor: isOwn ? 'primary.main' : 'white',
                  color: isOwn ? 'white' : 'text.primary',
                  boxShadow: 1,
                }}
              >
                {/* Sender name for other user */}
                {!isOwn && showAvatar && (
                  <Typography
                    variant="caption"
                    color="primary"
                    fontWeight="600"
                    display="block"
                    mb={0.5}
                  >
                    {msg.senderName}
                  </Typography>
                )}

                {/* Message content */}
                <Typography
                  variant="body2"
                  sx={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}
                >
                  {msg.text || msg.content}
                </Typography>

                {/* Time and status */}
                {showTime && (
                  <Box
                    display="flex"
                    alignItems="center"
                    justifyContent="flex-end"
                    gap={0.5}
                    mt={0.5}
                  >
                    <Typography
                      variant="caption"
                      sx={{ opacity: 0.7, fontSize: 10 }}
                    >
                      {msg.timestamp
                        ? format(new Date(msg.timestamp), 'HH:mm', { locale: vi })
                        : ''}
                    </Typography>
                    {isOwn && <Check sx={{ fontSize: 14, opacity: 0.7 }} />}
                  </Box>
                )}
              </Box>
            </Box>
          );
        })}

        <div ref={messagesEndRef} />
      </Box>

      <Divider />

      {/* Message Input */}
      <Box sx={{ p: 2, bgcolor: 'background.paper' }}>
        {needsUpgrade ? (
          <Box textAlign="center" py={2}>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Tính năng chat đã bị khóa. Vui lòng nâng cấp tier để tiếp tục.
            </Typography>
            {onUpgrade && (
              <Button
                variant="contained"
                color="primary"
                startIcon={<Upgrade />}
                onClick={onUpgrade}
                sx={{ mt: 1 }}
              >
                Nâng cấp ngay
              </Button>
            )}
          </Box>
        ) : (
          <Box display="flex" gap={1} alignItems="flex-end">
            <IconButton size="small" color="primary" disabled>
              <AttachFile />
            </IconButton>

            <TextField
              fullWidth
              multiline
              maxRows={4}
              placeholder="Nhập tin nhắn..."
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={sending || !canChat}
              size="small"
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 3,
                },
              }}
            />

            <IconButton
              color="primary"
              onClick={handleSend}
              disabled={!messageText.trim() || sending || !canChat}
            >
              {sending ? (
                <CircularProgress size={24} />
              ) : (
                <Send />
              )}
            </IconButton>
          </Box>
        )}

        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ mt: 0.5, display: 'block', textAlign: 'center' }}
        >
          Enter để gửi • Shift+Enter để xuống dòng
        </Typography>
      </Box>
    </Box>
  );
}

export default ChatMessageWindow;
