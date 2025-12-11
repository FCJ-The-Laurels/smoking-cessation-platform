import { useMutation, useQueryClient } from '@tanstack/react-query';
import dailyTaskService from '../../service/daily-task.service';
import { CACHE_KEYS } from '../../utils/cacheKeys';

/**
 * Hook to mark a task as completed
 *
 * PUT /api/programs/{programId}/steps/{stepId}/status
 * Body: { status: "COMPLETED", note?: "Optional note" }
 *
 * @returns {Object} React Query mutation result
 * @returns {Function} mutate - Mutation function
 * @returns {Function} mutateAsync - Async mutation function
 * @returns {boolean} isPending - Loading state
 * @returns {boolean} isError - Error state
 * @returns {boolean} isSuccess - Success state
 *
 * Side effects:
 * - Invalidates today's tasks cache
 * - Invalidates dashboard cache (for progress update)
 * - Invalidates badges cache (may unlock new badges)
 *
 * @example
 * const completeTask = useCompleteTask();
 *
 * const handleComplete = async () => {
 *   await completeTask.mutateAsync({
 *     programId: 'uuid',
 *     stepId: 'uuid',
 *     note: 'Cảm thấy khá dễ dàng' // Optional
 *   });
 *   toast.success('Task completed!');
 * };
 *
 * return (
 *   <Button
 *     onClick={handleComplete}
 *     disabled={completeTask.isPending}
 *   >
 *     {completeTask.isPending ? 'Completing...' : 'Mark Complete'}
 *   </Button>
 * );
 */
export function useCompleteTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ programId, stepId, note }) =>
      dailyTaskService.completeTask(programId, stepId, note),

    onSuccess: (data, variables) => {
      // Invalidate today's tasks to refresh the list
      queryClient.invalidateQueries({
        queryKey: CACHE_KEYS.todayTasks(variables.programId),
      });

      // Invalidate dashboard to update progress
      queryClient.invalidateQueries({
        queryKey: CACHE_KEYS.me,
      });

      // Invalidate badges (may unlock new badges)
      queryClient.invalidateQueries({
        queryKey: CACHE_KEYS.badges.earned(),
      });

      console.log('Task completed successfully:', data);
    },

    onError: (error) => {
      console.error('Error completing task:', error);
    },
  });
}

export default useCompleteTask;
