import { useQuery } from '@tanstack/react-query';
import badgeService from '../../service/badge.service';
import { CACHE_KEYS } from '../../utils/cacheKeys';

/**
 * Hook to fetch all badges (earned + locked)
 *
 * GET /api/me/badges/all
 *
 * Useful for badge gallery page where you want to show
 * locked badges with progress indicators.
 *
 * @returns {Object} React Query result
 * @returns {Array} data - List of all badges (earned + locked)
 * @returns {boolean} isLoading - Loading state
 * @returns {boolean} isError - Error state
 *
 * @example
 * const { data: allBadges, isLoading } = useAllBadges();
 *
 * if (isLoading) return <Skeleton />;
 *
 * const earned = allBadges.filter(b => !b.isLocked);
 * const locked = allBadges.filter(b => b.isLocked);
 *
 * return (
 *   <div>
 *     <h2>Earned: {earned.length}/{allBadges.length}</h2>
 *     <BadgeGrid badges={allBadges} />
 *   </div>
 * );
 */
export function useAllBadges() {
  return useQuery({
    queryKey: CACHE_KEYS.badges.all(),
    queryFn: badgeService.getAllBadges,
    staleTime: 1000 * 60 * 10, // 10 minutes
  });
}

export default useAllBadges;
