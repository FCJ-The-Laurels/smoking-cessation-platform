import { useQuery } from '@tanstack/react-query';
import smokeEventService from '../../service/smoke-event.service';
import { CACHE_KEYS } from '../../utils/cacheKeys';

/**
 * Hook to fetch detailed streak information
 *
 * GET /api/programs/{programId}/streak
 *
 * @param {string} programId - Program ID
 * @param {Object} options - React Query options
 * @returns {Object} React Query result
 * @returns {Object} data - Streak data
 * @returns {boolean} isLoading - Loading state
 * @returns {boolean} isError - Error state
 *
 * @example
 * const { data: streak, isLoading } = useStreak(programId);
 *
 * if (isLoading) return <Skeleton />;
 *
 * return (
 *   <div>
 *     <h2>{streak.currentStreak} 🔥</h2>
 *     <p>days smoke-free</p>
 *     <p>Best streak: {streak.bestStreak} days</p>
 *   </div>
 * );
 */
export function useStreak(programId, options = {}) {
  return useQuery({
    queryKey: CACHE_KEYS.streak(programId),
    queryFn: () => smokeEventService.getStreak(programId),
    enabled: !!programId,
    staleTime: 1000 * 60, // 1 minute
    ...options,
  });
}

export default useStreak;
