import useDashboardData from './useDashboardData';

/**
 * Hook to extract streak info from dashboard data
 *
 * Convenience hook that extracts streakInfo from GET /api/me
 * without needing to fetch separately.
 *
 * @returns {Object} Streak info with loading state
 * @returns {Object} data - Streak data { currentStreak, daysWithoutSmoke }
 * @returns {boolean} isLoading - Loading state
 *
 * @example
 * const { data: streakInfo, isLoading } = useStreakInfo();
 *
 * if (isLoading) return <Skeleton />;
 *
 * return (
 *   <div>
 *     <h2>{streakInfo.currentStreak} 🔥</h2>
 *     <p>days smoke-free</p>
 *   </div>
 * );
 */
export function useStreakInfo() {
  const { data, isLoading, isError } = useDashboardData();

  return {
    data: data?.streakInfo || null,
    isLoading,
    isError,
  };
}

export default useStreakInfo;
