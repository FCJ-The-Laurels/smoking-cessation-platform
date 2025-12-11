import { useQuery } from '@tanstack/react-query';
import dashboardService from '../../service/dashboard.service';
import { CACHE_KEYS } from '../../utils/cacheKeys';

/**
 * Hook to fetch main dashboard data (GET /api/me)
 *
 * This is the MOST IMPORTANT hook for the dashboard.
 * Returns all critical data in one call:
 * - subscription (tier, status, expiresAt)
 * - activeProgram (id, templateName, status, currentDay, planDays, isTrial, trialRemainingDays)
 * - dueQuizzes (list of quizzes that need to be completed)
 * - streakInfo (currentStreak, daysWithoutSmoke)
 *
 * @returns {Object} React Query result
 * @returns {Object} data - Dashboard data
 * @returns {Object} data.subscription - Subscription info
 * @returns {Object} data.activeProgram - Active program info (null if no active program)
 * @returns {Array} data.dueQuizzes - List of due quizzes
 * @returns {Object} data.streakInfo - Streak information
 * @returns {boolean} isLoading - Loading state
 * @returns {boolean} isError - Error state
 * @returns {Function} refetch - Manual refetch function
 *
 * @example
 * const { data, isLoading, refetch } = useDashboardData();
 *
 * if (isLoading) return <Skeleton />;
 *
 * const { activeProgram, streakInfo, dueQuizzes } = data;
 *
 * return (
 *   <div>
 *     <h1>{activeProgram?.templateName}</h1>
 *     <p>Streak: {streakInfo.currentStreak} days</p>
 *     <p>Due quizzes: {dueQuizzes.length}</p>
 *   </div>
 * );
 */
export function useDashboardData() {
  return useQuery({
    queryKey: CACHE_KEYS.me,
    queryFn: dashboardService.getMe,
    staleTime: 1000 * 60 * 5, // 5 minutes
    refetchOnWindowFocus: true, // Refetch when user returns to tab
  });
}

export default useDashboardData;
