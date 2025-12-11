import { useQuery } from '@tanstack/react-query';
import { getMockUserProgress, MOCK_USER_PROGRESS } from '../../mocks/coachMockData';

/**
 * Hook to fetch detailed progress for a specific user
 *
 * Currently uses mock data. Will be replaced with real API when backend is ready.
 *
 * @param {string} userId - The user ID to fetch progress for
 * @param {Object} options - Additional query options
 * @returns {Object} React Query result with user progress data
 */
export function useUserProgress(userId, options = {}) {
  const { enabled = true } = options;

  return useQuery({
    queryKey: ['coach', 'user-progress', userId],
    queryFn: async () => {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 300));

      const progress = getMockUserProgress(userId);

      if (!progress) {
        // Return default structure for users without detailed mock data
        return {
          userId,
          fullName: 'Unknown User',
          programInfo: {
            currentDay: 1,
            totalDays: 30,
            status: 'ACTIVE',
          },
          streak: { current: 0, longest: 0 },
          todayTasks: { completed: 0, total: 0, tasks: [] },
          smokeEvents: [],
          badges: [],
          recentActivity: [],
        };
      }

      return progress;
    },
    enabled: enabled && !!userId,
    staleTime: 2 * 60 * 1000, // 2 minutes
  });
}

export default useUserProgress;
