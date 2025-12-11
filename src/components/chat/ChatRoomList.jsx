import React from 'react';
import {
  Box,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Avatar,
  Typography,
  Badge,
  Chip,
  CircularProgress,
  Alert,
  Divider,
} from '@mui/material';
import { Person, Schedule } from '@mui/icons-material';
import { useChatRooms } from '../../hooks/chat/useChatRooms';
import { formatMessageTime } from '../../mocks/chatMockData';

/**
 * ChatRoomList - List of chat rooms for the current user
 *
 * @param {Object} props
 * @param {string} props.selectedRoomId - Currently selected room ID
 * @param {Function} props.onSelectRoom - Callback when a room is selected
 */
function ChatRoomList({ selectedRoomId, onSelectRoom }) {
  const { data, isLoading, error } = useChatRooms();

  const rooms = data?.rooms || [];

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" height={200}>
        <CircularProgress size={32} />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ m: 2 }}>
        Không thể tải danh sách chat
      </Alert>
    );
  }

  if (rooms.length === 0) {
    return (
      <Box textAlign="center" py={4} px={2}>
        <Person sx={{ fontSize: 48, color: 'text.disabled', mb: 1 }} />
        <Typography color="text.secondary">
          Chưa có cuộc trò chuyện nào
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Liên hệ với Coach để bắt đầu chat
        </Typography>
      </Box>
    );
  }

  return (
    <List disablePadding>
      {rooms.map((room, index) => {
        const other = room.otherParticipant;
        const isSelected = room.id === selectedRoomId;
        const hasUnread = room.unreadCount > 0;

        return (
          <React.Fragment key={room.id}>
            <ListItem
              button
              selected={isSelected}
              onClick={() => onSelectRoom?.(room)}
              sx={{
                py: 1.5,
                px: 2,
                bgcolor: isSelected ? 'primary.lighter' : 'transparent',
                borderLeft: isSelected ? 3 : 0,
                borderColor: 'primary.main',
                '&:hover': {
                  bgcolor: isSelected ? 'primary.lighter' : 'grey.50',
                },
              }}
            >
              <ListItemAvatar>
                <Badge
                  badgeContent={room.unreadCount}
                  color="error"
                  invisible={!hasUnread}
                >
                  <Avatar
                    src={other?.avatarUrl}
                    sx={{
                      bgcolor: other?.role === 'COACH' ? 'primary.main' : 'grey.400',
                    }}
                  >
                    {other?.name?.charAt(0) || <Person />}
                  </Avatar>
                </Badge>
              </ListItemAvatar>

              <ListItemText
                primary={
                  <Box display="flex" alignItems="center" justifyContent="space-between">
                    <Box display="flex" alignItems="center" gap={1}>
                      <Typography
                        variant="subtitle2"
                        fontWeight={hasUnread ? 700 : 500}
                        noWrap
                      >
                        {other?.name || 'Unknown'}
                      </Typography>
                      {other?.role === 'COACH' && (
                        <Chip
                          label="Coach"
                          size="small"
                          color="primary"
                          sx={{ height: 18, fontSize: 10 }}
                        />
                      )}
                    </Box>
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={{ flexShrink: 0 }}
                    >
                      {room.lastMessage?.timestamp
                        ? formatMessageTime(room.lastMessage.timestamp)
                        : ''}
                    </Typography>
                  </Box>
                }
                secondary={
                  <Typography
                    variant="body2"
                    color={hasUnread ? 'text.primary' : 'text.secondary'}
                    fontWeight={hasUnread ? 600 : 400}
                    noWrap
                    sx={{ maxWidth: '200px' }}
                  >
                    {room.lastMessage?.content || 'Chưa có tin nhắn'}
                  </Typography>
                }
              />
            </ListItem>
            {index < rooms.length - 1 && <Divider component="li" />}
          </React.Fragment>
        );
      })}
    </List>
  );
}

export default ChatRoomList;
