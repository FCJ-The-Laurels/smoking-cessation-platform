import { useQuery } from '@tanstack/react-query';
import coachService from '../service/coach.service';

/**
 * Hook to fetch available coaches from Cognito coach group
 * Uses Lambda CustomerListCoachesFunction via API Gateway /customer/coaches
 *
 * @returns {object} Query result with coaches data
 * @returns {Array} data - List of enriched coach objects
 */
export const useAvailableCoaches = () => {
  return useQuery({
    queryKey: ['coaches', 'available'],
    queryFn: async () => {
      const result = await coachService.getAvailableCoaches();
      // Return just the coaches array for component compatibility
      return result.coaches || [];
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    cacheTime: 10 * 60 * 1000, // 10 minutes
    retry: 2,
    onError: (error) => {
      console.error('Failed to fetch available coaches:', error);
    },
  });
};

/**
 * Hook to fetch all coaches (admin only)
 *
 * @returns {object} Query result with all coaches
 */
export const useAllCoaches = () => {
  return useQuery({
    queryKey: ['coaches', 'all'],
    queryFn: () => coachService.getAllCoaches(),
    staleTime: 5 * 60 * 1000,
    cacheTime: 10 * 60 * 1000,
    retry: 2,
  });
};

/**
 * Hook to fetch coach details
 *
 * @param {string} coachId - Coach ID
 * @param {boolean} enabled - Enable query
 * @returns {object} Query result with coach details
 */
export const useCoachDetails = (coachId, enabled = true) => {
  return useQuery({
    queryKey: ['coaches', coachId],
    queryFn: () => coachService.getCoachDetails(coachId),
    enabled: enabled && !!coachId,
    staleTime: 10 * 60 * 1000, // 10 minutes
    cacheTime: 15 * 60 * 1000, // 15 minutes
    retry: 2,
  });
};
