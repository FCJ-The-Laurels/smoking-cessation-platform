import { useMutation, useQueryClient } from '@tanstack/react-query';
import quizService from '../../service/quiz.service';
import { CACHE_KEYS } from '../../utils/cacheKeys';

/**
 * Hook to submit a quiz for grading
 *
 * POST /v1/me/quizzes/{attemptId}/submit
 *
 * @returns {Object} React Query mutation result
 * @returns {Function} mutate - Mutation function
 * @returns {Function} mutateAsync - Async mutation function
 * @returns {boolean} isPending - Loading state
 * @returns {boolean} isError - Error state
 * @returns {boolean} isSuccess - Success state
 * @returns {Object} data - Quiz results with badge info
 *
 * Side effects:
 * - Invalidates quiz list cache
 * - Invalidates badges cache (may unlock new badges)
 * - Invalidates dashboard cache
 *
 * @example
 * const submitQuiz = useSubmitQuiz();
 *
 * const handleSubmit = async () => {
 *   const results = await submitQuiz.mutateAsync(attemptId);
 *
 *   if (results.newBadgesUnlocked.length > 0) {
 *     showBadgeUnlockAnimation(results.newBadgesUnlocked);
 *   }
 *
 *   showResults(results);
 * };
 *
 * return (
 *   <Button
 *     onClick={handleSubmit}
 *     disabled={submitQuiz.isPending}
 *   >
 *     {submitQuiz.isPending ? 'Submitting...' : 'Submit Quiz'}
 *   </Button>
 * );
 */
export function useSubmitQuiz() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (attemptId) => quizService.submitQuiz(attemptId),

    onSuccess: (data) => {
      // Invalidate quiz list (remove completed quiz)
      queryClient.invalidateQueries({
        queryKey: CACHE_KEYS.quizzes(),
      });

      // Invalidate badges (may have unlocked new badges)
      queryClient.invalidateQueries({
        queryKey: CACHE_KEYS.badges.earned(),
      });

      // Invalidate dashboard
      queryClient.invalidateQueries({
        queryKey: CACHE_KEYS.me,
      });

      console.log('Quiz submitted successfully:', data);

      if (data.newBadgesUnlocked && data.newBadgesUnlocked.length > 0) {
        console.log('New badges unlocked:', data.newBadgesUnlocked);
      }
    },

    onError: (error) => {
      console.error('Error submitting quiz:', error);
    },
  });
}

export default useSubmitQuiz;
