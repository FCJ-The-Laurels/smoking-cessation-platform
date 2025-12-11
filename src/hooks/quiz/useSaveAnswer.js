import { useMutation } from '@tanstack/react-query';
import quizService from '../../service/quiz.service';

/**
 * Hook to save an answer to a quiz question (auto-save)
 *
 * PUT /v1/me/quizzes/{attemptId}/answer
 * Body: { questionNo, answer }
 *
 * @returns {Object} React Query mutation result
 * @returns {Function} mutate - Mutation function
 * @returns {Function} mutateAsync - Async mutation function
 * @returns {boolean} isPending - Loading state
 * @returns {boolean} isError - Error state
 * @returns {boolean} isSuccess - Success state
 *
 * @example
 * const saveAnswer = useSaveAnswer();
 *
 * const handleAnswerChange = async (questionNo, answer) => {
 *   // Auto-save on selection
 *   await saveAnswer.mutateAsync({
 *     attemptId: currentAttemptId,
 *     questionNo,
 *     answer
 *   });
 * };
 *
 * return (
 *   <RadioGroup onChange={(e) => handleAnswerChange(question.questionNo, e.target.value)}>
 *     <Radio value="Option 1" />
 *     <Radio value="Option 2" />
 *   </RadioGroup>
 * );
 */
export function useSaveAnswer() {
  return useMutation({
    mutationFn: ({ attemptId, questionNo, answer }) =>
      quizService.saveAnswer(attemptId, questionNo, answer),

    onSuccess: (data) => {
      // Silent auto-save, no notification needed
      console.log('Answer saved:', data);
    },

    onError: (error) => {
      console.error('Error saving answer:', error);
      // Could show a warning toast here
    },
  });
}

export default useSaveAnswer;
