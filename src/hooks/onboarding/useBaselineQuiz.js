import { useQuery } from '@tanstack/react-query';
import onboardingService from '../../service/onboarding.service';
import { CACHE_KEYS } from '../../utils/cacheKeys';

/**
 * Hook to fetch baseline quiz questions
 *
 * GET /api/onboarding/baseline/quiz
 *
 * @returns {Object} React Query result
 * @returns {Object} data - Quiz data (templateId, questions)
 * @returns {boolean} isLoading - Loading state
 * @returns {boolean} isError - Error state
 * @returns {Error} error - Error object
 *
 * @example
 * const { data: quiz, isLoading } = useBaselineQuiz();
 *
 * if (isLoading) return <Skeleton />;
 * return (
 *   <div>
 *     <h1>Question {quiz.questions[0].questionNo}</h1>
 *     <p>{quiz.questions[0].questionText}</p>
 *   </div>
 * );
 */
export function useBaselineQuiz() {
  return useQuery({
    queryKey: CACHE_KEYS.baselineQuiz(),
    queryFn: onboardingService.getBaselineQuiz,
    staleTime: Infinity, // Quiz questions don't change during session
    cacheTime: 1000 * 60 * 60, // 1 hour
  });
}

export default useBaselineQuiz;
