import { useMutation, useQueryClient } from '@tanstack/react-query';
import programService from '../../service/program.service';
import { CACHE_KEYS } from '../../utils/cacheKeys';

/**
 * Hook to pause a program
 *
 * POST /api/programs/{id}/pause
 *
 * @returns {Object} React Query mutation result
 * @returns {Function} mutate - Mutation function
 * @returns {Function} mutateAsync - Async mutation function
 * @returns {boolean} isPending - Loading state
 * @returns {boolean} isError - Error state
 * @returns {boolean} isSuccess - Success state
 *
 * WARNING: Pausing disqualifies from "Perseverance" badge
 *
 * Side effects:
 * - Invalidates dashboard cache
 *
 * @example
 * const pauseProgram = usePauseProgram();
 *
 * const handlePause = async () => {
 *   const confirmed = await showConfirmDialog({
 *     message: 'Pausing will disqualify you from "Perseverance" badge. Continue?'
 *   });
 *
 *   if (!confirmed) return;
 *
 *   await pauseProgram.mutateAsync(programId);
 *   toast.info('Program paused');
 * };
 */
export function usePauseProgram() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (programId) => programService.pauseProgram(programId),

    onSuccess: () => {
      // Invalidate dashboard to reflect paused status
      queryClient.invalidateQueries({
        queryKey: CACHE_KEYS.me,
      });

      console.log('Program paused successfully');
    },

    onError: (error) => {
      console.error('Error pausing program:', error);
    },
  });
}

export default usePauseProgram;
