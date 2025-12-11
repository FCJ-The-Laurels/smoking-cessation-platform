import { useMutation } from '@tanstack/react-query';
import onboardingService from '../../service/onboarding.service';

/**
 * Hook to submit baseline quiz answers
 *
 * POST /api/onboarding/baseline
 *
 * Returns addiction level and recommended plan template.
 *
 * @returns {Object} React Query mutation result
 * @returns {Function} mutate - Function to submit baseline
 * @returns {Function} mutateAsync - Async version
 * @returns {boolean} isPending - Pending state
 * @returns {boolean} isSuccess - Success state
 * @returns {Object} data - Response data (baselineScore, addictionLevel, recommendedTemplateId)
 *
 * @example
 * const { mutate: submitBaseline, isPending, data } = useSubmitBaseline();
 *
 * const handleSubmit = () => {
 *   submitBaseline(
 *     { templateId, answers: [{ q: 1, score: 3 }] },
 *     {
 *       onSuccess: (data) => {
 *         console.log('Addiction level:', data.addictionLevel);
 *         console.log('Recommended template:', data.recommendedTemplateId);
 *         // Navigate to results step
 *       },
 *       onError: (error) => {
 *         console.error('Error:', error);
 *       }
 *     }
 *   );
 * };
 */
export function useSubmitBaseline() {
  return useMutation({
    mutationFn: onboardingService.submitBaseline,
  });
}

export default useSubmitBaseline;
