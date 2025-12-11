import { useQuery } from '@tanstack/react-query';
import dailyTaskService from '../../service/daily-task.service';
import { CACHE_KEYS } from '../../utils/cacheKeys';

/**
 * Hook to fetch content module by code
 *
 * GET /api/modules/by-code/{code}
 *
 * @param {string} code - Module code (e.g., "MODULE_DAY05_READ")
 * @param {Object} options - React Query options
 * @returns {Object} React Query result
 * @returns {Object} data - Content module details
 * @returns {boolean} isLoading - Loading state
 * @returns {boolean} isError - Error state
 *
 * @example
 * const { data: content, isLoading } = useContentModule("MODULE_DAY05_READ");
 *
 * if (isLoading) return <Skeleton />;
 *
 * return (
 *   <div>
 *     <h2>{content.title}</h2>
 *     {content.type === 'READ' && <Markdown>{content.content}</Markdown>}
 *     {content.type === 'WATCH' && <YouTubePlayer url={content.mediaUrl} />}
 *     {content.type === 'LISTEN' && <AudioPlayer url={content.mediaUrl} />}
 *   </div>
 * );
 */
export function useContentModule(code, options = {}) {
  return useQuery({
    queryKey: CACHE_KEYS.contentModule(code),
    queryFn: () => dailyTaskService.getContentModule(code),
    enabled: !!code, // Only fetch if code exists
    staleTime: Infinity, // Content modules rarely change
    ...options,
  });
}

export default useContentModule;
