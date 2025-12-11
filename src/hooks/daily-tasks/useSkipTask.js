import { useMutation, useQueryClient } from '@tanstack/react-query';
import dailyTaskService from '../../service/daily-task.service';
import { CACHE_KEYS } from '../../utils/cacheKeys';

/**
 * Hook to skip a task
 *
 * POST /api/programs/{programId}/steps/{stepId}/skip
 *
 * @returns {Object} React Query mutation result
 * @returns {Function} mutate - Mutation function
 * @returns {Function} mutateAsync - Async mutation function
 * @returns {boolean} isPending - Loading state
 * @returns {boolean} isError - Error state
 * @returns {boolean} isSuccess - Success state
 *
 * WARNING: Skipping tasks may affect badge eligibility
 *
 * Side effects:
 * - Invalidates today's tasks cache
 * - Invalidates dashboard cache
 *
 * @example
 * const skipTask = useSkipTask();
 *
 * const handleSkip = async () => {
 *   const confirmed = await showConfirmDialog({
 *     message: 'Skipping this task may affect your badge progress. Continue?'
 *   });
 *
 *   if (!confirmed) return;
 *
 *   await skipTask.mutateAsync({
 *     programId: 'uuid',
 *     stepId: 'uuid'
 *   });
 *   toast.info('Task skipped');
 * };
 *
 * return (
 *   <Button
 *     onClick={handleSkip}
 *     disabled={skipTask.isPending}
 *     variant="outlined"
 *   >
 *     Skip
 *   </Button>
 * );
 */
export function useSkipTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ programId, stepId }) =>
      dailyTaskService.skipTask(programId, stepId),

    onSuccess: (data, variables) => {
      // Invalidate today's tasks to refresh the list
      queryClient.invalidateQueries({
        queryKey: CACHE_KEYS.todayTasks(variables.programId),
      });

      // Invalidate dashboard
      queryClient.invalidateQueries({
        queryKey: CACHE_KEYS.me,
      });

      console.log('Task skipped successfully:', data);
    },

    onError: (error) => {
      console.error('Error skipping task:', error);
    },
  });
}

export default useSkipTask;
