import { useQuery } from '@tanstack/react-query';
import planTemplateService from '../../service/plan-template.service';
import { CACHE_KEYS } from '../../utils/cacheKeys';

/**
 * Hook to fetch plan template details
 *
 * GET /api/plan-templates/{id}
 *
 * @param {string} templateId - Plan template ID (from baseline recommendation)
 * @param {Object} options - React Query options
 *
 * @returns {Object} React Query result
 * @returns {Object} data - Plan template data
 * @returns {boolean} isLoading - Loading state
 * @returns {boolean} isError - Error state
 *
 * @example
 * const { data: template, isLoading } = usePlanTemplate(recommendedTemplateId);
 *
 * if (isLoading) return <Skeleton />;
 * return (
 *   <div>
 *     <h2>{template.name}</h2>
 *     <p>Duration: {template.duration} days</p>
 *     <ul>
 *       {template.features.map(f => <li key={f}>{f}</li>)}
 *     </ul>
 *   </div>
 * );
 */
export function usePlanTemplate(templateId, options = {}) {
  return useQuery({
    queryKey: CACHE_KEYS.planTemplate(templateId),
    queryFn: () => planTemplateService.getPlanTemplate(templateId),
    enabled: !!templateId, // Only fetch if templateId is provided
    staleTime: 1000 * 60 * 10, // 10 minutes
    ...options,
  });
}

export default usePlanTemplate;
