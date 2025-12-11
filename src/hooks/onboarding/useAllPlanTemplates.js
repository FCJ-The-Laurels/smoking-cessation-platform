import { useQuery } from '@tanstack/react-query';
import planTemplateService from '../../service/plan-template.service';
import { CACHE_KEYS } from '../../utils/cacheKeys';

/**
 * Hook to fetch all available plan templates
 *
 * GET /api/plan-templates
 *
 * @param {Object} options - React Query options
 *
 * @returns {Object} React Query result
 * @returns {Array} data - Array of plan templates
 * @returns {boolean} isLoading - Loading state
 * @returns {boolean} isError - Error state
 *
 * @example
 * const { data: templates, isLoading } = useAllPlanTemplates();
 *
 * if (isLoading) return <Skeleton />;
 * return (
 *   <div>
 *     {templates.map(template => (
 *       <PlanCard key={template.id} template={template} />
 *     ))}
 *   </div>
 * );
 */
export function useAllPlanTemplates(options = {}) {
  return useQuery({
    queryKey: CACHE_KEYS.allPlanTemplates(),
    queryFn: () => planTemplateService.getAllPlanTemplates(),
    staleTime: 1000 * 60 * 10, // 10 minutes
    ...options,
  });
}

export default useAllPlanTemplates;
