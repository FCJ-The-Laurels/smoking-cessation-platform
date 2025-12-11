/**
 * Admin Hooks - Export all admin-related hooks
 */

export { useAllUsers } from './useAllUsers';
export { useUserDetails } from './useUserDetails';
export {
  useAssignCoach,
  useRemoveCoach,
  useUpdateUserRole,
  useUpdateUserStatus,
  useAvailableCoachesForAssignment,
} from './useAdminActions';
export { useAdminStats, useAdminAnalytics } from './useAdminAnalytics';
