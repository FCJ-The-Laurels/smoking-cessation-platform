import React, { useState, useEffect, useRef } from 'react';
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
} from '@mui/material';
import {
  Send as SendIcon,
  AttachFile as AttachFileIcon,
  Person as PersonIcon,
} from '@mui/icons-material';
import { useChatMessages } from '../../hooks/useChatRooms';
import { useAuth } from '../../contexts/AuthContext';
import { format } from 'date-fns';
import { vi } from 'date-fns/locale';

/**
 * Chat Window Component
 * Basic chat interface for user-coach messaging
 * BR-016: Real-time chat with coach
 * BR-027: Support TEXT, IMAGE, VOICE, FILE messages
 *
 * Note: This is a simplified version. Full WebSocket/AppSync
 * integration should be added for real-time messaging.
 *
 * @param {object} props
 * @param {string} props.roomId - Chat room ID
 * @param {object} props.coach - Coach information
 */
export const ChatWindow = ({ roomId, coach }) => {
  const { user } = useAuth();
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const messagesEndRef = useRef(null);

  // Fetch messages (polling every 5 seconds for now)
  // TODO: Replace with WebSocket/AppSync subscription
  const {
    data: messagesData,
    isLoading,
    error,
    refetch,
  } = useChatMessages(roomId, 0, 50, !!roomId);

  const messages = messagesData?.content || [];

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Poll for new messages (temporary until WebSocket is implemented)
  useEffect(() => {
    if (!roomId) return;

    const interval = setInterval(() => {
      refetch();
    }, 5000); // Poll every 5 seconds

    return () => clearInterval(interval);
  }, [roomId, refetch]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async () => {
    if (!message.trim() || sending) return;

    setSending(true);

    try {
      // TODO: Implement real message sending via WebSocket/AppSync
      // For now, this is a placeholder
      console.log('Sending message:', {
        roomId,
        content: message,
        senderId: user?.id,
        type: 'TEXT',
      });

      // Simulate sending
      await new Promise((resolve) => setTimeout(resolve, 500));

      setMessage('');
      refetch(); // Refetch to show new message
    } catch (error) {
      console.error('Failed to send message:', error);
    } finally {
      setSending(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (!roomId) {
    return (
      <Box sx={{ p: 4, textAlign: 'center' }}>
        <Typography color="text.secondary">Chọn một cuộc trò chuyện để bắt đầu</Typography>
      </Box>
    );
  }

  return (
    <Paper
      elevation={3}
      sx={{
        height: '600px',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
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
        <Avatar src={coach?.avatarUrl} sx={{ bgcolor: 'white', color: 'primary.main' }}>
          <PersonIcon />
        </Avatar>
        <Box>
          <Typography variant="h6">{coach?.name || 'Coach'}</Typography>
          {coach?.specialization && (
            <Typography variant="caption">{coach.specialization}</Typography>
          )}
        </Box>
      </Box>

      <Divider />

      {/* Messages Area */}
      <Box
        sx={{
          flexGrow: 1,
          p: 2,
          overflowY: 'auto',
          bgcolor: 'grey.50',
        }}
      >
        {isLoading && (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
            <CircularProgress />
          </Box>
        )}

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            Không thể tải tin nhắn. Vui lòng thử lại sau.
          </Alert>
        )}

        {!isLoading && !error && messages.length === 0 && (
          <Box sx={{ textAlign: 'center', py: 4 }}>
            <Typography color="text.secondary">
              Chưa có tin nhắn nào. Hãy bắt đầu cuộc trò chuyện!
            </Typography>
          </Box>
        )}

        {/* Message List */}
        {messages.map((msg) => {
          const isMe = msg.senderId === user?.id;
          const messageTime = msg.timestamp ? format(new Date(msg.timestamp), 'HH:mm', { locale: vi }) : '';

          return (
            <Box
              key={msg.id}
              sx={{
                display: 'flex',
                justifyContent: isMe ? 'flex-end' : 'flex-start',
                mb: 2,
              }}
            >
              <Box
                sx={{
                  maxWidth: '70%',
                  p: 1.5,
                  borderRadius: 2,
                  bgcolor: isMe ? 'primary.main' : 'white',
                  color: isMe ? 'white' : 'text.primary',
                  boxShadow: 1,
                }}
              >
                <Typography variant="body1" sx={{ wordBreak: 'break-word' }}>
                  {msg.content}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    display: 'block',
                    mt: 0.5,
                    opacity: 0.7,
                    textAlign: 'right',
                  }}
                >
                  {messageTime}
                </Typography>
              </Box>
            </Box>
          );
        })}

        <div ref={messagesEndRef} />
      </Box>

      <Divider />

      {/* Message Input */}
      <Box sx={{ p: 2, bgcolor: 'background.paper' }}>
        <Box sx={{ display: 'flex', gap: 1, alignItems: 'flex-end' }}>
          <IconButton size="small" color="primary">
            <AttachFileIcon />
          </IconButton>

          <TextField
            fullWidth
            multiline
            maxRows={3}
            placeholder="Nhập tin nhắn..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            disabled={sending}
            size="small"
          />

          <IconButton
            color="primary"
            onClick={handleSendMessage}
            disabled={!message.trim() || sending}
          >
            {sending ? <CircularProgress size={24} /> : <SendIcon />}
          </IconButton>
        </Box>

        <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
          Nhấn Enter để gửi, Shift+Enter để xuống dòng
        </Typography>
      </Box>
    </Paper>
  );
};
