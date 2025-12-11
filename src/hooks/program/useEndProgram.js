import { useMutation, useQueryClient } from '@tanstack/react-query';
import programService from '../../service/program.service';
import { CACHE_KEYS } from '../../utils/cacheKeys';

/**
 * Hook to end a program early
 *
 * POST /api/programs/{id}/end
 */
export function useEndProgram() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (programId) => programService.endProgram(programId),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: CACHE_KEYS.me });
      console.log('Program ended successfully');
    },

    onError: (error) => {
      console.error('Error ending program:', error);
    },
  });
}

export default useEndProgram;
