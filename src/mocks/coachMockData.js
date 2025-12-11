/**
 * Mock Data for Coach Dashboard
 *
 * This file contains mock data for frontend development.
 * Replace with real API calls when backend is ready.
 */

// Mock assigned users for a coach
export const MOCK_ASSIGNED_USERS = [
  {
    id: 'user-001',
    fullName: 'Nguyễn Văn An',
    email: 'nguyenvanan@email.com',
    avatarUrl: null,
    phone: '0901234567',
    joinedAt: '2025-11-01T08:00:00Z',
    programStatus: 'ACTIVE',
    currentDay: 15,
    totalDays: 30,
    progressPercent: 50,
    currentStreak: 10,
    planTemplateName: 'Lộ trình 30 ngày cơ bản',
  },
  {
    id: 'user-002',
    fullName: 'Trần Thị Bình',
    email: 'tranthibinh@email.com',
    avatarUrl: null,
    phone: '0912345678',
    joinedAt: '2025-11-15T10:30:00Z',
    programStatus: 'ACTIVE',
    currentDay: 8,
    totalDays: 21,
    progressPercent: 38,
    currentStreak: 8,
    planTemplateName: 'Lộ trình 21 ngày nhanh',
  },
  {
    id: 'user-003',
    fullName: 'Lê Hoàng Cường',
    email: 'lehoangcuong@email.com',
    avatarUrl: null,
    phone: '0923456789',
    joinedAt: '2025-10-20T14:00:00Z',
    programStatus: 'PAUSED',
    currentDay: 22,
    totalDays: 30,
    progressPercent: 73,
    currentStreak: 0,
    planTemplateName: 'Lộ trình 30 ngày cơ bản',
  },
  {
    id: 'user-004',
    fullName: 'Phạm Minh Đức',
    email: 'phamminhduc@email.com',
    avatarUrl: null,
    phone: '0934567890',
    joinedAt: '2025-12-01T09:00:00Z',
    programStatus: 'ACTIVE',
    currentDay: 3,
    totalDays: 14,
    progressPercent: 21,
    currentStreak: 3,
    planTemplateName: 'Lộ trình 14 ngày thử nghiệm',
  },
  {
    id: 'user-005',
    fullName: 'Hoàng Thị Em',
    email: 'hoangthiem@email.com',
    avatarUrl: null,
    phone: '0945678901',
    joinedAt: '2025-11-10T11:00:00Z',
    programStatus: 'COMPLETED',
    currentDay: 30,
    totalDays: 30,
    progressPercent: 100,
    currentStreak: 30,
    planTemplateName: 'Lộ trình 30 ngày cơ bản',
  },
];

// Mock user progress detail
export const MOCK_USER_PROGRESS = {
  'user-001': {
    userId: 'user-001',
    fullName: 'Nguyễn Văn An',
    programInfo: {
      id: 'prog-001',
      templateName: 'Lộ trình 30 ngày cơ bản',
      currentDay: 15,
      totalDays: 30,
      status: 'ACTIVE',
      startDate: '2025-11-01T08:00:00Z',
      expectedEndDate: '2025-12-01T08:00:00Z',
    },
    streak: {
      current: 10,
      longest: 12,
      lastUpdated: '2025-11-15T23:59:59Z',
    },
    todayTasks: {
      completed: 2,
      total: 4,
      tasks: [
        { id: 't1', title: 'Đọc bài viết về Nicotine', status: 'COMPLETED', type: 'READ' },
        { id: 't2', title: 'Bài tập thở sâu 5 phút', status: 'COMPLETED', type: 'EXERCISE' },
        { id: 't3', title: 'Ghi nhật ký cảm xúc', status: 'PENDING', type: 'JOURNAL' },
        { id: 't4', title: 'Quiz: Kiến thức tuần 2', status: 'PENDING', type: 'QUIZ' },
      ],
    },
    smokeEvents: [
      { id: 'se1', eventType: 'URGE', eventAt: '2025-11-14T15:30:00Z', reason: 'STRESS', handled: true },
      { id: 'se2', eventType: 'SMOKE', kind: 'SLIP', puffs: 2, eventAt: '2025-11-10T20:00:00Z', reason: 'SOCIAL' },
    ],
    badges: [
      { code: 'PROG_LV1', name: 'Khởi Hành', earnedAt: '2025-11-01T08:00:00Z' },
      { code: 'STREAK_7', name: 'Tuần lễ vàng', earnedAt: '2025-11-08T00:00:00Z' },
    ],
    recentActivity: [
      { type: 'TASK_COMPLETED', description: 'Hoàn thành bài tập thở sâu', timestamp: '2025-11-15T10:30:00Z' },
      { type: 'STREAK_MILESTONE', description: 'Đạt streak 10 ngày', timestamp: '2025-11-15T00:00:00Z' },
      { type: 'TASK_COMPLETED', description: 'Đọc bài viết về Nicotine', timestamp: '2025-11-15T09:00:00Z' },
      { type: 'BADGE_EARNED', description: 'Nhận huy hiệu Tuần lễ vàng', timestamp: '2025-11-08T00:00:00Z' },
    ],
  },
  'user-002': {
    userId: 'user-002',
    fullName: 'Trần Thị Bình',
    programInfo: {
      id: 'prog-002',
      templateName: 'Lộ trình 21 ngày nhanh',
      currentDay: 8,
      totalDays: 21,
      status: 'ACTIVE',
      startDate: '2025-11-15T10:30:00Z',
      expectedEndDate: '2025-12-06T10:30:00Z',
    },
    streak: {
      current: 8,
      longest: 8,
      lastUpdated: '2025-11-23T23:59:59Z',
    },
    todayTasks: {
      completed: 3,
      total: 3,
      tasks: [
        { id: 't1', title: 'Thiền định buổi sáng', status: 'COMPLETED', type: 'EXERCISE' },
        { id: 't2', title: 'Đọc tips vượt qua cơn thèm', status: 'COMPLETED', type: 'READ' },
        { id: 't3', title: 'Check-in cuối ngày', status: 'COMPLETED', type: 'CHECKIN' },
      ],
    },
    smokeEvents: [],
    badges: [
      { code: 'PROG_LV1', name: 'Khởi Hành', earnedAt: '2025-11-15T10:30:00Z' },
      { code: 'STREAK_7', name: 'Tuần lễ vàng', earnedAt: '2025-11-22T00:00:00Z' },
    ],
    recentActivity: [
      { type: 'TASK_COMPLETED', description: 'Hoàn thành tất cả bài tập hôm nay', timestamp: '2025-11-23T18:00:00Z' },
      { type: 'BADGE_EARNED', description: 'Nhận huy hiệu Tuần lễ vàng', timestamp: '2025-11-22T00:00:00Z' },
    ],
  },
};

