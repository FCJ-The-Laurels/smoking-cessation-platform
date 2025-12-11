import { useMutation } from '@tanstack/react-query';
import quizService from '../../service/quiz.service';

/**
 * Hook to open a quiz and get questions
 *
 * POST /v1/me/quizzes/{templateId}/open
 *
 * @returns {Object} React Query mutation result
 * @returns {Function} mutate - Mutation function
 * @returns {Function} mutateAsync - Async mutation function
 * @returns {boolean} isPending - Loading state
 * @returns {boolean} isError - Error state
 * @returns {boolean} isSuccess - Success state
 * @returns {Object} data - Quiz attempt with questions
 *
 * @example
 * const openQuiz = useOpenQuiz();
 *
 * const handleStartQuiz = async (templateId) => {
 *   const quizData = await openQuiz.mutateAsync(templateId);
 *   // quizData contains attemptId and questions
 *   setCurrentQuiz(quizData);
 * };
 *
 * return (
 *   <Button
 *     onClick={() => handleStartQuiz(quiz.templateId)}
 *     disabled={openQuiz.isPending}
 *   >
 *     {openQuiz.isPending ? 'Opening...' : 'Start Quiz'}
 *   </Button>
 * );
 */
export function useOpenQuiz() {
  return useMutation({
    mutationFn: (templateId) => quizService.openQuiz(templateId),

    onSuccess: (data) => {
      console.log('Quiz opened successfully:', data);
    },

    onError: (error) => {
      console.error('Error opening quiz:', error);
    },
  });
}

export default useOpenQuiz;
