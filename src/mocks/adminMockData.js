/**
 * Mock Data for Admin Dashboard
 *
 * This file contains mock data for frontend development.
 * Replace with real API calls when backend is ready.
 */

// Mock all users in the system
export const MOCK_ALL_USERS = [
  {
    id: 'user-001',
    email: 'nguyenvanan@email.com',
    fullName: 'Nguyễn Văn An',
    phone: '0901234567',
    role: 'CUSTOMER',
    tier: 'PREMIUM',
    status: 'ACTIVE',
    createdAt: '2025-11-01T08:00:00Z',
    lastLoginAt: '2025-12-09T10:30:00Z',
    assignedCoachId: 'coach-001',
    assignedCoachName: 'Trần Minh Tuấn',
    programStatus: 'ACTIVE',
    currentStreak: 15,
  },
  {
    id: 'user-002',
    email: 'tranthibinh@email.com',
    fullName: 'Trần Thị Bình',
    phone: '0912345678',
    role: 'CUSTOMER',
    tier: 'VIP',
    status: 'ACTIVE',
    createdAt: '2025-10-15T10:30:00Z',
    lastLoginAt: '2025-12-09T08:00:00Z',
    assignedCoachId: 'coach-002',
    assignedCoachName: 'Lê Hoàng Nam',
    programStatus: 'ACTIVE',
    currentStreak: 30,
  },
  {
    id: 'user-003',
    email: 'lehoangcuong@email.com',
    fullName: 'Lê Hoàng Cường',
    phone: '0923456789',
    role: 'CUSTOMER',
    tier: 'BASIC',
    status: 'ACTIVE',
    createdAt: '2025-10-20T14:00:00Z',
    lastLoginAt: '2025-12-08T20:00:00Z',
    assignedCoachId: null,
    assignedCoachName: null,
    programStatus: 'PAUSED',
    currentStreak: 0,
  },
  {
    id: 'user-004',
    email: 'phamminhduc@email.com',
    fullName: 'Phạm Minh Đức',
    phone: '0934567890',
    role: 'CUSTOMER',
    tier: 'PREMIUM',
    status: 'ACTIVE',
    createdAt: '2025-12-01T09:00:00Z',
    lastLoginAt: '2025-12-09T11:00:00Z',
    assignedCoachId: 'coach-001',
    assignedCoachName: 'Trần Minh Tuấn',
    programStatus: 'ACTIVE',
    currentStreak: 8,
  },
  {
    id: 'user-005',
    email: 'hoangthiem@email.com',
    fullName: 'Hoàng Thị Em',
    phone: '0945678901',
    role: 'CUSTOMER',
    tier: 'BASIC',
    status: 'INACTIVE',
    createdAt: '2025-09-10T11:00:00Z',
    lastLoginAt: '2025-11-20T15:00:00Z',
    assignedCoachId: null,
    assignedCoachName: null,
    programStatus: 'COMPLETED',
    currentStreak: 0,
  },
  {
    id: 'user-006',
    email: 'vothanhson@email.com',
    fullName: 'Võ Thanh Sơn',
    phone: '0956789012',
    role: 'CUSTOMER',
    tier: 'VIP',
    status: 'ACTIVE',
    createdAt: '2025-11-20T16:00:00Z',
    lastLoginAt: '2025-12-09T09:00:00Z',
    assignedCoachId: 'coach-003',
    assignedCoachName: 'Nguyễn Thị Hoa',
    programStatus: 'ACTIVE',
    currentStreak: 18,
  },
  {
    id: 'coach-001',
    email: 'tranminhtuan@email.com',
    fullName: 'Trần Minh Tuấn',
    phone: '0967890123',
    role: 'COACH',
    tier: null,
    status: 'ACTIVE',
    createdAt: '2025-08-01T08:00:00Z',
    lastLoginAt: '2025-12-09T08:30:00Z',
    assignedUsersCount: 2,
    specialization: 'Tâm lý học hành vi',
  },
  {
    id: 'coach-002',
    email: 'lehoangnam@email.com',
    fullName: 'Lê Hoàng Nam',
    phone: '0978901234',
    role: 'COACH',
    tier: null,
    status: 'ACTIVE',
    createdAt: '2025-08-15T09:00:00Z',
    lastLoginAt: '2025-12-09T07:00:00Z',
    assignedUsersCount: 1,
    specialization: 'Dinh dưỡng & Sức khỏe',
  },
  {
    id: 'coach-003',
    email: 'nguyenthihoa@email.com',
    fullName: 'Nguyễn Thị Hoa',
    phone: '0989012345',
    role: 'COACH',
    tier: null,
    status: 'ACTIVE',
    createdAt: '2025-09-01T10:00:00Z',
    lastLoginAt: '2025-12-09T09:30:00Z',
    assignedUsersCount: 1,
    specialization: 'Thiền & Mindfulness',
  },
  {
    id: 'admin-001',
    email: 'admin@leaflungs.com',
    fullName: 'Admin System',
    phone: '0990123456',
    role: 'ADMIN',
    tier: null,
    status: 'ACTIVE',
    createdAt: '2025-01-01T00:00:00Z',
    lastLoginAt: '2025-12-09T08:00:00Z',
  },
];

