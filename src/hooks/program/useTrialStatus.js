import { useQuery } from '@tanstack/react-query';
import subscriptionService from '../../service/subscription.service';

/**
 * Hook to fetch trial status
 *
 * GET /api/programs/{id}/trial-status
 */
export function useTrialStatus(programId, options = {}) {
  return useQuery({
    queryKey: ['trialStatus', programId],
    queryFn: () => subscriptionService.getTrialStatus(programId),
    enabled: !!programId,
    staleTime: 1000 * 60 * 5, // 5 minutes
    ...options,
  });
}

export default useTrialStatus;
