/**
 * Mock Data for Chat Feature
 *
 * This file contains mock data for frontend development.
 * Replace with real API/WebSocket when backend is ready.
 */

// Current user ID (simulating logged in user)
export const CURRENT_USER_ID = 'user-vip-001';

// Mock chat rooms
export const MOCK_CHAT_ROOMS = [
  {
    id: 'room-001',
    participants: [
      {
        id: 'user-vip-001',
        name: 'Nguyễn Văn An',
        role: 'CUSTOMER',
        avatarUrl: null,
      },
      {
        id: 'coach-001',
        name: 'Lê Tôn Anh Tuấn',
        role: 'COACH',
        avatarUrl: null,
        specialization: 'Tâm lý học hành vi',
      },
    ],
    lastMessage: {
      id: 'msg-010',
      content: 'Cảm ơn Coach, em sẽ thử áp dụng ngay!',
      senderId: 'user-vip-001',
      timestamp: '2025-12-09T10:30:00Z',
      type: 'TEXT',
    },
    unreadCount: 0,
    createdAt: '2025-11-15T08:00:00Z',
    updatedAt: '2025-12-09T10:30:00Z',
  },
  {
    id: 'room-002',
    participants: [
      {
        id: 'user-vip-002',
        name: 'Trần Thị Bình',
        role: 'CUSTOMER',
        avatarUrl: null,
      },
      {
        id: 'coach-002',
        name: 'Lê Hoàng Nam',
        role: 'COACH',
        avatarUrl: null,
        specialization: 'Dinh dưỡng & Sức khỏe',
      },
    ],
    lastMessage: {
      id: 'msg-020',
      content: 'Hẹn gặp bạn trong buổi tư vấn ngày mai nhé!',
      senderId: 'coach-002',
      timestamp: '2025-12-09T09:00:00Z',
      type: 'TEXT',
    },
    unreadCount: 2,
    createdAt: '2025-11-20T10:00:00Z',
    updatedAt: '2025-12-09T09:00:00Z',
  },
];

// Mock messages for room-001
export const MOCK_MESSAGES = {
  'room-001': [
    {
      id: 'msg-001',
      roomId: 'room-001',
      senderId: 'coach-001',
      senderName: 'Trần Minh Tuấn',
      senderRole: 'COACH',
      content: 'Chào An! Mình là Coach Tuấn. Rất vui được hỗ trợ bạn trong hành trình cai thuốc.',
      type: 'TEXT',
      timestamp: '2025-12-08T08:00:00Z',
      status: 'READ',
    },
    {
      id: 'msg-002',
      roomId: 'room-001',
      senderId: 'user-vip-001',
      senderName: 'Nguyễn Văn An',
      senderRole: 'CUSTOMER',
      content: 'Chào Coach! Em rất vui được gặp anh. Em đang ở ngày thứ 15 rồi ạ.',
      type: 'TEXT',
      timestamp: '2025-12-08T08:05:00Z',
      status: 'READ',
    },
    {
      id: 'msg-003',
      roomId: 'room-001',
      senderId: 'coach-001',
      senderName: 'Trần Minh Tuấn',
      senderRole: 'COACH',
      content: 'Tuyệt vời! 15 ngày là một cột mốc quan trọng. Bạn cảm thấy thế nào?',
      type: 'TEXT',
      timestamp: '2025-12-08T08:10:00Z',
      status: 'READ',
    },
    {
      id: 'msg-004',
      roomId: 'room-001',
      senderId: 'user-vip-001',
      senderName: 'Nguyễn Văn An',
      senderRole: 'CUSTOMER',
      content: 'Đa phần em thấy ổn, nhưng có lúc stress công việc thì cơn thèm lại xuất hiện ạ.',
      type: 'TEXT',
      timestamp: '2025-12-08T08:15:00Z',
      status: 'READ',
    },
    {
      id: 'msg-005',
      roomId: 'room-001',
      senderId: 'coach-001',
      senderName: 'Trần Minh Tuấn',
      senderRole: 'COACH',
      content: 'Điều đó hoàn toàn bình thường. Stress là một trong những trigger phổ biến nhất. Để mình gửi cho bạn một số kỹ thuật nhé.',
      type: 'TEXT',
      timestamp: '2025-12-08T08:20:00Z',
      status: 'READ',
    },
    {
      id: 'msg-006',
      roomId: 'room-001',
      senderId: 'coach-001',
      senderName: 'Trần Minh Tuấn',
      senderRole: 'COACH',
      content: '📋 **Kỹ thuật 4-7-8 Breathing:**\n\n1. Hít vào trong 4 giây\n2. Giữ hơi trong 7 giây\n3. Thở ra từ từ trong 8 giây\n\nLặp lại 3-4 lần khi cảm thấy thèm thuốc.',
      type: 'TEXT',
      timestamp: '2025-12-08T08:22:00Z',
      status: 'READ',
    },
    {
      id: 'msg-007',
      roomId: 'room-001',
      senderId: 'user-vip-001',
      senderName: 'Nguyễn Văn An',
      senderRole: 'CUSTOMER',
      content: 'Cảm ơn Coach! Em sẽ thử ngay.',
      type: 'TEXT',
      timestamp: '2025-12-08T08:25:00Z',
      status: 'READ',
    },
    {
      id: 'msg-008',
      roomId: 'room-001',
      senderId: 'coach-001',
      senderName: 'Trần Minh Tuấn',
      senderRole: 'COACH',
      content: 'Nhớ ghi lại kết quả vào nhật ký nhé. Nếu có gì cần hỗ trợ, cứ nhắn cho mình bất cứ lúc nào!',
      type: 'TEXT',
      timestamp: '2025-12-08T08:30:00Z',
      status: 'READ',
    },
    {
      id: 'msg-009',
      roomId: 'room-001',
      senderId: 'coach-001',
      senderName: 'Trần Minh Tuấn',
      senderRole: 'COACH',
      content: 'Chào An! Hôm nay bạn thấy thế nào? Kỹ thuật thở có giúp được không?',
      type: 'TEXT',
      timestamp: '2025-12-09T09:00:00Z',
      status: 'READ',
    },
    {
      id: 'msg-010',
      roomId: 'room-001',
      senderId: 'user-vip-001',
      senderName: 'Nguyễn Văn An',
      senderRole: 'CUSTOMER',
      content: 'Cảm ơn Coach, em sẽ thử áp dụng ngay!',
      type: 'TEXT',
      timestamp: '2025-12-09T10:30:00Z',
      status: 'SENT',
    },
  ],
  'room-002': [
    {
      id: 'msg-011',
      roomId: 'room-002',
      senderId: 'coach-002',
      senderName: 'Lê Hoàng Nam',
      senderRole: 'COACH',
      content: 'Chào Bình! Chúc mừng bạn đã hoàn thành 30 ngày không hút thuốc!',
      type: 'TEXT',
      timestamp: '2025-12-09T08:00:00Z',
      status: 'READ',
    },
    {
      id: 'msg-012',
      roomId: 'room-002',
      senderId: 'coach-002',
      senderName: 'Lê Hoàng Nam',
      senderRole: 'COACH',
      content: 'Hẹn gặp bạn trong buổi tư vấn ngày mai nhé!',
      type: 'TEXT',
      timestamp: '2025-12-09T09:00:00Z',
      status: 'DELIVERED',
    },
  ],
};

