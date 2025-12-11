import { useQuery } from '@tanstack/react-query';
import dailyTaskService from '../../service/daily-task.service';
import { CACHE_KEYS } from '../../utils/cacheKeys';

/**
 * Hook to fetch today's tasks for a program
 *
 * GET /api/programs/{programId}/steps/today
 *
 * @param {string} programId - Program ID
 * @param {Object} options - React Query options
 * @returns {Object} React Query result
 * @returns {Array} data - List of today's tasks
 * @returns {boolean} isLoading - Loading state
 * @returns {boolean} isError - Error state
 *
 * @example
 * const { data: tasks, isLoading } = useTodayTasks(programId);
 *
 * if (isLoading) return <Skeleton />;
 *
 * return (
 *   <div>
 *     <h2>Today's Tasks ({tasks.length})</h2>
 *     {tasks.map(task => (
 *       <TaskCard key={task.stepId} task={task} />
 *     ))}
 *   </div>
 * );
 */
export function useTodayTasks(programId, options = {}) {
  return useQuery({
    queryKey: CACHE_KEYS.todayTasks(programId),
    queryFn: () => dailyTaskService.getTodayTasks(programId),
    enabled: !!programId, // Only fetch if programId exists
    staleTime: 1000 * 30, // 30 seconds - tasks change frequently
    ...options,
  });
}

export default useTodayTasks;