// Session types and statuses
export const SESSION_TYPES = {
  CHECK_IN: { label: 'Check-in', color: 'info' },
  CONSULTATION: { label: 'Tư vấn', color: 'primary' },
  FOLLOW_UP: { label: 'Theo dõi', color: 'secondary' },
  EMERGENCY: { label: 'Khẩn cấp', color: 'error' },
};

export const SESSION_STATUSES = {
  SCHEDULED: { label: 'Đã lên lịch', color: 'warning' },
  COMPLETED: { label: 'Hoàn thành', color: 'success' },
  CANCELLED: { label: 'Đã hủy', color: 'error' },
  NO_SHOW: { label: 'Không tham gia', color: 'default' },
};

// Mock sessions
export const MOCK_SESSIONS = [
  {
    id: 'session-001',
    userId: 'user-001',
    userName: 'Nguyễn Văn An',
    userEmail: 'nguyenvanan@email.com',
    type: 'CHECK_IN',
    scheduledAt: '2025-12-10T09:00:00Z',
    duration: 30, // minutes
    status: 'SCHEDULED',
    notes: 'Check-in định kỳ tuần 3',
    meetingLink: null,
  },
  {
    id: 'session-002',
    userId: 'user-002',
    userName: 'Trần Thị Bình',
    userEmail: 'tranthibinh@email.com',
    type: 'CONSULTATION',
    scheduledAt: '2025-12-09T14:00:00Z',
    duration: 45,
    status: 'SCHEDULED',
    notes: 'Tư vấn về kỹ thuật kiểm soát cơn thèm',
    meetingLink: 'https://meet.google.com/abc-defg-hij',
  },
  {
    id: 'session-003',
    userId: 'user-003',
    userName: 'Lê Hoàng Cường',
    userEmail: 'lehoangcuong@email.com',
    type: 'FOLLOW_UP',
    scheduledAt: '2025-12-08T10:00:00Z',
    duration: 30,
    status: 'COMPLETED',
    notes: 'Theo dõi sau khi tạm dừng chương trình',
    meetingLink: null,
    completedNotes: 'User muốn tiếp tục sau kỳ nghỉ. Đã động viên và lên kế hoạch resume.',
  },
  {
    id: 'session-004',
    userId: 'user-001',
    userName: 'Nguyễn Văn An',
    userEmail: 'nguyenvanan@email.com',
    type: 'EMERGENCY',
    scheduledAt: '2025-12-05T16:30:00Z',
    duration: 20,
    status: 'COMPLETED',
    notes: 'User báo cáo cơn thèm mạnh',
    meetingLink: null,
    completedNotes: 'Đã hướng dẫn kỹ thuật 4-7-8 breathing. User cảm thấy tốt hơn.',
  },
  {
    id: 'session-005',
    userId: 'user-004',
    userName: 'Phạm Minh Đức',
    userEmail: 'phamminhduc@email.com',
    type: 'CHECK_IN',
    scheduledAt: '2025-12-12T11:00:00Z',
    duration: 30,
    status: 'SCHEDULED',
    notes: 'Check-in user mới - tuần 1',
    meetingLink: null,
  },
];

// Coach statistics (for dashboard overview)
export const MOCK_COACH_STATS = {
  totalUsers: 5,
  activeUsers: 3,
  pausedUsers: 1,
  completedUsers: 1,
  avgProgress: 56,
  upcomingSessions: 3,
  completedSessionsThisWeek: 2,
  totalSessionsThisMonth: 8,
};

// Helper function to get user progress by ID
export function getMockUserProgress(userId) {
  return MOCK_USER_PROGRESS[userId] || null;
}

// Helper function to filter sessions
export function filterSessions(sessions, filters = {}) {
  let result = [...sessions];

  if (filters.userId) {
    result = result.filter(s => s.userId === filters.userId);
  }

  if (filters.status) {
    result = result.filter(s => s.status === filters.status);
  }

  if (filters.type) {
    result = result.filter(s => s.type === filters.type);
  }

  // Sort by scheduled date (upcoming first)
  result.sort((a, b) => new Date(a.scheduledAt) - new Date(b.scheduledAt));

  return result;
}