// Mock user details with more info
export const MOCK_USER_DETAILS = {
  'user-001': {
    id: 'user-001',
    email: 'nguyenvanan@email.com',
    fullName: 'Nguyễn Văn An',
    phone: '0901234567',
    role: 'CUSTOMER',
    tier: 'PREMIUM',
    status: 'ACTIVE',
    createdAt: '2025-11-01T08:00:00Z',
    lastLoginAt: '2025-12-09T10:30:00Z',
    assignedCoach: {
      id: 'coach-001',
      name: 'Trần Minh Tuấn',
      email: 'tranminhtuan@email.com',
    },
    program: {
      id: 'prog-001',
      templateName: 'Lộ trình 30 ngày cơ bản',
      status: 'ACTIVE',
      currentDay: 15,
      totalDays: 30,
      startDate: '2025-11-01T08:00:00Z',
    },
    stats: {
      currentStreak: 15,
      longestStreak: 15,
      totalSmokeFreeDay: 25,
      tasksCompleted: 42,
      quizzesCompleted: 3,
      badgesEarned: 5,
    },
    subscription: {
      tier: 'PREMIUM',
      startDate: '2025-11-01T00:00:00Z',
      expiresAt: '2026-11-01T00:00:00Z',
      autoRenew: true,
    },
    recentActivity: [
      { type: 'LOGIN', timestamp: '2025-12-09T10:30:00Z', description: 'Đăng nhập' },
      { type: 'TASK_COMPLETED', timestamp: '2025-12-09T09:00:00Z', description: 'Hoàn thành bài tập' },
      { type: 'STREAK', timestamp: '2025-12-09T00:00:00Z', description: 'Streak 15 ngày' },
    ],
  },
};

// Mock coaches list for assignment
export const MOCK_COACHES_FOR_ASSIGNMENT = [
  {
    id: 'coach-001',
    fullName: 'Trần Minh Tuấn',
    email: 'tranminhtuan@email.com',
    specialization: 'Tâm lý học hành vi',
    assignedUsersCount: 2,
    maxUsers: 5,
    isAvailable: true,
    rating: 4.8,
  },
  {
    id: 'coach-002',
    fullName: 'Lê Hoàng Nam',
    email: 'lehoangnam@email.com',
    specialization: 'Dinh dưỡng & Sức khỏe',
    assignedUsersCount: 1,
    maxUsers: 5,
    isAvailable: true,
    rating: 4.9,
  },
  {
    id: 'coach-003',
    fullName: 'Nguyễn Thị Hoa',
    email: 'nguyenthihoa@email.com',
    specialization: 'Thiền & Mindfulness',
    assignedUsersCount: 1,
    maxUsers: 5,
    isAvailable: true,
    rating: 4.7,
  },
];

