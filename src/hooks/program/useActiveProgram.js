import { useQuery } from '@tanstack/react-query';
import programService from '../../service/program.service';
import { CACHE_KEYS } from '../../utils/cacheKeys';

/**
 * Hook to fetch the active program for current user
 *
 * GET /v1/programs/active
 *
 * @returns {Object} React Query result
 * @returns {Object|null} data - Active program data or null if no active program
 * @returns {boolean} isLoading - Loading state
 * @returns {boolean} isError - Error state
 * @returns {boolean} isSuccess - Success state
 * @returns {Object} error - Error object
 * @returns {Function} refetch - Refetch function
 *
 * Response format:
 * {
 *   id: "uuid",
 *   userId: "uuid",
 *   planTemplateId: "uuid",
 *   status: "ACTIVE",
 *   startedAt: "2025-12-01T00:00:00Z",
 *   currentDay: 5,
 *   totalDays: 60,
 *   isTrial: true,
 *   trialEndDate: "2025-12-08T00:00:00Z"
 * }
 *
 * @example
 * const { data: activeProgram, isLoading } = useActiveProgram();
 *
 * if (isLoading) {
 *   return <Spinner />;
 * }
 *
 * if (!activeProgram) {
 *   // No active program - redirect to onboarding
 *   navigate('/onboarding');
 *   return null;
 * }
 *
 * return (
 *   <div>
 *     <h1>Day {activeProgram.currentDay} of {activeProgram.totalDays}</h1>
 *     {activeProgram.isTrial && (
 *       <TrialBanner endDate={activeProgram.trialEndDate} />
 *     )}
 *   </div>
 * );
 */
export function useActiveProgram() {
  return useQuery({
    queryKey: CACHE_KEYS.program.active(),
    queryFn: () => programService.getActiveProgram(),
    staleTime: 1000 * 60 * 5, // 5 minutes
    gcTime: 1000 * 60 * 10, // 10 minutes (formerly cacheTime)
    retry: (failureCount, error) => {
      // Don't retry if 404 (no active program)
      if (error.response?.status === 404) {
        return false;
      }
      // Retry up to 2 times for other errors
      return failureCount < 2;
    },
  });
}

export default useActiveProgram;
