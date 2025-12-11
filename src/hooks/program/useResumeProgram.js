import { useMutation, useQueryClient } from '@tanstack/react-query';
import programService from '../../service/program.service';
import { CACHE_KEYS } from '../../utils/cacheKeys';

/**
 * Hook to resume a paused program
 *
 * POST /api/programs/{id}/resume
 *
 * @returns {Object} React Query mutation result
 */
export function useResumeProgram() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (programId) => programService.resumeProgram(programId),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: CACHE_KEYS.me });
      console.log('Program resumed successfully');
    },

    onError: (error) => {
      console.error('Error resuming program:', error);
    },
  });
}

export default useResumeProgram;
