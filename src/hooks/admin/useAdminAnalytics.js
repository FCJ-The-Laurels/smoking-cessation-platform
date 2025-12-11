import { useQuery } from '@tanstack/react-query';
import { MOCK_ANALYTICS, MOCK_ADMIN_STATS } from '../../mocks/adminMockData';

/**
 * Hook to fetch admin dashboard statistics
 *
 * @returns {Object} React Query result with stats data
 */
export function useAdminStats() {
  return useQuery({
    queryKey: ['admin', 'stats'],
    queryFn: async () => {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 300));
      return MOCK_ADMIN_STATS;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

/**
 * Hook to fetch analytics data for charts
 *
 * @returns {Object} React Query result with analytics data
 */
export function useAdminAnalytics() {
  return useQuery({
    queryKey: ['admin', 'analytics'],
    queryFn: async () => {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      return MOCK_ANALYTICS;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

export default { useAdminStats, useAdminAnalytics };