// Message types
export const MESSAGE_TYPES = {
  TEXT: 'TEXT',
  IMAGE: 'IMAGE',
  FILE: 'FILE',
  VOICE: 'VOICE',
  SYSTEM: 'SYSTEM',
};

// Message statuses
export const MESSAGE_STATUSES = {
  SENDING: 'SENDING',
  SENT: 'SENT',
  DELIVERED: 'DELIVERED',
  READ: 'READ',
  FAILED: 'FAILED',
};

// Local storage keys
const ROOMS_STORAGE_KEY = 'chat_mock_rooms';
const MESSAGES_STORAGE_KEY = 'chat_mock_messages';

// Get rooms from storage or use default
export function getStoredRooms() {
  try {
    const stored = localStorage.getItem(ROOMS_STORAGE_KEY);
    return stored ? JSON.parse(stored) : MOCK_CHAT_ROOMS;
  } catch {
    return MOCK_CHAT_ROOMS;
  }
}

// Save rooms to storage
export function saveRooms(rooms) {
  localStorage.setItem(ROOMS_STORAGE_KEY, JSON.stringify(rooms));
}

// Get messages from storage or use default
export function getStoredMessages(roomId) {
  try {
    const stored = localStorage.getItem(MESSAGES_STORAGE_KEY);
    const allMessages = stored ? JSON.parse(stored) : MOCK_MESSAGES;
    return allMessages[roomId] || [];
  } catch {
    return MOCK_MESSAGES[roomId] || [];
  }
}

// Save messages to storage
export function saveMessages(roomId, messages) {
  try {
    const stored = localStorage.getItem(MESSAGES_STORAGE_KEY);
    const allMessages = stored ? JSON.parse(stored) : MOCK_MESSAGES;
    allMessages[roomId] = messages;
    localStorage.setItem(MESSAGES_STORAGE_KEY, JSON.stringify(allMessages));
  } catch (e) {
    console.error('Failed to save messages:', e);
  }
}

// Helper: Get other participant in a room (not the current user)
export function getOtherParticipant(room, currentUserId = CURRENT_USER_ID) {
  return room.participants.find(p => p.id !== currentUserId);
}

// Helper: Format timestamp for display
export function formatMessageTime(timestamp) {
  const date = new Date(timestamp);
  const now = new Date();
  const diffDays = Math.floor((now - date) / (1000 * 60 * 60 * 24));

  if (diffDays === 0) {
    return date.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
  } else if (diffDays === 1) {
    return 'Hôm qua';
  } else if (diffDays < 7) {
    return date.toLocaleDateString('vi-VN', { weekday: 'short' });
  } else {
    return date.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' });
  }
}

// Helper: Check if message is from current user
export function isOwnMessage(message, currentUserId = CURRENT_USER_ID) {
  return message.senderId === currentUserId;
}
