import { useQuery } from '@tanstack/react-query';
import smokeEventService from '../../service/smoke-event.service';

/**
 * Hook to fetch smoke event statistics
 *
 * GET /api/programs/{programId}/smoke-events/stats?period=WEEK
 *
 * @param {string} programId - Program ID
 * @param {string} period - Period (WEEK | MONTH | ALL)
 * @param {Object} options - React Query options
 * @returns {Object} React Query result
 * @returns {Object} data - Statistics data
 * @returns {boolean} isLoading - Loading state
 * @returns {boolean} isError - Error state
 *
 * @example
 * const { data: stats, isLoading } = useSmokeStats(programId, 'WEEK');
 *
 * if (isLoading) return <Skeleton />;
 *
 * return (
 *   <div>
 *     <h2>Weekly Statistics</h2>
 *     <p>Total Smoke Events: {stats.totalSmokeEvents}</p>
 *     <p>Total Urges Resisted: {stats.totalUrges}</p>
 *     <Chart data={stats.dailyBreakdown} />
 *   </div>
 * );
 */
export function useSmokeStats(programId, period = 'WEEK', options = {}) {
  return useQuery({
    queryKey: ['smokeStats', programId, period],
    queryFn: () => smokeEventService.getStats(programId, period),
    enabled: !!programId,
    staleTime: 1000 * 60 * 5, // 5 minutes
    ...options,
  });
}

export default useSmokeStats;
