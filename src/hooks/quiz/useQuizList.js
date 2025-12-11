import { useQuery } from '@tanstack/react-query';
import quizService from '../../service/quiz.service';
import { CACHE_KEYS } from '../../utils/cacheKeys';

/**
 * Hook to fetch list of due quizzes
 *
 * GET /v1/me/quizzes
 *
 * @param {Object} options - React Query options
 * @returns {Object} React Query result
 * @returns {Array} data - List of due quizzes
 * @returns {boolean} isLoading - Loading state
 * @returns {boolean} isError - Error state
 *
 * @example
 * const { data: quizzes, isLoading } = useQuizList();
 *
 * if (isLoading) return <Skeleton />;
 *
 * return (
 *   <div>
 *     <h2>Quizzes Due ({quizzes.length})</h2>
 *     {quizzes.map(quiz => (
 *       <QuizCard key={quiz.templateId} quiz={quiz} />
 *     ))}
 *   </div>
 * );
 */
export function useQuizList(options = {}) {
  return useQuery({
    queryKey: CACHE_KEYS.quizzes(),
    queryFn: quizService.getQuizList,
    staleTime: 1000 * 60 * 5, // 5 minutes
    ...options,
  });
}

export default useQuizList;
