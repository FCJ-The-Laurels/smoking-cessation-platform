import { useQuery } from '@tanstack/react-query';
import smokeEventService from '../../service/smoke-event.service';
import { CACHE_KEYS } from '../../utils/cacheKeys';

/**
 * Hook to fetch smoke event history
 *
 * GET /api/programs/{programId}/smoke-events/history
 *
 * @param {string} programId - Program ID
 * @param {Object} options - React Query options
 * @returns {Object} React Query result
 * @returns {Array} data - List of smoke events
 * @returns {boolean} isLoading - Loading state
 * @returns {boolean} isError - Error state
 *
 * @example
 * const { data: history, isLoading } = useSmokeHistory(programId);
 *
 * if (isLoading) return <Skeleton />;
 *
 * return (
 *   <div>
 *     <h2>Event History ({history.length})</h2>
 *     {history.map(event => (
 *       <EventCard key={event.eventId} event={event} />
 *     ))}
 *   </div>
 * );
 */
export function useSmokeHistory(programId, options = {}) {
  return useQuery({
    queryKey: CACHE_KEYS.smokeHistory(programId),
    queryFn: () => smokeEventService.getHistory(programId),
    enabled: !!programId,
    staleTime: 1000 * 60 * 2, // 2 minutes
    ...options,
  });
}

export default useSmokeHistory;
