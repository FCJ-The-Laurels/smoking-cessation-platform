import { useMutation, useQueryClient } from '@tanstack/react-query';
import programService from '../../service/program.service';
import { invalidateAfter } from '../../utils/cacheKeys';

/**
 * Hook to create a new program (enrollment)
 *
 * POST /v1/programs
 *
 * Side effect: User receives "Khởi Hành" (PROG_LV1) badge
 *
 * @returns {Object} React Query mutation result
 * @returns {Function} mutate - Function to create program
 * @returns {Function} mutateAsync - Async version
 * @returns {boolean} isPending - Pending state
 * @returns {boolean} isSuccess - Success state
 * @returns {Object} data - Created program data
 * @returns {Error} error - Error object (409 if already has active program)
 *
 * @example
 * const { mutate: createProgram, isPending } = useCreateProgram();
 *
 * const handleEnroll = () => {
 *   createProgram(
 *     {
 *       planTemplateId: recommendedTemplateId,
 *       trial: true,
 *       coachId: null
 *     },
 *     {
 *       onSuccess: (program) => {
 *         toast.success('Program created! Badge unlocked: Khởi Hành 🏆');
 *         navigate('/dashboard');
 *       },
 *       onError: (error) => {
 *         if (error.status === 409) {
 *           toast.error('You already have an active program');
 *         }
 *       }
 *     }
 *   );
 * };
 */
export function useCreateProgram() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: programService.createProgram,
    onSuccess: () => {
      // Invalidate dashboard and badges cache
      invalidateAfter.programEnrollment(queryClient);
    },
  });
}

export default useCreateProgram;
