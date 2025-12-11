import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getStoredMessages,
  saveMessages,
  getStoredRooms,
  saveRooms,
  CURRENT_USER_ID,
} from '../../mocks/chatMockData';

/**
 * Hook to fetch messages for a specific chat room
 *
 * @param {string} roomId - The chat room ID
 * @param {Object} options - Query options
 * @returns {Object} React Query result with messages
 */
export function useChatMessages(roomId, options = {}) {
  const { enabled = true } = options;

  return useQuery({
    queryKey: ['chat', 'messages', roomId],
    queryFn: async () => {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 200));

      const messages = getStoredMessages(roomId);

      // Mark messages as read (update unread count)
      const rooms = getStoredRooms();
      const roomIndex = rooms.findIndex(r => r.id === roomId);
      if (roomIndex !== -1) {
        rooms[roomIndex].unreadCount = 0;
        saveRooms(rooms);
      }

      return {
        messages,
        total: messages.length,
      };
    },
    enabled: enabled && !!roomId,
    staleTime: 10 * 1000, // 10 seconds
    refetchInterval: 5 * 1000, // Poll every 5 seconds for new messages
  });
}

/**
 * Hook to send a message
 */
export function useSendMessage() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ roomId, content, type = 'TEXT' }) => {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 300));

      const messages = getStoredMessages(roomId);

      // Create new message
      const newMessage = {
        id: `msg-${Date.now()}`,
        roomId,
        senderId: CURRENT_USER_ID,
        senderName: 'Bạn', // Current user
        senderRole: 'CUSTOMER',
        content,
        type,
        timestamp: new Date().toISOString(),
        status: 'SENT',
      };

      messages.push(newMessage);
      saveMessages(roomId, messages);

      // Update room's last message
      const rooms = getStoredRooms();
      const roomIndex = rooms.findIndex(r => r.id === roomId);
      if (roomIndex !== -1) {
        rooms[roomIndex].lastMessage = {
          id: newMessage.id,
          content: newMessage.content,
          senderId: newMessage.senderId,
          timestamp: newMessage.timestamp,
          type: newMessage.type,
        };
        rooms[roomIndex].updatedAt = newMessage.timestamp;
        saveRooms(rooms);
      }

      // Simulate coach auto-reply after 2 seconds (for demo)
      setTimeout(() => {
        simulateCoachReply(roomId, queryClient);
      }, 2000);

      return newMessage;
    },
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['chat', 'messages', variables.roomId] });
      queryClient.invalidateQueries({ queryKey: ['chat', 'rooms'] });
    },
  });
}

// Simulate coach auto-reply for demo purposes
function simulateCoachReply(roomId, queryClient) {
  const autoReplies = [
    'Cảm ơn bạn đã chia sẻ! Mình sẽ xem xét và phản hồi sớm nhé.',
    'Tuyệt vời! Hãy tiếp tục cố gắng nhé.',
    'Mình hiểu rồi. Bạn có muốn đặt lịch hẹn để thảo luận thêm không?',
    'Đó là một câu hỏi hay! Để mình giải thích cho bạn...',
  ];

  const randomReply = autoReplies[Math.floor(Math.random() * autoReplies.length)];

  const messages = getStoredMessages(roomId);
  const rooms = getStoredRooms();
  const room = rooms.find(r => r.id === roomId);

  if (!room) return;

  const coach = room.participants.find(p => p.role === 'COACH');
  if (!coach) return;

  const coachMessage = {
    id: `msg-${Date.now()}`,
    roomId,
    senderId: coach.id,
    senderName: coach.name,
    senderRole: 'COACH',
    content: randomReply,
    type: 'TEXT',
    timestamp: new Date().toISOString(),
    status: 'DELIVERED',
  };

  messages.push(coachMessage);
  saveMessages(roomId, messages);

  // Update room
  const roomIndex = rooms.findIndex(r => r.id === roomId);
  if (roomIndex !== -1) {
    rooms[roomIndex].lastMessage = {
      id: coachMessage.id,
      content: coachMessage.content,
      senderId: coachMessage.senderId,
      timestamp: coachMessage.timestamp,
      type: coachMessage.type,
    };
    rooms[roomIndex].updatedAt = coachMessage.timestamp;
    saveRooms(rooms);
  }

  // Invalidate queries to trigger refetch
  queryClient.invalidateQueries({ queryKey: ['chat', 'messages', roomId] });
  queryClient.invalidateQueries({ queryKey: ['chat', 'rooms'] });
}

export default useChatMessages;
