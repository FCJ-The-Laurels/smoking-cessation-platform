import { useMutation, useQueryClient } from '@tanstack/react-query';
import smokeEventService from '../../service/smoke-event.service';
import { CACHE_KEYS } from '../../utils/cacheKeys';

/**
 * Hook to report a smoke or urge event
 *
 * POST /api/programs/{programId}/smoke-events
 *
 * @returns {Object} React Query mutation result
 * @returns {Function} mutate - Mutation function
 * @returns {Function} mutateAsync - Async mutation function
 * @returns {boolean} isPending - Loading state
 * @returns {boolean} isError - Error state
 * @returns {boolean} isSuccess - Success state
 *
 * WARNING: SMOKE events reset streak to 0
 *
 * Side effects:
 * - Invalidates smoke event history cache
 * - Invalidates smoke event stats cache
 * - Invalidates streak cache
 * - Invalidates dashboard cache
 *
 * @example
 * const reportEvent = useReportSmokeEvent();
 *
 * const handleReportSmoke = async () => {
 *   const confirmed = await showConfirmDialog({
 *     message: `This will reset your ${currentStreak}-day streak. Are you sure?`
 *   });
 *
 *   if (!confirmed) return;
 *
 *   await reportEvent.mutateAsync({
 *     programId: 'uuid',
 *     eventData: {
 *       eventType: 'SMOKE',
 *       kind: 'SLIP',
 *       puffs: 3,
 *       trigger: 'Stress',
 *       notes: 'Had a tough meeting'
 *     }
 *   });
 *
 *   toast.success('Event reported. Stay strong!');
 * };
 */
export function useReportSmokeEvent() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ programId, eventData }) =>
      smokeEventService.reportEvent(programId, eventData),

    onSuccess: (data, variables) => {
      // Invalidate smoke event history
      queryClient.invalidateQueries({
        queryKey: CACHE_KEYS.smokeHistory(variables.programId),
      });

      // Invalidate smoke event stats
      queryClient.invalidateQueries({
        queryKey: ['smokeStats', variables.programId],
      });

      // Invalidate streak (IMPORTANT: streak resets on SMOKE event)
      queryClient.invalidateQueries({
        queryKey: CACHE_KEYS.streak(variables.programId),
      });

      // Invalidate dashboard
      queryClient.invalidateQueries({
        queryKey: CACHE_KEYS.me,
      });

      console.log('Smoke event reported successfully:', data);
    },

    onError: (error) => {
      console.error('Error reporting smoke event:', error);
    },
  });
}

export default useReportSmokeEvent;
