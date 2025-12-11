import { useQuery } from '@tanstack/react-query';
import { getMockUserDetails, MOCK_ALL_USERS } from '../../mocks/adminMockData';

/**
 * Hook to fetch detailed user information (Admin only)
 *
 * Currently uses mock data. Will be replaced with real API when backend is ready.
 *
 * @param {string} userId - The user ID to fetch details for
 * @param {Object} options - Additional query options
 * @returns {Object} React Query result with user details
 */
export function useUserDetails(userId, options = {}) {
  const { enabled = true } = options;

  return useQuery({
    queryKey: ['admin', 'user-details', userId],
    queryFn: async () => {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 300));

      // Try to get detailed data first
      let details = getMockUserDetails(userId);

      // If no detailed data, construct from basic user list
      if (!details) {
        const basicUser = MOCK_ALL_USERS.find(u => u.id === userId);
        if (basicUser) {
          details = {
            ...basicUser,
            program: null,
            stats: {
              currentStreak: basicUser.currentStreak || 0,
              longestStreak: basicUser.currentStreak || 0,
              totalSmokeFreeDay: 0,
              tasksCompleted: 0,
              quizzesCompleted: 0,
              badgesEarned: 0,
            },
            subscription: basicUser.tier ? {
              tier: basicUser.tier,
              startDate: basicUser.createdAt,
              expiresAt: null,
              autoRenew: false,
            } : null,
            recentActivity: [],
          };
        }
      }

      if (!details) {
        throw new Error('User not found');
      }

      return details;
    },
    enabled: enabled && !!userId,
    staleTime: 1 * 60 * 1000, // 1 minute
  });
}

export default useUserDetails;
