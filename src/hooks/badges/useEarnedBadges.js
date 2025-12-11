import { useQuery } from '@tanstack/react-query';
import badgeService from '../../service/badge.service';
import { CACHE_KEYS } from '../../utils/cacheKeys';

/**
 * Hook to fetch earned badges
 *
 * GET /api/me/badges
 *
 * @returns {Object} React Query result
 * @returns {Array} data - List of earned badges
 * @returns {boolean} isLoading - Loading state
 * @returns {boolean} isError - Error state
 *
 * @example
 * const { data: badges, isLoading } = useEarnedBadges();
 *
 * if (isLoading) return <Skeleton />;
 *
 * return (
 *   <div>
 *     <h2>Your Badges ({badges.length})</h2>
 *     {badges.map(badge => (
 *       <BadgeCard key={badge.id} badge={badge} />
 *     ))}
 *   </div>
 * );
 */
export function useEarnedBadges() {
  return useQuery({
    queryKey: CACHE_KEYS.badges.earned(),
    queryFn: badgeService.getEarnedBadges,
    staleTime: 1000 * 60 * 10, // 10 minutes
  });
}

export default useEarnedBadges;