// Mock analytics data
export const MOCK_ANALYTICS = {
  overview: {
    totalUsers: 156,
    activeUsers: 89,
    totalCoaches: 3,
    totalAdmins: 1,
    premiumUsers: 45,
    vipUsers: 23,
    basicUsers: 88,
  },
  userGrowth: [
    { month: 'T7', users: 45 },
    { month: 'T8', users: 62 },
    { month: 'T9', users: 78 },
    { month: 'T10', users: 95 },
    { month: 'T11', users: 120 },
    { month: 'T12', users: 156 },
  ],
  programStats: {
    activePrograms: 67,
    completedPrograms: 34,
    pausedPrograms: 12,
    averageCompletionRate: 68,
  },
  subscriptionDistribution: [
    { name: 'Basic', value: 88, color: '#94a3b8' },
    { name: 'Premium', value: 45, color: '#3b82f6' },
    { name: 'VIP', value: 23, color: '#f59e0b' },
  ],
  recentActivity: [
    { type: 'USER_REGISTERED', user: 'newuser@email.com', timestamp: '2025-12-09T11:00:00Z' },
    { type: 'SUBSCRIPTION_UPGRADED', user: 'user123@email.com', from: 'BASIC', to: 'PREMIUM', timestamp: '2025-12-09T10:30:00Z' },
    { type: 'COACH_ASSIGNED', user: 'vipuser@email.com', coach: 'Trần Minh Tuấn', timestamp: '2025-12-09T10:00:00Z' },
    { type: 'PROGRAM_COMPLETED', user: 'happyuser@email.com', timestamp: '2025-12-09T09:30:00Z' },
    { type: 'USER_REGISTERED', user: 'another@email.com', timestamp: '2025-12-09T09:00:00Z' },
  ],
  topPerformers: [
    { userId: 'user-002', name: 'Trần Thị Bình', streak: 30, completionRate: 95 },
    { userId: 'user-006', name: 'Võ Thanh Sơn', streak: 18, completionRate: 88 },
    { userId: 'user-001', name: 'Nguyễn Văn An', streak: 15, completionRate: 82 },
  ],
};

// Admin stats for dashboard
export const MOCK_ADMIN_STATS = {
  totalUsers: 156,
  activeCoaches: 3,
  totalPosts: 89,
  systemHealth: 98,
  newUsersToday: 5,
  activeSessionsNow: 23,
  pendingIssues: 2,
};

// Role options
export const ROLE_OPTIONS = [
  { value: 'CUSTOMER', label: 'Người dùng', color: 'default' },
  { value: 'COACH', label: 'Huấn luyện viên', color: 'primary' },
  { value: 'ADMIN', label: 'Quản trị viên', color: 'error' },
];

// Tier options
export const TIER_OPTIONS = [
  { value: 'BASIC', label: 'Basic', color: 'default' },
  { value: 'PREMIUM', label: 'Premium', color: 'primary' },
  { value: 'VIP', label: 'VIP', color: 'warning' },
];

// Status options
export const STATUS_OPTIONS = [
  { value: 'ACTIVE', label: 'Hoạt động', color: 'success' },
  { value: 'INACTIVE', label: 'Không hoạt động', color: 'default' },
  { value: 'SUSPENDED', label: 'Tạm khóa', color: 'error' },
];

// Helper functions
export function getMockUserDetails(userId) {
  return MOCK_USER_DETAILS[userId] || null;
}

export function filterUsers(users, filters = {}) {
  let result = [...users];

  if (filters.search) {
    const searchLower = filters.search.toLowerCase();
    result = result.filter(
      u =>
        u.fullName?.toLowerCase().includes(searchLower) ||
        u.email?.toLowerCase().includes(searchLower)
    );
  }

  if (filters.role) {
    result = result.filter(u => u.role === filters.role);
  }

  if (filters.tier) {
    result = result.filter(u => u.tier === filters.tier);
  }

  if (filters.status) {
    result = result.filter(u => u.status === filters.status);
  }

  return result;
}
